const $=s=>document.querySelector(s);const typeColors={fire:"#ffcfad",water:"#c5e4ff",grass:"#d0f2ce",electric:"#fff0a8",psychic:"#f5d4f4",ice:"#d5f7f7",dragon:"#dcd2ff",normal:"#e7e7e7",poison:"#ead5f5",ground:"#f1dfc4",fairy:"#f9d9e8",bug:"#e5f0bd",fighting:"#f2c9c4",rock:"#e6ddc8",ghost:"#d8d4ef",steel:"#dce2ea",dark:"#c9cbd4",flying:"#dce7ff"};async function getJSON(url){const res=await fetch(url);if(!res.ok){const error=new Error("Request failed");error.status=res.status;throw error;}return res.json();}function showError(target,message){target.innerHTML="";const p=document.createElement("p");p.className="error";p.textContent=message;target.append(p);}async function searchPokemon(name){const target=$("#pokemon-result");target.innerHTML='<p class="loading">Loading Pokémon…</p>';try{const p=await getJSON("https://pokeapi.co/api/v2/pokemon/"+encodeURIComponent(name.trim().toLowerCase()));const type=p.types[0].type.name;const card=document.createElement("article");card.className="pokemon-card";card.style.background=typeColors[type]||"#eee";const img=document.createElement("img");img.src=p.sprites.other["official-artwork"].front_default||p.sprites.front_default;img.alt=p.name;const title=document.createElement("h3");title.textContent="#"+p.id+" "+p.name;const types=document.createElement("div");types.className="types";p.types.forEach(t=>{const span=document.createElement("span");span.textContent=t.type.name;types.append(span);});card.append(img,title,types);p.stats.forEach(s=>{const row=document.createElement("div");row.className="stat";const label=document.createElement("span");label.textContent=s.stat.name;const track=document.createElement("div");track.className="stat-track";const fill=document.createElement("i");fill.style.width=Math.min(s.base_stat/255*100,100)+"%";track.append(fill);const val=document.createElement("b");val.textContent=s.base_stat;row.append(label,track,val);card.append(row);});const add=document.createElement("button");add.textContent="Add to team";add.addEventListener("click",()=>addToTeam(p));card.append(add);target.replaceChildren(card);}catch(e){showError(target,e.status===404?"Pokémon not found. Check the spelling.":"Something went wrong. Check your internet connection and try again.");}}$("#pokemon-form").addEventListener("submit",e=>{e.preventDefault();const name=$("#pokemon-name").value.trim();if(name)searchPokemon(name);});let page=0;async function loadPage(){const grid=$("#pokemon-grid");grid.innerHTML='<p class="loading">Loading Pokémon…</p>';$("#page-number").textContent="Page "+(page+1);$("#previous").disabled=page===0;try{const data=await getJSON("https://pokeapi.co/api/v2/pokemon?offset="+(page*12)+"&limit=12");const details=await Promise.all(data.results.map(x=>getJSON(x.url)));grid.replaceChildren();details.forEach(p=>{const item=document.createElement("div");item.className="mini";const img=document.createElement("img");img.src=p.sprites.front_default;img.alt=p.name;const name=document.createElement("p");name.textContent="#"+p.id+" "+p.name;item.append(img,name);item.addEventListener("click",()=>{$("#pokemon-name").value=p.name;searchPokemon(p.name);window.scrollTo({top:0,behavior:"smooth"});});grid.append(item);});}catch(e){showError(grid,"Could not load the Pokémon list. Please try again.");}}$("#previous").addEventListener("click",()=>{if(page>0){page--;loadPage();}});$("#next").addEventListener("click",()=>{page++;loadPage();});const weatherText=code=>code===0?["Clear sky","☀️"]:code<=3?["Partly cloudy","⛅"]:code<=48?["Fog","🌫️"]:code<=67?["Rain","🌧️"]:code<=77?["Snow","❄️"]:code<=82?["Showers","🌦️"]:code<=86?["Snow showers","🌨️"]:["Thunderstorm","⛈️"];$("#weather-form").addEventListener("submit",async e=>{e.preventDefault();const city=$("#city").value.trim(),out=$("#weather-result");if(!city){showError(out,"Please enter a city.");return;}out.innerHTML='<p class="loading">Finding the forecast…</p>';try{const geo=await getJSON("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(city)+"&count=1&language=en&format=json");if(!geo.results?.length){showError(out,"City not found. Try another name.");return;}const place=geo.results[0];const query="https://api.open-meteo.com/v1/forecast?latitude="+place.latitude+"&longitude="+place.longitude+"&current=temperature_2m,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto";const data=await getJSON(query);const [desc,icon]=weatherText(data.current.weather_code);const box=document.createElement("div");box.className="weather-card";box.innerHTML='<div class="weather-icon"></div><h3></h3><p class="temperature"></p><p class="details"></p><div class="forecast"></div>';box.querySelector(".weather-icon").textContent=icon;box.querySelector("h3").textContent=place.name+", "+(place.country||"");box.querySelector(".temperature").textContent=data.current.temperature_2m+"°C · "+desc;box.querySelector(".details").textContent="Wind "+data.current.wind_speed_10m+" km/h";const forecast=box.querySelector(".forecast");data.daily.time.slice(0,5).forEach((day,i)=>{const item=document.createElement("p");item.textContent=new Date(day+"T12:00:00").toLocaleDateString(undefined,{weekday:"short"})+": "+data.daily.temperature_2m_min[i]+"° / "+data.daily.temperature_2m_max[i]+"°";forecast.append(item);});out.replaceChildren(box);}catch(e){showError(out,"Weather unavailable. Check your connection and try again.");}});searchPokemon("pikachu");loadPage();
$('#compare').addEventListener('click', async () => {
  const button = $('#compare');
  button.disabled = true;
  $('#timing').textContent = 'Measuring sequential and concurrent requests…';
  try {
    const list = await getJSON('https://pokeapi.co/api/v2/pokemon?offset=' + (page * 12) + '&limit=12');
    let start = performance.now();
    for (const item of list.results) await getJSON(item.url);
    const sequential = Math.round(performance.now() - start);
    start = performance.now();
    await Promise.all(list.results.map(item => getJSON(item.url)));
    const concurrent = Math.round(performance.now() - start);
    $('#timing').textContent = 'Sequential: ' + sequential + ' ms · Concurrent: ' + concurrent + ' ms. Results vary with network and caching.';
  } catch {
    $('#timing').textContent = 'Timing unavailable. Check your connection and try again.';
  } finally { button.disabled = false; }
});

const team = [];
function renderTeam() {
  const list = $('#team-list');
  list.replaceChildren();
  team.forEach(p => {
    const button = document.createElement('button');
    button.textContent = p.name + ' ×';
    button.setAttribute('aria-label', 'Remove ' + p.name);
    button.addEventListener('click', () => {
      team.splice(team.findIndex(item => item.id === p.id), 1);
      renderTeam();
    });
    list.append(button);
  });
  $('#team-status').textContent = team.length + ' / 6 members';
}
function addToTeam(p) {
  if (team.some(item => item.id === p.id)) { $('#team-status').textContent = 'Already on your team.'; return; }
  if (team.length >= 6) { $('#team-status').textContent = 'Your team is full.'; return; }
  team.push({ id: p.id, name: p.name });
  renderTeam();
}
renderTeam();
