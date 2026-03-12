// Section Navigation
function showHome(){document.getElementById("home").style.display="block";document.getElementById("searchPage").style.display="none";document.getElementById("comparePage").style.display="none";}
function showSearch(){document.getElementById("home").style.display="none";document.getElementById("searchPage").style.display="block";document.getElementById("comparePage").style.display="none";}
function showCompare(){document.getElementById("home").style.display="none";document.getElementById("searchPage").style.display="none";document.getElementById("comparePage").style.display="block";populateCompareSelects();}
function toggleMode(){document.body.classList.toggle("light");}

// Global Stats
document.getElementById("totalCountries").innerText=countries.length;
let totalPop=countries.reduce((a,b)=>a+b.population,0);
document.getElementById("totalPopulation").innerText=totalPop.toLocaleString();
document.getElementById("avgPopulation").innerText=Math.round(totalPop/countries.length).toLocaleString();

// Top 10 Population Chart
let top10=countries.sort((a,b)=>b.population-a.population).slice(0,10);
new Chart(document.getElementById("popChart"),{type:'bar',data:{labels:top10.map(c=>c.name.common),datasets:[{label:"Population",data:top10.map(c=>c.population),backgroundColor:'#3b82f6'}]},options:{animation:{duration:1500,easing:'easeOutBounce'}}});

// Population by Region Chart
let regions={};
countries.forEach(c=>{let r=c.region||"Other";regions[r]?regions[r]+=c.population:regions[r]=c.population;});
new Chart(document.getElementById("regionChart"),{type:'doughnut',data:{labels:Object.keys(regions),datasets:[{data:Object.values(regions),backgroundColor:['#3b82f6','#f97316','#10b981','#facc15','#8b5cf6']}]},options:{animation:{duration:1500}}});

// Search Suggestion
function suggest(){
let text=document.getElementById("search").value.toLowerCase();
let region=document.getElementById("regionFilter").value;
let sug=document.getElementById("suggestions");sug.innerHTML="";
countries.filter(c=>c.name.common.toLowerCase().includes(text)&&(region==='all'||c.region===region)).slice(0,5).forEach(c=>{
let div=document.createElement("div");div.className="suggestion";div.innerText=c.name.common;div.onclick=()=>showCountry(c);sug.appendChild(div);
});
}

// Show Country Card + Map
function showCountry(c){
let density=(c.population/c.area).toFixed(2);
let html=`<div class="countryCard">
<h2>${c.name.common}</h2>
<img class="flag" src="${c.flags.png}">
<p>Capital: ${c.capital}</p><p>Region: ${c.region}</p>
<p>Population: ${c.population.toLocaleString()}</p>
<p>Area: ${c.area} km²</p>
<p>Population Density: ${density} /km²</p>
<div id="map"></div></div>`;
document.getElementById("countryResult").innerHTML=html;

// Map
let map=L.map('map').setView(c.latlng,4);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
L.marker(c.latlng).addTo(map).bindPopup(c.name.common).openPopup();
}

// Random Country
function randomCountry(){let c=countries[Math.floor(Math.random()*countries.length)];showCountry(c);}

// Compare Countries (Population Chart Only)
let compareChartInstance=null;
function populateCompareSelects(){
let sel1=document.getElementById("compare1");let sel2=document.getElementById("compare2");
if(sel1.options.length>0)return;
countries.forEach(c=>{let o1=document.createElement("option");o1.value=c.name.common;o1.text=c.name.common;sel1.add(o1);
let o2=document.createElement("option");o2.value=c.name.common;o2.text=c.name.common;sel2.add(o2);});
}

function compareCountries(){
let c1=countries.find(c=>c.name.common===document.getElementById("compare1").value);
let c2=countries.find(c=>c.name.common===document.getElementById("compare2").value);
let html=`<div class="compareCard">
<h3>${c1.name.common} VS ${c2.name.common}</h3>
<p>Area: ${c1.area} km² VS ${c2.area} km²</p>
<p>Population Density: ${(c1.population/c1.area).toFixed(2)} VS ${(c2.population/c2.area).toFixed(2)}</p>
</div>
<div class="compareChartBox"><canvas id="compareChart"></canvas></div>
<p id="compareExplanation">
Diagram di atas menampilkan perbandingan jumlah populasi antara kedua negara.
</p>`;
document.getElementById("compareResult").innerHTML=html;

// Chart populasi
if(compareChartInstance) compareChartInstance.destroy();
compareChartInstance=new Chart(document.getElementById("compareChart"),{
type:'bar',
data:{labels:[c1.name.common,c2.name.common],datasets:[{label:"Population",data:[c1.population,c2.population],backgroundColor:['#3b82f6','#f97316']}]},
options:{responsive:true,plugins:{legend:{display:false}},animation:{duration:1500,easing:'easeOutBounce'}}
});
}