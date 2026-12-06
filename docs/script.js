(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const required = ["stat-tools","stat-cats","stat-free","hero-total","popular-grid","cat-grid","cat-select","prices","tool-grid","dir-title","dir-sub","empty","empty-text","show-more","active-filters","q","saved-toggle","saved-count","hero-form","hero-q","sort","clear-all","theme-toggle","toolbar","to-top"];
  const missing = required.filter((id) => !$(id));
  if (missing.length) {
    document.body.innerHTML = '<main style="max-width:760px;margin:12vh auto;padding:24px;font:16px system-ui;color:#172033"><h1>QAOO is loading</h1><p>Some page elements are missing. Please check the website files.</p></main>';
    return;
  }
  if (typeof CATEGORIES === "undefined" || typeof TOOLS === "undefined" || typeof PRICES === "undefined") {
    document.body.innerHTML = '<main style="max-width:760px;margin:12vh auto;padding:24px;font:16px system-ui;color:#172033"><h1>QAOO could not load its tool list</h1><p>Make sure tools.js is in the same folder as index.html.</p></main>';
    return;
  }

  const PAGE_SIZE = 32;
  const POPULAR = ["ChatGPT","Claude","Gemini","DeepSeek","Perplexity","Midjourney","Canva","ElevenLabs","Runway","Cursor","Lovable","Suno"];
  const ICONS = {chat:"💬",research:"🔎",writing:"✍️",image:"🖼️",video:"🎬",audio:"🎙️",music:"🎵",design:"🎨","3d":"🧊",slides:"📊",apps:"🧩",code:"💻",build:"⚙️",auto:"🤖",email:"📧",marketing:"📣",social:"📱",seo:"📈",sales:"🤝",support:"🎧",ecommerce:"🛍️",data:"📉",education:"🎓",careers:"💼",finance:"💰",legal:"⚖️",translation:"🌐",home:"🏠",travel:"✈️",lifestyle:"👗",access:"♿",productivity:"🗓️",learn:"📚",util:"🧰"};
  const catName = Object.fromEntries(CATEGORIES.map(c => [c.id,c.name]));
  const safe = (value) => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const domainOf = (url) => { try { return new URL(url).hostname.replace(/^www\./,""); } catch (_) { return ""; } };
  const savedKey = "qaoo-saved-tools";
  let saved = new Set();
  try { saved = new Set(JSON.parse(localStorage.getItem(savedKey) || "[]")); } catch (_) {}
  const state = { query:"", category:"all", price:"all", sort:"rec", savedOnly:false, shown:PAGE_SIZE };

  function logo(item) {
    const first = safe((item.name || "?").charAt(0).toUpperCase());
    const hue = Array.from(item.name || "Q").reduce((n,ch)=>(n*31+ch.charCodeAt(0))%360,0);
    const domain = safe(domainOf(item.url));
    return '<span class="logo" data-letter="' + first + '" style="background:linear-gradient(135deg,hsl('+hue+' 70% 55%),hsl('+((hue+40)%360)+' 70% 45%))"><img src="https://www.google.com/s2/favicons?domain='+domain+'&sz=128" alt="" loading="lazy" width="30" height="30" onerror="this.parentElement.classList.add(\'letter\');this.remove();this.parentElement.textContent=this.parentElement.dataset.letter"></span>';
  }
  function renderPopular() {
    const list = POPULAR.map(name => TOOLS.find(t => t.name === name)).filter(Boolean).slice(0,8);
    $("popular-grid").innerHTML = list.map(t => '<a class="pop-card" href="'+safe(t.url)+'" target="_blank" rel="noopener noreferrer">'+logo(t)+'<span><strong>'+safe(t.name)+'</strong><span class="d">'+safe(t.desc)+'</span></span></a>').join("");
  }
  function renderCategories() {
    $("cat-grid").innerHTML = CATEGORIES.map(c => '<button class="cat-tile" type="button" data-cat="'+safe(c.id)+'" aria-pressed="'+(state.category===c.id)+'"><span class="cat-emoji">'+(ICONS[c.id]||"✨")+'</span><span><b>'+safe(c.name)+'</b><small>'+TOOLS.filter(t=>t.cat===c.id).length+' tools</small></span></button>').join("");
    $("cat-select").innerHTML = '<option value="all">All categories</option>'+CATEGORIES.map(c=>'<option value="'+safe(c.id)+'">'+safe(c.name)+'</option>').join("");
    $("cat-select").value = state.category;
  }
  function renderPrices() {
    $("prices").innerHTML = '<button type="button" data-price="all" aria-pressed="'+(state.price==="all")+'">Any price</button>'+Object.entries(PRICES).map(([id,label])=>'<button type="button" data-price="'+safe(id)+'" aria-pressed="'+(state.price===id)+'">'+safe(label)+'</button>').join("");
  }
  function filtered() {
    const term = state.query.trim().toLowerCase();
    let list = TOOLS.filter(t =>
      (state.category==="all" || t.cat===state.category) &&
      (state.price==="all" || t.price===state.price) &&
      (!state.savedOnly || saved.has(t.url)) &&
      (!term || (t.name+" "+t.desc+" "+domainOf(t.url)+" "+(catName[t.cat]||"")).toLowerCase().includes(term))
    );
    if (state.sort==="az") list=list.slice().sort((a,b)=>a.name.localeCompare(b.name));
    else if (term) list=list.slice().sort((a,b)=>(b.name.toLowerCase().startsWith(term)?1:0)-(a.name.toLowerCase().startsWith(term)?1:0));
    return list;
  }
  function render() {
    const list=filtered(), visible=list.slice(0,state.shown), term=state.query.trim();
    $("tool-grid").innerHTML=visible.map(t=>{
      const isSaved=saved.has(t.url);
      return '<article class="card"><a class="card-link" href="'+safe(t.url)+'" target="_blank" rel="noopener noreferrer" aria-label="Open '+safe(t.name)+'"></a><div class="card-top">'+logo(t)+'<span class="badge price-'+safe(t.price)+'">'+safe(PRICES[t.price]||"Check price")+'</span></div><h3>'+safe(t.name)+'</h3><p>'+safe(t.desc)+'</p><div class="card-foot"><span class="card-cat">'+safe(catName[t.cat]||"Other")+'</span><button class="save" type="button" data-save="'+safe(t.url)+'" aria-pressed="'+isSaved+'" aria-label="Save '+safe(t.name)+'">♡</button></div></article>';
    }).join("");
    $("dir-title").textContent=state.savedOnly?"Saved tools":state.category==="all"?"All tools":(catName[state.category]||"Tools");
    $("dir-sub").textContent=list.length?"Showing "+visible.length+" of "+list.length+" tools":"No matches";
    $("empty").hidden=list.length>0;
    $("empty-text").textContent=state.savedOnly&&!saved.size?"Save a tool with the heart button to see it here.":"Try another search or clear your filters.";
    $("show-more").hidden=visible.length>=list.length;
    $("show-more").textContent="Show more tools ("+(list.length-visible.length)+" left)";
    $("saved-count").textContent=saved.size;
    $("saved-toggle").setAttribute("aria-pressed",String(state.savedOnly));
    $("q").value=state.query;
    $("cat-select").value=state.category;
    $("sort").value=state.sort;
    document.querySelectorAll(".cat-tile").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.cat===state.category)));
    renderPrices();
    const tags=[];
    if(state.query) tags.push('<button class="tag-x" data-clear="query">“'+safe(state.query)+'” ×</button>');
    if(state.category!=="all") tags.push('<button class="tag-x" data-clear="category">'+safe(catName[state.category]||"Category")+' ×</button>');
    if(state.price!=="all") tags.push('<button class="tag-x" data-clear="price">'+safe(PRICES[state.price]||state.price)+' ×</button>');
    if(state.savedOnly) tags.push('<button class="tag-x" data-clear="saved">Saved only ×</button>');
    $("active-filters").innerHTML=tags.join("");
  }
  function update(scroll) { state.shown=PAGE_SIZE; render(); if(scroll) $("directory").scrollIntoView({behavior:"smooth"}); }
  $("stat-tools").textContent=TOOLS.length;
  $("stat-cats").textContent=CATEGORIES.length;
  $("stat-free").textContent=TOOLS.filter(t=>t.price!=="paid").length;
  $("hero-total").textContent=TOOLS.length;
  renderPopular(); renderCategories(); render();

  $("hero-form").addEventListener("submit",e=>{e.preventDefault();state.query=$("hero-q").value;update(true);});
  $("hero-q").addEventListener("input",()=>{state.query=$("hero-q").value;update(false);});
  $("q").addEventListener("input",()=>{state.query=$("q").value;update(false);});
  $("cat-select").addEventListener("change",()=>{state.category=$("cat-select").value;update(false);});
  $("sort").addEventListener("change",()=>{state.sort=$("sort").value;update(false);});
  $("cat-grid").addEventListener("click",e=>{const b=e.target.closest("[data-cat]");if(b){state.category=b.dataset.cat;update(true);}});
  $("prices").addEventListener("click",e=>{const b=e.target.closest("[data-price]");if(b){state.price=b.dataset.price;update(false);}});
  const quick = document.querySelector(".quick");
  if (quick) quick.addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;state.query=b.dataset.q;state.category="all";$("hero-q").value=state.query;update(true);});
  $("tool-grid").addEventListener("click",e=>{const b=e.target.closest("[data-save]");if(!b)return;e.preventDefault();e.stopPropagation();const url=b.dataset.save;if(saved.has(url))saved.delete(url);else saved.add(url);try{localStorage.setItem(savedKey,JSON.stringify([...saved]));}catch(_){}render();});
  $("saved-toggle").addEventListener("click",()=>{state.savedOnly=!state.savedOnly;update(true);});
  $("show-more").addEventListener("click",()=>{state.shown+=PAGE_SIZE;render();});
  $("clear-all").addEventListener("click",()=>{state.query="";state.category="all";state.price="all";state.savedOnly=false;$("hero-q").value="";update(false);});
  $("active-filters").addEventListener("click",e=>{const b=e.target.closest("[data-clear]");if(!b)return;const k=b.dataset.clear;if(k==="query"){state.query="";$("hero-q").value="";}if(k==="category")state.category="all";if(k==="price")state.price="all";if(k==="saved")state.savedOnly=false;update(false);});
  $("theme-toggle").addEventListener("click",()=>{const root=document.documentElement;root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";try{localStorage.setItem("theme",root.dataset.theme);}catch(_){}});
  $("to-top").addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
  window.addEventListener("scroll",()=>{$(".nav")?.classList.toggle("scrolled",window.scrollY>8);$("to-top").hidden=window.scrollY<900;},{passive:true});
  document.addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)){e.preventDefault();$("directory").scrollIntoView({behavior:"smooth"});$("q").focus();}if(e.key==="Escape"){state.query="";$("hero-q").value="";update(false);}});
})();