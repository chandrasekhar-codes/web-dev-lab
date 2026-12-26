const $=s=>document.querySelector(s);const TASK_KEY="remember-tasks:v1",THEME_KEY="remember-theme:v1",SCORE_KEY="p8-leaderboard:v1";function load(key,fallback){try{const raw=localStorage.getItem(key);return raw===null?fallback:JSON.parse(raw);}catch(error){console.warn("Saved data was invalid for",key,error);return fallback;}}function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(error){console.warn("Could not save data. Storage may be full or blocked.",error);return false;}}let tasks=load(TASK_KEY,[]);function render(){const list=$("#tasks");list.replaceChildren();tasks.forEach(task=>{const li=document.createElement("li");if(task.done)li.classList.add("done");const check=document.createElement("input");check.type="checkbox";check.checked=task.done;check.setAttribute("aria-label","Complete task");check.addEventListener("change",()=>{task.done=check.checked;render();});const text=document.createElement("span");text.textContent=task.text;const remove=document.createElement("button");remove.className="remove";remove.textContent="Delete";remove.addEventListener("click",()=>{tasks=tasks.filter(t=>t.id!==task.id);render();});li.append(check,text,remove);list.append(li);});$("#task-count").textContent=tasks.filter(t=>!t.done).length+" tasks left";save(TASK_KEY,tasks);}$("#task-form").addEventListener("submit",e=>{e.preventDefault();const text=$("#task-input").value.trim();if(!text)return;tasks.push({id:Date.now()+Math.random(),text,done:false});$("#task-input").value="";render();});function applyTheme(theme){document.documentElement.dataset.theme=theme;$("#theme-toggle").textContent=theme==="dark"?"Use light theme":"Use dark theme";}let theme=load(THEME_KEY,"light");applyTheme(theme);$("#theme-toggle").addEventListener("click",()=>{theme=theme==="light"?"dark":"light";applyTheme(theme);save(THEME_KEY,theme);});$("#reset-scores").addEventListener("click",()=>{if(confirm("Delete the saved Practical 6 leaderboard?")){localStorage.removeItem(SCORE_KEY);alert("Leaderboard reset.");}});window.addEventListener("storage",e=>{if(e.key===TASK_KEY){tasks=load(TASK_KEY,[]);render();}});let savedRequests=load("p8-saved-requests:v1",0);async function getJSON(url){const response=await fetch(url);if(!response.ok)throw new Error("Network request failed");return response.json();}function weatherCode(code){if(code===0)return"Clear sky ☀️";if(code<=3)return"Cloudy ⛅";if(code<=48)return"Fog 🌫️";if(code<=67)return"Rain 🌧️";if(code<=77)return"Snow ❄️";if(code<=82)return"Showers 🌦️";return"Thunderstorm ⛈️";}$("#weather-form").addEventListener("submit",async e=>{e.preventDefault();const city=$("#city").value.trim();if(!city){$("#weather-status").textContent="Please enter a city.";return;}const key="remember-weather:"+city.toLowerCase()+":v1";const cached=load(key,null);if(cached&&Date.now()-cached.fetchedAt<10*60*1000){savedRequests+=2;save("p8-saved-requests:v1",savedRequests);showWeather(cached.data,true);return;}$("#weather-status").textContent="Loading fresh weather…";try{const geo=await getJSON("https://geocoding-api.open-meteo.com/v1/search?name="+encodeURIComponent(city)+"&count=1");if(!geo.results?.length){$("#weather-status").textContent="City not found.";return;}const place=geo.results[0];const url="https://api.open-meteo.com/v1/forecast?latitude="+place.latitude+"&longitude="+place.longitude+"&current=temperature_2m,wind_speed_10m,weather_code&timezone=auto";const data=await getJSON(url);const result={place,data};save(key,{fetchedAt:Date.now(),data:result});showWeather(result,false);}catch(error){$("#weather-status").textContent="Weather could not be loaded. Check your connection.";}});function showWeather(result,cached){save("p8-saved-requests:v1",savedRequests);const {place,data}=result;$("#weather-status").textContent=cached?"Showing cached result (less than 10 minutes old).":"Fresh result just fetched.";$("#weather-result").innerHTML="";const box=document.createElement("div");box.className="weather-card";const title=document.createElement("h3");title.textContent=place.name+", "+(place.country||"");const temp=document.createElement("strong");temp.textContent=data.current.temperature_2m+"°C";const condition=document.createElement("p");condition.textContent=weatherCode(data.current.weather_code);const wind=document.createElement("p");wind.textContent="Wind: "+data.current.wind_speed_10m+" km/h";box.append(title,temp,condition,wind);$("#weather-result").append(box);$("#saved-count").textContent="Network requests saved: "+savedRequests;}render();
const habitKey = 'p8-habits:v1';
let habits = load(habitKey, []);
if (!Array.isArray(habits)) habits = [];
function drawHabits() {
  const list = $('#habits');
  list.replaceChildren();
  habits.forEach((habit, index) => {
    const row = document.createElement('li');
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = Boolean(habit.done);
    check.setAttribute('aria-label', 'Complete ' + habit.name);
    check.addEventListener('change', () => { habit.done = check.checked; save(habitKey, habits); });
    const name = document.createElement('span');
    name.textContent = habit.name + (habit.date ? " · " + habit.date : "");
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => { habits.splice(index, 1); save(habitKey, habits); drawHabits(); });
    row.append(check, name, remove);
    list.append(row);
  });
}
$('#habit-form').addEventListener('submit', e => {
  e.preventDefault();
  const name = $('#habit-name').value.trim();
  if (!name) return;
  habits.push({ name, date: $('#habit-date').value, done: false });
  $('#habit-name').value = '';
  save(habitKey, habits);
  drawHabits();
});
$('#export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(habits, null, 2)], {type:'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'habits.json';
  link.click();
  URL.revokeObjectURL(url);
});
$('#import').addEventListener('change', async e => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data) || !data.every(h => h && typeof h.name === 'string' && h.name.length <= 80 && typeof h.done === 'boolean' && (h.date === undefined || typeof h.date === 'string'))) throw new Error();
    habits = data;
    save(habitKey, habits);
    drawHabits();
    $('#habit-status').textContent = 'Habits imported.';
  } catch { $('#habit-status').textContent = 'Choose a valid habit JSON file.'; }
  e.target.value = '';
});
window.addEventListener('storage', e => {
  if (e.key === habitKey) { habits = load(habitKey, []); if (!Array.isArray(habits)) habits = []; drawHabits(); }
  if (e.key === THEME_KEY) applyTheme(load(THEME_KEY, 'light'));
});
drawHabits();

$('#habit-date').value = new Date().toISOString().slice(0,10);
