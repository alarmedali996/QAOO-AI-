const http = require("node:http");
const crypto = require("node:crypto");

const PORT = Number(process.env.PORT || 10000);
const DIFY_BASE_URL = (process.env.DIFY_BASE_URL || "https://api.dify.ai/v1").replace(/\/$/, "");
const DIFY_API_KEY = process.env.DIFY_API_KEY || "";
const ALLOWED_ORIGINS = (process.env.ALLOWED_ORIGINS || "https://qaoo-business.onrender.com").split(",").map(x => x.trim()).filter(Boolean);
const buckets = new Map();

function send(res, status, data, origin) {
  res.writeHead(status, {"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store","Access-Control-Allow-Origin":origin || ALLOWED_ORIGINS[0],"Vary":"Origin"});
  res.end(JSON.stringify(data));
}
function readBody(req) {
  return new Promise((resolve,reject)=>{
    let raw=""; req.on("data",chunk=>{raw+=chunk;if(raw.length>12000){reject(new Error("Request too large"));req.destroy();}});
    req.on("end",()=>{try{resolve(JSON.parse(raw||"{}"));}catch{reject(new Error("Invalid JSON"));}});
    req.on("error",reject);
  });
}
function allowed(req) {
  const origin=req.headers.origin;
  return !origin || ALLOWED_ORIGINS.includes(origin);
}
function limited(key) {
  const now=Date.now(); const item=buckets.get(key);
  if(!item || now-item.start>60000){buckets.set(key,{start:now,count:1});return false;}
  item.count++; return item.count>8;
}
const server=http.createServer(async(req,res)=>{
  const origin=req.headers.origin;
  if(!allowed(req)) return send(res,403,{error:"Origin not allowed."},ALLOWED_ORIGINS[0]);
  if(req.method==="OPTIONS"){res.writeHead(204,{"Access-Control-Allow-Origin":origin||ALLOWED_ORIGINS[0],"Access-Control-Allow-Methods":"POST, GET, OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"600","Vary":"Origin"});return res.end();}
  const path=new URL(req.url,"http://localhost").pathname;
  if(req.method==="GET" && path==="/health") return send(res,200,{ok:true,service:"QAOO Business AI bridge",provider:"Dify",configured:Boolean(DIFY_API_KEY)},origin);
  if(req.method!=="POST" || path!=="/api/ai/chat") return send(res,404,{error:"Not found."},origin);
  const ip=(req.headers["x-forwarded-for"]||"unknown").toString().split(",")[0].trim();
  if(limited(ip)) return send(res,429,{error:"Please wait a minute before sending another request."},origin);
  if(!DIFY_API_KEY) return send(res,503,{error:"Dify is not connected yet. Add the DIFY_API_KEY in the Render backend environment settings."},origin);
  try{
    const body=await readBody(req);
    const query=typeof body.query==="string"?body.query.trim():"";
    if(!query || query.length>4000) return send(res,400,{error:"Enter a message of up to 4,000 characters."},origin);
    const user=typeof body.user==="string" && /^[a-zA-Z0-9_-]{8,100}$/.test(body.user)?body.user:"guest-"+crypto.randomUUID();
    const controller=new AbortController(); const timeout=setTimeout(()=>controller.abort(),90000);
    let upstream;
    try{
      upstream=await fetch(DIFY_BASE_URL+"/chat-messages",{method:"POST",headers:{"Authorization":"Bearer "+DIFY_API_KEY,"Content-Type":"application/json"},body:JSON.stringify({inputs:{},query,response_mode:"blocking",conversation_id:typeof body.conversation_id==="string"?body.conversation_id:"",user}),signal:controller.signal});
    } finally {clearTimeout(timeout);}
    const data=await upstream.json().catch(()=>({}));
    if(!upstream.ok) {
      const providerCode=typeof data.code==="string"?data.code:"upstream_error";
      const providerMessage=typeof data.message==="string"?data.message.slice(0,500):"Dify returned an unsuccessful response.";
      console.error("Dify request failed",JSON.stringify({status:upstream.status,code:providerCode,message:providerMessage}));
      return send(res,502,{error:"Dify could not generate a response.",provider_status:upstream.status,provider_code:providerCode,provider_message:providerMessage},origin);
    }
    const answer=typeof data.answer==="string"?data.answer:"";
    if(!answer.trim()) return send(res,502,{error:"Dify returned an empty answer. Check the app's published workflow and answer output.",provider_code:"empty_answer"},origin);
    return send(res,200,{answer,conversation_id:data.conversation_id||null},origin);
  }catch(err){
    const message=err.name==="AbortError"?"The AI request timed out. Please try again.":"The AI service is temporarily unavailable.";
    return send(res,500,{error:message},origin);
  }
});
server.listen(PORT,"0.0.0.0",()=>console.log("QAOO Business AI bridge listening on "+PORT));
