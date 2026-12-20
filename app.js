"use strict";
const $=id=>document.getElementById(id);
const names=new Intl.DisplayNames(['es'],{type:'region'});
const GEO=Object.entries(GEOGRAPHY).flatMap(([continent,regions])=>Object.entries(regions).flatMap(([region,codes])=>codes.split(' ').map(code=>({code,continent,region,name:names.of(code)})))).sort((a,b)=>a.name.localeCompare(b.name,'es'));
const genres=Object.entries(GENRES).map(([category,list])=>({category,tags:list.split('|')}));
const genreNames=new Set(genres.flatMap(g=>g.tags));
const languageEN=new Intl.DisplayNames(['en'],{type:'language',fallback:'none'});
const languageES=new Intl.DisplayNames(['es'],{type:'language',fallback:'none'});
const languageMeta=new Map();
const languageDisplay=new Map();
for(const [category,codes] of Object.entries(LANGUAGE_GROUPS)){
 for(const code of codes.split(' ')){
  const en=languageEN.of(code),es=languageES.of(code);if(!en||!es)continue;
  const value=en.toLowerCase();if(!languageMeta.has(value))languageMeta.set(value,{name:value,label:es,category,count:null});
  languageDisplay.set(value,es);
 }
}
for(const [name,label] of LANGUAGE_EXTRAS){if(!languageMeta.has(name))languageMeta.set(name,{name,label,category:'Lenguas y variantes adicionales',count:null});languageDisplay.set(name,label)}

const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const aliases={electronica:'electronic',clasica:'classical',noticias:'news',espanol:'spanish',ingles:'english',portugues:'portuguese',frances:'french',aleman:'german',italiano:'italian'};
const alias=s=>Object.prototype.hasOwnProperty.call(aliases,norm(s))?aliases[norm(s)]:s.trim();
function languageValue(s){const n=norm(s);if(!n)return '';for(const row of languageMeta.values())if(norm(row.label)===n||norm(row.name)===n)return row.name;return alias(s)}
function languageLabel(s){return languageDisplay.get(norm(s))||languageMeta.get(norm(s))?.label||s}
const safe=(s,https=false)=>{try{const u=new URL(s);return (https?u.protocol==='https:':['http:','https:'].includes(u.protocol))?u.href:''}catch{return ''}};
const flag=code=>/^[A-Z]{2}$/.test(code||'')?String.fromCodePoint(...Array.from(code).map(c=>127397+c.charCodeAt(0))):'🌐';
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}}
function store(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
let favorites=read('emisferia-favorites-v1',[]),history=read('emisferia-history-v1',[]);
if(!Array.isArray(favorites)) favorites=[]; if(!Array.isArray(history)) history=[];
let activeView='explore',results=[],session=null,generation=0,loading=false,current=null,hls=null,playGeneration=0,sequence=[];let apiIndex=0;
const ENDPOINTS=['https://de1.api.radio-browser.info','https://nl1.api.radio-browser.info','https://at1.api.radio-browser.info','https://all.api.radio-browser.info'];
async function api(path,params={},signal){
 let error;
 for(let i=0;i<ENDPOINTS.length;i++){
  if(signal?.aborted)throw new DOMException('Cancelado','AbortError');
  const idx=(apiIndex+i)%ENDPOINTS.length; const attempt=new AbortController();
  const cancel=()=>attempt.abort(); signal?.addEventListener('abort',cancel,{once:true});const timer=setTimeout(cancel,8500);
  try{const u=new URL('/json/'+path,ENDPOINTS[idx]);for(const [k,v] of Object.entries(params))if(v!==''&&v!=null)u.searchParams.set(k,String(v));
   const response=await fetch(u,{signal:attempt.signal,cache:'no-store'});if(!response.ok)throw Error('HTTP '+response.status);const data=await response.json();apiIndex=idx;return data;
  }catch(e){error=e;if(signal?.aborted)throw e}finally{clearTimeout(timer);signal?.removeEventListener('abort',cancel)}
 }
 throw error||Error('Catálogo no disponible');
}
function el(tag,cls,txt){const x=document.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x}
function opt(select,placeholder,values,keep=true){
 const selected=keep?select.value:'';select.replaceChildren(new Option(placeholder,''));
 for(const item of values){const [label,value]=Array.isArray(item)?item:[item,item];select.add(new Option(label,value))}
 if([...select.options].some(o=>o.value===selected))select.value=selected;
}
function geoOptions(){
 const cont=$('continent').value;const sub=$('region').value;
 opt($('region'),'Todas las regiones',cont?Object.keys(GEOGRAPHY[cont]):Object.entries(GEOGRAPHY).flatMap(([c,o])=>Object.keys(o).map(r=>[c+' · '+r,r])));
 const region=$('region').value;opt($('country'),'Todos los países',GEO.filter(g=>(!cont||g.continent===cont)&&(!region||g.region===region)).map(g=>[flag(g.code)+' '+g.name,g.code]));
}
function updateGenreList(){
 const cat=$('category').value, items=cat?genres.find(g=>g.category===cat)?.tags||[]:[...genreNames].sort((a,b)=>a.localeCompare(b,'es'));
 $('genreList').replaceChildren(...items.map(tag=>new Option(tag,tag)));
}
function init(){
 opt($('continent'),'Todos los continentes',Object.keys(GEOGRAPHY));geoOptions();opt($('category'),'Todas las categorías',genres.map(g=>g.category));updateGenreList();updateLanguageList();
 $('cartagenaShortcut').onclick=()=>{cartagenaQuery='';cartagenaMode='all';start('cartagena');document.querySelector('.workspace').scrollIntoView({behavior:'smooth',block:'start'})};$('sourceShortcut').onclick=()=>start('sources');$('collectionShortcut').onclick=()=>{start('collections');document.querySelector('.workspace').scrollIntoView({behavior:'smooth',block:'start'})};
 for(const [label,tag] of QUICK){let b=el('button','pill',label);b.dataset.genre=tag;b.onclick=()=>chooseGenre(tag);$('quickGenres').append(b)}
 $('continent').onchange=()=>{$('region').value='';$('country').value='';geoOptions();loadCities()};
 $('region').onchange=()=>{$('country').value='';geoOptions();loadCities()};$('country').onchange=loadCities;
 $('category').onchange=()=>{$('genre').value='';updateGenreList()};
 $('apply').onclick=()=>start('explore');$('searchForm').onsubmit=e=>{e.preventDefault();start('explore')};
 for(const id of ['city','genre','language'])$(id).addEventListener('keydown',e=>{if(e.key==='Enter')start('explore')});
 $('reset').onclick=()=>{resetFilters();start('explore')};$('sort').onchange=()=>activeView==='collections'?renderCollectionResults():activeView==='favorites'||activeView==='history'?renderLocal(activeView):start(activeView==='popular'?'popular':'explore');
 document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{const view=b.dataset.view;if(view==='popular'){resetFilters();$('sort').value='clicktrend'}start(view)});
 document.querySelector('.brand').onclick=e=>{e.preventDefault();resetFilters();$('sort').value='votes';start('explore');window.scrollTo({top:0,behavior:'smooth'})};
 $('more').onclick=loadMore;$('shuffle').onclick=()=>{if(results.length)playStation(results[Math.floor(Math.random()*results.length)]);else toast('No hay emisoras para reproducir.')};
 $('theme').onclick=()=>{document.body.classList.toggle('light');store('emisferia-light',document.body.classList.contains('light'));$('theme').textContent=document.body.classList.contains('light')?'☾':'☀'};
 document.body.classList.toggle('light',read('emisferia-light',false));$('theme').textContent=document.body.classList.contains('light')?'☾':'☀';
 initPlayer();updateFavCount();start('explore');
 // Complement the curated taxonomy with tags actually published by the directory.
 api('tags',{hidebroken:true,order:'stationcount',reverse:true,limit:1200}).then(a=>{if(Array.isArray(a)){for(const t of a)if(t.name&&t.stationcount>0)genreNames.add(t.name);updateGenreList()}}).catch(()=>{});
 api('languages',{hidebroken:true,order:'stationcount',reverse:true,limit:2000}).then(rows=>{
  if(!Array.isArray(rows))return;
  for(const r of rows){const n=norm(r.name);if(!n||!Number(r.stationcount))continue;
   const item=languageMeta.get(n)||{name:r.name,label:languageLabel(r.name),category:'Otros idiomas del catálogo'};
   item.name=r.name;item.count=Number(r.stationcount);languageMeta.set(n,item);
  }
  updateLanguageList();if(activeView==='languages')renderLanguages();
 }).catch(()=>{});
}
let cityController;
async function loadCities(){
 cityController?.abort();cityController=new AbortController();const signal=cityController.signal;
 $('cityList').replaceChildren();$('city').value='';const country=GEO.find(x=>x.code===$('country').value);if(!country)return;
 try{const rows=await api('stations/search',{countrycode:country.code,hidebroken:true,limit:1000,order:'votes',reverse:true},signal);
 if(signal.aborted)return;
 const states=[...new Set(rows.map(s=>s.state?.trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'es'));$('cityList').replaceChildren(...states.map(s=>new Option(s,s)));
 }catch{}
}
function resetFilters(){
 for(const id of ['q','continent','region','country','city','category','genre','language','quality'])$(id).value='';
 $('secure').checked=true;geoOptions();updateGenreList();$('cityList').replaceChildren();cityController?.abort();
}
function chooseGenre(tag){$('category').value='';updateGenreList();$('genre').value=tag;$('q').value='';start('explore');document.querySelector('.workspace').scrollIntoView({behavior:'smooth',block:'start'})}
function setView(view){activeView=view;$('cartagenaPanel').hidden=view!=='cartagena';document.querySelectorAll('[data-view]').forEach(b=>{b.classList.toggle('active',b.dataset.view===view);b.setAttribute('aria-pressed',b.dataset.view===view)});
 $('collectionPanel').hidden=view!=='collections';$('genrePanel').hidden=view!=='genres';$('languagePanel').hidden=view!=='languages';$('sourcePanel').hidden=view!=='sources';$('localReferences').hidden=true;
 $('grid').hidden=['genres','languages','sources','cartagena'].includes(view);document.querySelector('.sortbox').hidden=['genres','languages','sources','cartagena'].includes(view);$('notice').hidden=true;$('more').hidden=true;}
function showNotice(message){$('notice').hidden=!message;$('notice').className='notice';$('notice').textContent=message||''}
function filters(){
 const f={name:$('q').value.trim(),continent:$('continent').value,region:$('region').value,country:$('country').value,city:$('city').value.trim(),tag:alias($('genre').value),category:$('category').value,language:languageValue($('language').value),bitrate:$('quality').value,secure:$('secure').checked,sort:$('sort').value};
 return f;
}
function queryFor(f,country,offset,limit){
 return {name:f.name,tag:f.tag,tagExact:f.tag?'true':'',countrycode:country||f.country,state:f.city,language:f.language,languageExact:f.language?'true':'',bitrateMin:f.bitrate,hidebroken:true,is_https:f.secure?true:'',order:f.sort,reverse:f.sort!=='name',offset,limit};
}
function description(f){const geo=GEO.find(g=>g.code===f.country);return [f.continent,f.region,geo?.name,f.city,f.tag||f.category,f.name?'"'+f.name+'"':'',languageLabel(f.language)].filter(Boolean).join(' › ')}
function localFilter(s,f){
 const g=GEO.find(g=>g.code===s.countrycode);if(f.continent&&g?.continent!==f.continent)return false;if(f.region&&g?.region!==f.region)return false;
 if(f.country&&s.countrycode!==f.country)return false;
 if(f.secure&&!safe(s.url_resolved,true)&&!safe(s.url,true))return false;
 if(f.category&&!f.tag){const group=genres.find(g=>g.category===f.category),tags=(s.tags||'').split(',').map(norm);if(group&&!group.tags.some(t=>tags.includes(norm(t))))return false}
 return true;
}
function normalize(s){return {stationuuid:String(s.stationuuid||''),name:String(s.name||'Emisora sin nombre').trim(),countrycode:String(s.countrycode||'').toUpperCase(),country:String(s.country||''),state:String(s.state||''),tags:String(s.tags||''),language:String(s.language||''),url_resolved:safe(s.url_resolved),url:safe(s.url),homepage:safe(s.homepage),favicon:safe(s.favicon,true),codec:String(s.codec||''),bitrate:Number(s.bitrate)||0,votes:Number(s.votes)||0,clicktrend:Number(s.clicktrend)||0,hls:Number(s.hls)||0,lastcheckok:Number(s.lastcheckok)||0}}
function keyFor(s){return s.stationuuid||s.url_resolved||s.url}
function sortRows(a,b,sort){return sort==='name'?a.name.localeCompare(b.name,'es'):sort==='bitrate'?b.bitrate-a.bitrate:sort==='clicktrend'?b.clicktrend-a.clicktrend:b.votes-a.votes}
function empty(main,sub){const e=el('div','empty');e.append(el('strong','',main),el('p','',sub));$('grid').replaceChildren(e)}
function skeleton(){ $('grid').replaceChildren(...Array.from({length:9},()=>el('div','skeleton')))}
function start(view){
 session?.controller.abort();collectionController?.abort();collectionController=null;cartagenaController?.abort();cartagenaController=null;cartagenaLookup?.abort();cartagenaLookup=null;generation++;loading=false;setView(view);results=[];
 if(view==='collections'){renderCollections();return}
 if(view==='cartagena'){renderCartagena();return}
 if(view==='genres'){renderGenres();return}
 if(view==='languages'){renderLanguages();return}
 if(view==='sources'){renderSources();return}
 if(view==='favorites'||view==='history'){renderLocal(view);return}
 const f=filters(),geo=description(f);
 renderGeographicReferences(f);
 $('breadcrumb').textContent=view==='popular'?'TENDENCIAS MUNDIALES':geo||'DIRECTORIO MUNDIAL';
 $('title').textContent=view==='popular'?'Top 100 · Tendencias':f.tag?'Emisoras de '+f.tag:f.language?'Radio en '+languageLabel(f.language):geo?'Emisoras encontradas':'Emisoras populares';
 $('summary').textContent='Consultando el catálogo de radios…';
 document.querySelectorAll('[data-genre]').forEach(b=>b.classList.toggle('selected',b.dataset.genre===f.tag));
 let codes=f.country?[f.country]:f.continent||f.region?GEO.filter(g=>(!f.continent||g.continent===f.continent)&&(!f.region||g.region===f.region)).map(g=>g.code):[''];
 session={id:generation,controller:new AbortController(),f,jobs:codes.map(country=>({country,offset:0,done:false})),cursor:0,seen:new Set(),seenStreams:new Set(),max:view==='popular'?100:Infinity,paged:codes.length>1};
 skeleton();loadMore();
}
async function loadMore(){
 if(!session||loading||!['explore','popular'].includes(activeView))return;
 const s=session;loading=true;$('more').disabled=true;$('more').hidden=results.length===0;$('more').textContent='Consultando…';
 let got=0,failures=0,rounds=0;
 const target=s.max===100?100:results.length===0?272:200;
 try{
  // For a multi-country area, use bounded batches and rotate through countries.
  // Individual searches are paginated against the provider rather than limited to a static subset.
  while(rounds++<(s.paged?8:6)&&got<target&&results.length<s.max){
   const available=s.jobs.filter(j=>!j.done);if(!available.length)break;
   const batch=[];let scanned=0;
   while(batch.length<Math.min(s.paged?4:1,target-got,s.max-results.length)&&scanned<s.jobs.length){const j=s.jobs[s.cursor++%s.jobs.length];scanned++;if(!j.done)batch.push(j)}
   const remaining=Math.min(target-got,s.max-results.length);
   const limit=Math.max(1,Math.floor(remaining/batch.length));
   const pages=await Promise.allSettled(batch.map(j=>api('stations/search',queryFor(s.f,j.country,j.offset,limit),s.controller.signal)));
   if(s!==session||s.controller.signal.aborted)return;
   pages.forEach((p,i)=>{
    const j=batch[i];if(p.status!=='fulfilled'||!Array.isArray(p.value)){failures++;return}
    const a=p.value;j.offset+=a.length;if(a.length<limit)j.done=true;
    for(const raw of a){const st=normalize(raw),k=keyFor(st),stream=st.url_resolved||st.url;if(!k||!stream||s.seen.has(k)||s.seenStreams.has(stream)||!localFilter(st,s.f))continue;s.seen.add(k);s.seenStreams.add(stream);results.push(st);got++}
   });
   if(pages.every(p=>p.status!=='fulfilled'||!Array.isArray(p.value)))break;
  }
  if(s!==session)return;
  results.sort((a,b)=>sortRows(a,b,s.f.sort));if(results.length>s.max)results=results.slice(0,s.max);
  if(results.length)renderCards(results);else {
   empty(failures?'No se pudo conectar con el catálogo':'Sin coincidencias en las páginas consultadas',failures?'Comprueba tu conexión y vuelve a intentar.':'Cambia los filtros o carga más resultados si quedan páginas disponibles.');
   if(!failures&&s.f.city&&s.f.country&&s.f.name){
    const b=el('button','secondary','Buscar por nombre en todo el país');
    b.onclick=()=>{$('city').value='';start('explore')};$('grid').firstElementChild.append(b);
   }
  }
  $('summary').textContent=results.length?results.length+' emisoras cargadas · datos de Radio Browser':'Ninguna emisora cargada';
  const hasMore=s.jobs.some(j=>!j.done)&&results.length<s.max;
  $('more').hidden=!hasMore;$('more').textContent=failures?'Reintentar / cargar más ↓':'Cargar hasta 200 más ↓';
  showNotice(failures?'Algunas consultas no respondieron. Puedes reintentar.':s.paged&&hasMore?'Explorando países por lotes. Carga más para ampliar los resultados.':s.f.category&&!s.f.tag&&hasMore?'La categoría se filtra sobre las páginas consultadas; abre un género concreto para una búsqueda directa.':'');
 }finally{if(s===session){loading=false;$('more').disabled=false}}
}
function renderGenres(){
 $('breadcrumb').textContent='EXPLORAR POR SONIDO';$('title').textContent='Géneros y categorías';$('summary').textContent=genres.length+' categorías · '+new Set(genres.flatMap(g=>g.tags)).size+' géneros y etiquetas seleccionadas';
 const input=el('input','catalog-search');input.type='search';input.placeholder='Buscar género o categoría…';input.setAttribute('aria-label','Buscar género o categoría');const groups=el('div');$('genrePanel').replaceChildren(input,groups);
 function draw(){const q=norm(input.value);groups.replaceChildren();for(const group of genres){const tags=group.tags.filter(t=>!q||norm(group.category).includes(q)||norm(t).includes(q));if(!tags.length)continue;const section=el('section','genre-group');const h=el('h3','',group.category);const box=el('div');for(const tag of tags){const b=el('button','pill',tag);b.onclick=()=>chooseGenre(tag);box.append(b)}section.append(h,box);groups.append(section)}
 if(q){const curated=new Set(genres.flatMap(g=>g.tags));const more=[...genreNames].filter(t=>!curated.has(t)&&norm(t).includes(q)).slice(0,150);if(more.length){const g=el('section','genre-group');g.append(el('h3','','Etiquetas del catálogo'));const box=el('div');for(const tag of more){const b=el('button','pill',tag);b.onclick=()=>chooseGenre(tag);box.append(b)}g.append(box);groups.append(g)}}
 if(!groups.children.length)groups.append(el('p','empty','No hay etiquetas que coincidan. Puedes escribir un género en el filtro para buscarlo directamente.'))}
 input.oninput=draw;draw();
}
function renderLocal(view){
 setView(view);results=[...(view==='favorites'?favorites:history)];
 if(view==='favorites')results.sort((a,b)=>sortRows(a,b,$('sort').value));
 $('breadcrumb').textContent='TU BIBLIOTECA';$('title').textContent=view==='favorites'?'Tus emisoras favoritas':'Escuchadas recientemente';$('summary').textContent=results.length+' emisoras guardadas en este navegador';
 if(results.length)renderCards(results);else empty(view==='favorites'?'Todavía no tienes favoritos':'Todavía no hay historial',view==='favorites'?'Pulsa el corazón de cualquier emisora.':'Reproduce una emisora para que aparezca aquí.');
}
function logo(s,node=el('div','logo','♫')){node.replaceChildren(document.createTextNode('♫'));if(s.favicon){const img=document.createElement('img');img.alt='';img.loading='lazy';img.referrerPolicy='no-referrer';img.src=s.favicon;img.onerror=()=>img.remove();node.append(img)}return node}
function renderCards(rows){
 const frag=document.createDocumentFragment();
 for(const st of rows){const k=keyFor(st);if(!k)continue;const card=el('article','card');card.dataset.key=k;
 if(current&&keyFor(current)===k&&!$('audio').paused)card.classList.add('playing');
 const top=el('div','card-top');top.append(logo(st));const title=el('div','station-title');const name=el('h3','',st.name);name.title=st.name;const country=GEO.find(g=>g.code===st.countrycode);const where=[flag(st.countrycode),country?.name||st.country||'Sin país',st.state].filter(Boolean).join(' · ');const loc=el('p','loc',where);loc.title=where;title.append(name,loc);top.append(title);
 const heart=el('button','heart',favorites.some(f=>keyFor(f)===k)?'♥':'♡');heart.title='Guardar o quitar favorito';heart.setAttribute('aria-label','Favorito: '+st.name);heart.classList.toggle('saved',heart.textContent==='♥');heart.onclick=()=>toggleFav(st);top.append(heart);card.append(top);
 const tags=el('div','tags');for(const tag of st.tags.split(',').map(t=>t.trim()).filter(Boolean).slice(0,3)){const b=el('button','tag',tag);b.title='Buscar '+tag;b.onclick=()=>chooseGenre(tag);tags.append(b)}if(!tags.children.length)tags.append(el('span','tag','Sin etiquetas'));
 if(st.language){for(const l of st.language.split(',').map(t=>t.trim()).filter(Boolean).slice(0,2)){const b=el('button','tag lang-chip',languageLabel(l));b.title='Buscar radios en '+languageLabel(l);b.onclick=()=>chooseLanguage(l);tags.append(b)}}
 card.append(tags);const bottom=el('div','card-bottom');const play=el('button','play','▶ Escuchar');play.dataset.play=k;play.onclick=()=>playStation(st);bottom.append(play);
 if(st.homepage){const link=el('a','web','Web ↗');link.href=st.homepage;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label','Página oficial registrada de '+st.name);bottom.append(link)}
 bottom.append(el('span','quality',[st.codec,st.bitrate?st.bitrate+' kbps':''].filter(Boolean).join(' · ')||'Audio'));card.append(bottom);frag.append(card)}
 $('grid').replaceChildren(frag);updatePlaybackUI();
}
function updateFavCount(){$('favCount').textContent=favorites.length?'('+favorites.length+')':''}
function toggleFav(st){const k=keyFor(st),idx=favorites.findIndex(s=>keyFor(s)===k);if(idx>=0){favorites.splice(idx,1);toast('Eliminada de favoritos')}else{favorites.unshift(st);toast('Guardada en favoritos')}store('emisferia-favorites-v1',favorites);updateFavCount();if(activeView==='favorites')renderLocal(activeView);else renderCards(results)}
let toastTimer;function toast(message){clearTimeout(toastTimer);$('toast').textContent=message;$('toast').hidden=false;toastTimer=setTimeout(()=>$('toast').hidden=true,4000)}
const audio=$('audio');
function stopSource(){if(hls){hls.destroy();hls=null}audio.pause();audio.removeAttribute('src');audio.load()}
function updatePlaybackUI(){const playing=current&&!audio.paused;const key=current&&keyFor(current);$('playPause').textContent=playing?'Ⅱ':'▶';$('playPause').disabled=!current;
 document.querySelectorAll('.card,.cartagena-station[data-key]').forEach(card=>{const p=card.querySelector('.play');const isCurrent=card.dataset.key===key;card.classList.toggle('playing',!!(isCurrent&&playing));if(p)p.textContent=isCurrent&&playing?'Ⅱ Pausar':'▶ Escuchar'})}
function recordHistory(st){history=[st,...history.filter(x=>keyFor(x)!==keyFor(st))].slice(0,100);store('emisferia-history-v1',history)}
let hlsLoader;
function getHls(){if(window.Hls)return Promise.resolve(window.Hls);if(!hlsLoader)hlsLoader=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/hls.js@1.6.13/dist/hls.min.js';script.onload=()=>resolve(window.Hls);script.onerror=()=>{hlsLoader=null;script.remove();reject(Error('HLS no disponible'))};document.head.append(script)});return hlsLoader}
async function playStation(st){
 if(current&&keyFor(current)===keyFor(st)&&!audio.paused){audio.pause();return}
 const attempt=++playGeneration;stopSource();current=st;if(results.some(row=>keyFor(row)===keyFor(st)))sequence=[...results];else if(!sequence.some(row=>keyFor(row)===keyFor(st)))sequence=[st];
 logo(st,$('playerLogo'));$('nowName').textContent=st.name;$('nowMeta').textContent='Conectando a la transmisión…';
 $('nowWeb').hidden=!st.homepage;$('nowWeb').href=st.homepage||'#';updatePlaybackUI();
 let url=safe(st.url_resolved,true)||safe(st.url,true)||safe(st.url_resolved)||safe(st.url);
 if(!url||(location.protocol==='https:'&&!url.startsWith('https:'))){$('nowMeta').textContent='Transmisión HTTP no compatible con esta página HTTPS';toast('La emisora solo ofrece HTTP. Prueba su web registrada.');return}
 try{
  if((st.hls||/\.m3u8(?:\?|$)/i.test(url))&&!audio.canPlayType('application/vnd.apple.mpegurl')){
   const Hls=await getHls();if(attempt!==playGeneration)return;if(!Hls?.isSupported())throw Error('HLS no compatible');
   hls=new Hls();hls.loadSource(url);hls.attachMedia(audio);
   hls.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal&&attempt===playGeneration){$('nowMeta').textContent='Error en la transmisión HLS';stopSource();toast('Esta transmisión HLS no está disponible.')}});
  }else audio.src=url;
  await audio.play();if(attempt!==playGeneration)return;
  if(st.stationuuid)api('url/'+encodeURIComponent(st.stationuuid)).catch(()=>{});
 }catch(e){if(attempt!==playGeneration)return;$('nowMeta').textContent='No se pudo iniciar · intenta otra emisora';toast('No se pudo reproducir esta señal. Puedes abrir su web registrada.');updatePlaybackUI()}
}
function initPlayer(){
 audio.volume=Number($('vol').value);$('vol').oninput=e=>{audio.volume=Number(e.target.value)};
 $('playPause').onclick=()=>{if(!current)return;if(!audio.paused)audio.pause();else if(audio.src)audio.play().catch(()=>playStation(current));else playStation(current)};
 $('stop').onclick=()=>{playGeneration++;stopSource();$('nowMeta').textContent='Reproducción detenida';updatePlaybackUI()};
 function step(delta){const list=sequence.length?sequence:results;if(!list.length)return;const idx=list.findIndex(s=>current&&keyFor(s)===keyFor(current));playStation(list[(idx+delta+list.length)%list.length])}
 $('next').onclick=()=>step(1);$('prev').onclick=()=>step(-1);
 audio.addEventListener('playing',()=>{if(current){$('nowMeta').textContent='● En reproducción · '+[GEO.find(g=>g.code===current.countrycode)?.name||current.country,current.codec,current.bitrate?current.bitrate+' kbps':''].filter(Boolean).join(' · ');recordHistory(current)}updatePlaybackUI()});
 audio.addEventListener('pause',()=>{if(current&&audio.src)$('nowMeta').textContent='En pausa';updatePlaybackUI()});
 audio.addEventListener('waiting',()=>{if(current)$('nowMeta').textContent='Cargando audio…'});
 audio.addEventListener('error',()=>{if(audio.getAttribute('src')){$('nowMeta').textContent='Señal no disponible';updatePlaybackUI()}});
}
function updateLanguageList(){
 const items=[...languageMeta.values()].sort((a,b)=>a.label.localeCompare(b.label,'es'));
 $('languageList').replaceChildren(...items.map(item=>{const o=new Option(item.label+(item.count?' · '+item.count.toLocaleString('es-CO')+' radios':''),item.name);return o}));
}
function chooseLanguage(value){
 $('language').value=value;$('q').value='';start('explore');document.querySelector('.workspace').scrollIntoView({behavior:'smooth',block:'start'});
}
function renderLanguages(){
 $('breadcrumb').textContent='EXPLORAR POR IDIOMA';$('title').textContent='Radio en todos los idiomas';
 const groups=[...new Set([...languageMeta.values()].map(x=>x.category))];
 const live=[...languageMeta.values()].filter(x=>x.count!==null).length;
 $('summary').textContent=languageMeta.size+' opciones de idioma'+(live?' · '+live+' con recuento del catálogo':' · catálogo de búsqueda');
 const panel=$('languagePanel'),old=panel.querySelector('input')?.value||'';
 const input=el('input','catalog-search');input.type='search';input.placeholder='Buscar idioma: español, inglés, portugués…';input.setAttribute('aria-label','Buscar idioma');
 input.value=old;const content=el('div');panel.replaceChildren(input,content);
 function draw(){
  const q=norm(input.value);content.replaceChildren();
  for(const category of groups){
   const entries=[...languageMeta.values()].filter(x=>x.category===category&&(!q||norm(x.name).includes(q)||norm(x.label).includes(q))).sort((a,b)=>a.label.localeCompare(b.label,'es'));
   if(!entries.length)continue;const section=el('section','genre-group');section.append(el('h3','',category));
   const box=el('div','lang-list');for(const item of entries){const b=el('button','lang-btn');b.append(el('strong','',item.label),el('small','',item.count!==null?item.count.toLocaleString('es-CO')+' en el catálogo':item.name));b.onclick=()=>chooseLanguage(item.name);box.append(b)}section.append(box);content.append(section);
  }
  if(!content.children.length)content.append(el('div','empty','No hay coincidencias. Escribe el idioma en el filtro para consultar la API.'));
 }
 input.oninput=draw;draw();
}
function externalLink(label,url,cls='ref-link'){
 const a=el('a',cls,label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;
}
function focusColombia(city,query=''){
 resetFilters();$('continent').value='América';geoOptions();$('region').value='Sudamérica';geoOptions();$('country').value='CO';$('city').value=city;$('q').value=query;start('explore');document.querySelector('.workspace').scrollIntoView({behavior:'smooth',block:'start'});
}
function citySection(){
 const section=el('section','ref-section');section.append(el('h3','','Ciudades de Colombia'),el('p','','Consulta las radios en EMISFERIA o revisa el directorio geográfico original de ARadio.'));
 const box=el('div','ref-grid');
 for(const [city,link] of COLOMBIA_CITIES){
  const card=el('div','ref-card');card.append(el('strong','',city));
  const actions=el('div','ref-actions'),b=el('button','play','Ver radios');b.onclick=()=>city==='Cartagena'?start('cartagena'):focusColombia(city);actions.append(b,externalLink('ARadio',link));card.append(actions);box.append(card);
 }
 section.append(box);return section;
}
function referenceSection(refs){
 const section=el('section','ref-section');section.append(el('h3','','Cartagena · referencias de ARadio'),el('p','','Fichas externas identificadas. Buscar señal consulta Radio Browser por nombre y ciudad; selecciona un resultado compatible para escuchar aquí. La ficha original permite comprobar coincidencias.'));
 const box=el('div','ref-grid');
 for(const ref of refs){const card=el('div','ref-card');card.append(el('strong','',ref.name),el('small','','Cartagena, Colombia · ARadio'));
  const actions=el('div','ref-actions');const b=el('button','play','Buscar señal');b.onclick=()=>focusColombia(ref.city,ref.query);
  actions.append(b,externalLink('Ficha',ref.url));card.append(actions);box.append(card)}
 section.append(box);return section;
}
function renderSources(){
 $('breadcrumb').textContent='DIRECTORIOS Y MAPAS';$('title').textContent='Fuentes de radio';$('summary').textContent='Consulta directorios externos y descubre nuevas emisoras.';
 const panel=$('sourcePanel'),grid=el('div','source-grid');panel.replaceChildren(grid);
 for(const src of EXTERNAL_SOURCES){const card=el('article','source-card'),top=el('div','source-top');const logo=el('div','logo',src.initial),head=el('div');head.append(el('h3','',src.name),el('p','',src.type));top.append(logo,head);card.append(top,el('p','',src.desc),externalLink('Abrir directorio',src.url,'source-main'));const links=el('div','source-links');for(const [label,url] of src.links)links.append(externalLink(label,url));card.append(links);grid.append(card)}
 panel.append(citySection(),referenceSection(CARTAGENA_REFERENCES));
}
function renderGeographicReferences(f){
 const box=$('localReferences');box.replaceChildren();box.hidden=true;
 if(f.country!=='CO')return;
 const city=norm(f.city);
 if(city==='cartagena'||city==='cartagena de indias'){
  const open=el('button','secondary','Ver directorio completo de Cartagena');open.onclick=()=>start('cartagena');box.append(open);box.hidden=false;
  const refs=CARTAGENA_REFERENCES.filter(r=>!f.name||norm(r.name).includes(norm(f.name))||norm(r.query).includes(norm(f.name)));
  if(refs.length){box.append(referenceSection(refs));box.hidden=false}
 }else if(city){const item=COLOMBIA_CITIES.find(x=>norm(x[0])===city);if(item){const hint=el('section','ref-section');hint.append(el('h3','',item[0]+' · directorio local'),externalLink('Consultar ARadio',item[1]));box.append(hint);box.hidden=false}}
 else{const hint=el('section','ref-section');hint.append(el('h3','','Colombia · otras fuentes'));const actions=el('div','city-buttons');actions.append(externalLink('ARadio','https://aradio.org/es/countries/colombia'),externalLink('GeoRadios','https://georadios.com/es/paises/colombia/'),externalLink('World Radio Map','https://worldradiomap.com/co/'));hint.append(actions);box.append(hint);box.hidden=false}
}
let collectionController=null,collectionData=null,collectionActive='all',collectionDone=0;
const COLLECTION_TARGET=500;
function collectionUnique(rows){
 const ids=new Set(),streams=new Set();
 return rows.filter(st=>{const id=keyFor(st),stream=safe(st.url_resolved,true)||safe(st.url,true);if(!id||!stream||ids.has(id)||streams.has(stream))return false;ids.add(id);streams.add(stream);return true});
}
async function fetchCollection(group,signal){
 const pages=[];let failures=0;
 // Query distinct subgenres as well as the main genre. Retain extra candidates for
 // global deduplication and compensate for rare genres without inventing stations.
 for(const query of group.queries){
  if(signal.aborted)throw new DOMException('Cancelado','AbortError');
  try{
   const rows=await api('stations/search',{hidebroken:true,is_https:true,order:'votes',reverse:true,limit:Math.min(220,Math.max(40,group.quota*2)),...query,...(query.tag?{tagExact:true}:{})},signal);
   if(!Array.isArray(rows))throw Error('Respuesta no válida');
   pages.push(collectionUnique(rows.map(normalize)));
  }catch(e){if(signal.aborted)throw e;failures++}
  if(pages.length>=3&&collectionUnique(pages.flat()).length>=group.quota*2)break;
 }
 // Interleave subgenres so a large general tag cannot crowd out specific styles.
 const candidates=[];
 for(let i=0;i<Math.max(0,...pages.map(p=>p.length));i++)for(const page of pages)if(page[i])candidates.push(page[i]);
 return {group,candidates:collectionUnique(candidates),failures};
}
function allocateCollections(entries){
 const ids=new Set(),streams=new Set();
 const byGroup={};const all=[];
 const uniqueAdd=(st,group)=>{const key=keyFor(st),stream=safe(st.url_resolved,true)||safe(st.url,true);if(!key||!stream||ids.has(key)||streams.has(stream))return false;ids.add(key);streams.add(stream);all.push(st);byGroup[group.id].push(st);return true};
 const queues=entries.map(entry=>({group:entry.group,rows:[...entry.candidates],index:0}));
 for(const {group} of queues)byGroup[group.id]=[];
 for(const q of queues){
  while(q.index<q.rows.length&&byGroup[q.group.id].length<q.group.quota)uniqueAdd(q.rows[q.index++],q.group);
 }
 // Fill any gaps from real, relevant signals already returned by the searches.
 let advanced=true;
 while(all.length<COLLECTION_TARGET&&advanced){advanced=false;for(const q of queues){while(q.index<q.rows.length){advanced=true;if(uniqueAdd(q.rows[q.index++],q.group))break}if(all.length>=COLLECTION_TARGET)break}}
 return {byGroup,all,failures:entries.reduce((n,e)=>n+e.failures,0)};
}

function jibaraRegistered(data){
 const section=el('section','ref-section jibara-directory');
 section.append(el('h3','','Registro de música jíbara y folclor puertorriqueño'),el('p','',''+JIBARA_DIRECTORY.length+' emisoras registradas · las fichas permanecen disponibles aunque el catálogo automático no responda. Las emisoras de programación relacionada no emiten exclusivamente música jíbara.'));
 const box=el('div','ref-grid');
 for(const ref of JIBARA_DIRECTORY){
  const card=el('article','ref-card');card.dataset.registered=ref.id;
  const candidate=(data?.all||[]).find(s=>ref.matches.some(n=>norm(s.name)===n||norm(s.name).startsWith(n+' ')||norm(s.name).startsWith(n+' (')));
  const stream=candidate|| (ref.stream?normalize({name:ref.name,countrycode:ref.countrycode,state:ref.city,tags:ref.tags,language:'spanish',homepage:ref.homepage,url:ref.stream,url_resolved:ref.stream}):null);
  card.append(el('strong','',ref.name),el('small','',ref.type+' · '+ref.city),el('p','',ref.description));
  const actions=el('div','ref-actions');
  if(stream){const b=el('button','play','▶ Escuchar aquí');b.onclick=()=>playStation(stream);actions.append(b)}
  else{const b=el('button','play','Buscar señal');b.onclick=()=>{resetFilters();$('q').value=ref.matches[0];start('explore');document.querySelector('.workspace').scrollIntoView({behavior:'smooth',block:'start'})};actions.append(b)}
  actions.append(externalLink('Web',ref.homepage),externalLink(ref.sourceLabel||'Ficha',ref.source));for(const item of ref.extraSources||[])actions.append(externalLink(item.label,item.url));
  card.append(actions,el('small','',candidate?'Señal de Radio Browser':ref.stream?'Señal publicada en fuente externa · disponibilidad variable':'Enlace registrado · señal directa pendiente'));box.append(card);
 }
 section.append(box);return section;
}

function collectionTiles(data){
 const panel=$('collectionPanel');panel.className='collection-panel';panel.replaceChildren();
 panel.append(el('h3','','Estilos y radios destacadas'));
 const meta=el('p','collection-meta',data?'Selecciona una colección para ver sus emisoras. Cada señal aparece una sola vez en estas selecciones.':'Buscando señales HTTPS publicadas por Radio Browser; cada estilo se consulta por separado.');
 panel.append(meta);
 if(!data){const progress=el('progress','collection-progress');progress.id='collectionProgress';progress.max=MUSIC_COLLECTIONS.length;progress.value=collectionDone;panel.append(progress)}
 const grid=el('div','collection-grid');
 for(const group of [{id:'all',label:'Todas las selecciones',description:'Todas las señales únicas'},...MUSIC_COLLECTIONS]){
  const rows=group.id==='all'?data?.all:data?.byGroup[group.id];
  const b=el('button','collection-tile'+(collectionActive===group.id?' active':''));b.dataset.collection=group.id;b.setAttribute('aria-pressed',String(collectionActive===group.id));b.title=group.description;
  b.append(el('strong','',group.label),el('span','',group.id==='jibara'?(JIBARA_DIRECTORY.length+' registradas'+(data?' · '+rows.length+' señales API':'')):data?(rows.length+' emisoras'):'Consultando…'));
  b.onclick=()=>{collectionActive=group.id;if(collectionData)renderCollectionResults();else collectionTiles(null)};grid.append(b);
 }
 panel.append(grid);
 const selected=MUSIC_COLLECTIONS.find(g=>g.id===collectionActive);
 if(collectionActive==='jibara')panel.append(jibaraRegistered(data));
 const refs=selected?(selected.id==='jibara'?[]:selected.links||[]):MUSIC_COLLECTIONS.filter(g=>g.id!=='jibara').flatMap(g=>g.links||[]);
 if(refs.length){const box=el('div','collection-links');box.append(el('strong','','Webs y fichas de referencia:'));for(const [label,url] of refs)box.append(externalLink(label,url));panel.append(box)}
 const actions=el('div','collection-actions');
 const b=el('button','secondary','Actualizar selecciones');b.disabled=!data;b.onclick=()=>{collectionData=null;start('collections')};
 actions.append(el('strong','',data?'Radio Browser · recuentos reales, sin fichas externas':'Consultas en curso'),b);panel.append(actions);
}
function renderCollectionResults(){
 if(activeView!=='collections'||!collectionData)return;
 const group=MUSIC_COLLECTIONS.find(g=>g.id===collectionActive);
 results=[...(group?collectionData.byGroup[group.id]:collectionData.all)].sort((a,b)=>sortRows(a,b,$('sort').value));
 $('breadcrumb').textContent='SELECCIONES MUSICALES';$('title').textContent=group?group.label:'Descubre más emisoras por estilo';
 $('summary').textContent=results.length+' emisoras únicas'+(group?' · '+group.description:' · '+MUSIC_COLLECTIONS.length+' selecciones musicales');
 if(group?.id==='jibara')$('summary').textContent=JIBARA_DIRECTORY.length+' emisoras registradas · '+results.length+' señales del catálogo automático';
 collectionTiles(collectionData);
 if(results.length)renderCards(results);else empty('No hay señales HTTPS en esta selección','Consulta las fichas disponibles o vuelve a actualizar cuando haya más emisoras en el catálogo.');
 const notes=[];
 if(collectionData.all.length<COLLECTION_TARGET)notes.push('Se encontraron '+collectionData.all.length+' señales únicas de la meta de '+COLLECTION_TARGET+'.');
 if(collectionData.failures)notes.push('Algunas consultas fallaron; puedes actualizar.');
 if(group&&!results.length&&group.links?.length)notes.push('Las fichas externas no se cuentan como transmisiones reproducibles.');
 showNotice(notes.join(' '));
}
async function renderCollections(){
 $('breadcrumb').textContent='SELECCIONES MUSICALES';$('title').textContent='Descubre más emisoras por estilo';
 if(collectionData){renderCollectionResults();return}
 collectionDone=0;collectionTiles(null);skeleton();$('summary').textContent='Consultando '+MUSIC_COLLECTIONS.length+' selecciones…';
 const controller=new AbortController();collectionController=controller;const signal=controller.signal;const data=new Array(MUSIC_COLLECTIONS.length);let cursor=0;
 try{
  await Promise.all(Array.from({length:5},async()=>{while(!signal.aborted){const i=cursor++;if(i>=MUSIC_COLLECTIONS.length)return;data[i]=await fetchCollection(MUSIC_COLLECTIONS[i],signal);if(signal.aborted)return;collectionDone++;if(activeView==='collections'&&collectionController===controller){$('summary').textContent='Consultadas '+collectionDone+' de '+MUSIC_COLLECTIONS.length+' selecciones…';const p=$('collectionProgress');if(p)p.value=collectionDone}}}));
  if(signal.aborted||activeView!=='collections'||collectionController!==controller)return;
  collectionData=allocateCollections(data);renderCollectionResults();
 }catch(e){if(signal.aborted)return;empty('No se pudo cargar la selección','Prueba Actualizar selecciones.');$('summary').textContent='No se pudo completar la consulta';const b=el('button','secondary','Reintentar');b.onclick=()=>start('collections');$('grid').firstElementChild.append(b)}
}

let cartagenaController=null,cartagenaCache=null,cartagenaQuery='',cartagenaMode='all',cartagenaLookup=null;
function ctgLocal(st){return st.countrycode==='CO'&&(norm(st.state).includes('cartagena')||norm(st.name).includes('cartagena')||norm(st.homepage).includes('/cartagena'))&&!/senal nacional|national feed/.test(norm(st.name))}
function ctgAlias(ref,st){
 const name=' '+norm(st.name).replace(/[^a-z0-9]+/g,' ').trim()+' ';
 return ref.aliases.some(term=>name.includes(' '+norm(term).replace(/[^a-z0-9]+/g,' ').trim()+' '));
}
const CTG_UNIQUE_IDS=new Set(['abaco-libros-y-cafe-alr-jazz-radio','dimension-estereo','radio-mision-celestial','santificate-radio','sonido-virtual','sra-arepa-radio','udec-radio','cartagena-stereo','champeta-cartagena-radio','cielo-cartagena','la-cartagenera-on-line','heroica-stereo','voces-stereo-online','la-efectiva-de-cartagena','la-40-radio-cartagena','jg-radio','saborvirtual','mapa-radio-cartagena','la-voz-14-online','lunazulestereo']);
function ctgMatch(ref,rows){
 return rows.find(st=>{
  if(st.countrycode!=='CO'||!/https:\/\//.test(st.url_resolved||'')&&!/https:\/\//.test(st.url||'')||/senal nacional|national feed/.test(norm(st.name))||!ctgAlias(ref,st))return false;
  if(ctgLocal(st))return true;
  if(!CTG_UNIQUE_IDS.has(ref.id)||!norm(st.state).includes('bolivar'))return false;
  return ref.aliases.some(term=>{
   const name=norm(st.name).replace(/\b(fm|am|online|colombia|bolivar)\b/g,' ').replace(/\d+(?:[.,]\d+)?/g,' ').replace(/[^a-z]+/g,' ').trim();
   const alias=norm(term).replace(/\b(online|fm|am)\b/g,' ').replace(/[^a-z]+/g,' ').trim();
   return alias.length>=4&&(name===alias||name===alias+' radio'||name==='radio '+alias||name===alias+' stereo'||name===alias+' estereo');
  });
 });
}
function ctgEntry(ref,rows){
 const match=ctgMatch(ref,rows);
 if(ref.stream)return normalize({name:ref.name,countrycode:'CO',country:'Colombia',state:'Cartagena',tags:ref.genre,language:'spanish',homepage:ref.homepage||ref.source,url:ref.stream,url_resolved:ref.stream,codec:/\.mp3(?:$|\?)/i.test(ref.stream)?'MP3':''});
 if(match)return {...match,name:ref.name,state:'Cartagena',homepage:ref.homepage||match.homepage||ref.source};
 return null;
}
function ctgNational(ref){
 return ref.nationalStream?normalize({name:ref.name.replace(/ Cartagena$/,'')+' · señal nacional',countrycode:'CO',country:'Colombia',state:'Señal nacional',tags:ref.genre,language:'spanish',homepage:ref.homepage||ref.source,url:ref.nationalStream,url_resolved:ref.nationalStream}):null;
}
async function ctgSearchAndPlay(ref,button,status){
 if(cartagenaLookup)cartagenaLookup.abort();
 const controller=new AbortController();cartagenaLookup=controller;const timeout=setTimeout(()=>controller.abort(),14000);
 button.disabled=true;button.textContent='Buscando señal…';status.textContent='Consultando señales HTTPS de la emisora…';
 const params={countrycode:'CO',hidebroken:true,is_https:true,order:'votes',reverse:true,limit:100};
 const names=[...new Set([ref.name, ...ref.aliases])].slice(0,3);
 try{
  const responses=await Promise.allSettled(names.map(name=>api('stations/search',{...params,name},controller.signal)));
  if(controller.signal.aborted||cartagenaLookup!==controller||activeView!=='cartagena')return;
  const rows=collectionUnique(responses.flatMap(r=>r.status==='fulfilled'&&Array.isArray(r.value)?r.value.map(normalize):[]));
  const match=ctgMatch(ref,rows);
  if(match){
   cartagenaCache={rows:collectionUnique([...(cartagenaCache?.rows||[]),match]),failures:cartagenaCache?.failures||0};
   drawCartagena(cartagenaCache);if(activeView==='cartagena')playStation(ctgEntry(ref,cartagenaCache.rows));
  }else{
   status.textContent=responses.every(r=>r.status==='rejected')?'Catálogo no disponible · reintenta o consulta la ficha.':'No se encontró una señal HTTPS local · consulta la web o ficha.';
   toast(status.textContent);
  }
 }finally{
  clearTimeout(timeout);if(cartagenaLookup===controller){cartagenaLookup=null;if(button.isConnected){button.disabled=false;button.textContent='▶ Buscar y escuchar';if(controller.signal.aborted)status.textContent='Búsqueda interrumpida · vuelve a intentar.'}}
  else if(button.isConnected){button.disabled=false;button.textContent='▶ Buscar y escuchar';status.textContent='Búsqueda cancelada · vuelve a intentar.'}
 }
}
function drawCartagena(data,waiting=false){
 if(activeView!=='cartagena')return;
 const panel=$('cartagenaPanel');panel.className='collection-panel';panel.replaceChildren();
 const rows=data?.rows||[];
 const entries=CARTAGENA_DIRECTORY.map(ref=>({ref,station:ctgEntry(ref,rows)}));
 const consumed=new Set(entries.map(({ref})=>ctgMatch(ref,rows)).filter(Boolean).map(keyFor));
 const extras=rows.filter(st=>ctgLocal(st)&&!consumed.has(keyFor(st))&&!CARTAGENA_DIRECTORY.some(ref=>ctgAlias(ref,st)));
 const streams=collectionUnique(entries.map(x=>x.station).filter(Boolean).concat(extras));
 results=streams;
 $('breadcrumb').textContent='COLOMBIA › BOLÍVAR › CARTAGENA';
 $('title').textContent='Emisoras de Cartagena de Indias';
 $('summary').textContent=CARTAGENA_DIRECTORY.length+' emisoras registradas · '+entries.filter(e=>e.station).length+' con señal HTTPS · '+entries.filter(e=>!e.station).length+' para buscar' +(extras.length?' · '+extras.length+' adicionales':'')+(waiting?' · buscando más…':'');
 const controls=el('div','ctg-controls'),search=el('input','catalog-search');search.type='search';search.placeholder='Buscar emisora, frecuencia o género…';search.setAttribute('aria-label','Buscar emisora en Cartagena');search.value=cartagenaQuery;
 const mode=el('select');mode.setAttribute('aria-label','Filtrar señales');mode.append(new Option('Todas las emisoras','all'),new Option('Con señal directa','play'),new Option('Pendientes de señal directa','pending'));mode.value=cartagenaMode;
 const refresh=el('button','secondary','Actualizar señales');refresh.disabled=waiting;refresh.onclick=()=>{cartagenaCache=null;start('cartagena')};controls.append(search,mode,refresh);panel.append(controls);
 const list=el('div','ref-grid ctg-grid');const status=el('p','collection-meta');panel.append(status,list);
 function draw(){
  list.replaceChildren();let n=0;
  const q=norm(cartagenaQuery);
  for(const {ref,station} of entries){
   if(q&&!norm([ref.name,ref.dial,ref.genre].join(' ')).includes(q))continue;
   if(cartagenaMode==='play'&&!station||cartagenaMode==='pending'&&station)continue;
   const card=el('article','ref-card cartagena-station');card.dataset.cartagena=ref.id;
   if(station)card.dataset.key=keyFor(station);
   card.append(el('strong','',ref.name),el('small','',[ref.dial,ref.city].filter(Boolean).join(' · ')),el('p','ctg-genre',ref.genre));
   const actions=el('div','ref-actions');
   const signalStatus=el('small','ctg-signal-status',station?(ref.stream?'Señal HTTPS publicada':'Señal de Radio Browser'):'Señal local pendiente de confirmar');signalStatus.setAttribute('aria-live','polite');
   if(station){const b=el('button','play','▶ Escuchar');b.onclick=()=>{cartagenaLookup?.abort();playStation(station)};actions.append(b)}
   else{const b=el('button','play','▶ Buscar y escuchar');b.title='Buscar una transmisión HTTPS de '+ref.name;b.onclick=()=>ctgSearchAndPlay(ref,b,signalStatus);actions.append(b);
    const national=ctgNational(ref);if(national){const n=el('button','secondary','▶ Señal nacional');n.title='Escuchar la señal nacional, no la programación local';n.onclick=()=>{cartagenaLookup?.abort();playStation(national)};actions.append(n)}}
   if(ref.streamSource&&ref.streamSource!==ref.source)actions.append(externalLink('Fuente audio',ref.streamSource));
   if(ref.homepage)actions.append(externalLink('Web',ref.homepage));
   actions.append(externalLink('Ficha',ref.source));
   if(ref.aradio&&ref.aradio!==ref.source)actions.append(externalLink('ARadio',ref.aradio));
   card.append(actions,signalStatus);
   list.append(card);n++;
  }
  if(cartagenaMode!=='pending')for(const st of extras){
   if(q&&!norm([st.name,st.tags].join(' ')).includes(q))continue;
   const card=el('article','ref-card cartagena-station');card.dataset.key=keyFor(st);card.append(el('strong','',st.name),el('small','','Cartagena · Radio Browser'),el('p','ctg-genre',st.tags||'Radio en línea'));
   const actions=el('div','ref-actions'),b=el('button','play','▶ Escuchar');b.onclick=()=>playStation(st);actions.append(b);if(st.homepage)actions.append(externalLink('Web',st.homepage));card.append(actions);list.append(card);n++;
  }
  status.textContent=n+' fichas visibles · '+(waiting?'consultando Radio Browser…':'las señales pueden variar según la emisora.');
  if(!n)list.append(el('div','empty','No hay coincidencias con este filtro.'));
  updatePlaybackUI();
 }
 search.oninput=()=>{cartagenaQuery=search.value;draw()};mode.onchange=()=>{cartagenaMode=mode.value;draw()};draw();
 if(data?.failures)showNotice('Algunas consultas automáticas no respondieron. Las fichas registradas siguen disponibles.');
}
async function renderCartagena(){
 if(cartagenaCache){drawCartagena(cartagenaCache);return}
 const controller=new AbortController();cartagenaController=controller;const signal=controller.signal;
 drawCartagena(null,true);
 const queries=[{state:'Cartagena'},{name:'Cartagena'},{state:'Bolívar'},{state:'Bolivar'}];
 const responses=await Promise.allSettled(queries.map(q=>api('stations/search',{...q,countrycode:'CO',hidebroken:true,is_https:true,order:'votes',reverse:true,limit:200},signal)));
 if(signal.aborted||cartagenaController!==controller||activeView!=='cartagena')return;
 const rows=collectionUnique(responses.flatMap(r=>r.status==='fulfilled'&&Array.isArray(r.value)?r.value.map(normalize).filter(st=>ctgLocal(st)||CARTAGENA_DIRECTORY.some(ref=>ctgMatch(ref,[st]))):[]));
 cartagenaCache={rows:collectionUnique([...(cartagenaCache?.rows||[]),...rows]),failures:responses.filter(r=>r.status==='rejected'||!Array.isArray(r.value)).length};drawCartagena(cartagenaCache);
}

init();
