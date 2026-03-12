<?php
$url="https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,area,latlng";
$data=file_get_contents($url);
$countries=json_decode($data,true);
?>
<!DOCTYPE html>
<html>
<head>
<title>Country search</title>
<link rel="stylesheet" href="style.css">
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
<link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css"/>
<script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
</head>
<body>

<header>
<h2>🌍 Country Explorer </h2>
<div class="menu">
<button onclick="showHome()">Home</button>
<button onclick="showSearch()">Search</button>
<button onclick="showCompare()">Compare</button>
<button onclick="randomCountry()">🎲 Surprise</button>
<button onclick="toggleMode()">🌙 Mode</button>
</div>
</header>

<!-- Home -->
<section id="home">
<h2>Global Statistics</h2>
<div class="stats">
<div class="statCard"><h3>Total Countries</h3><p id="totalCountries"></p></div>
<div class="statCard"><h3>Total Population</h3><p id="totalPopulation"></p></div>
<div class="statCard"><h3>Average Population</h3><p id="avgPopulation"></p></div>
</div>

<h2>Top 10 Population</h2>
<div class="chartBox"><canvas id="popChart"></canvas></div>

<h2>Population by Region</h2>
<div class="chartBox"><canvas id="regionChart"></canvas></div>
</section>

<!-- Search -->
<section id="searchPage" style="display:none">
<h2>Search Country</h2>
<input type="text" id="search" placeholder="Type country name..." onkeyup="suggest()" autocomplete="off">
<select id="regionFilter" onchange="suggest()">
<option value="all">All Regions</option>
<option value="Africa">Africa</option>
<option value="Americas">Americas</option>
<option value="Asia">Asia</option>
<option value="Europe">Europe</option>
<option value="Oceania">Oceania</option>
</select>
<div id="suggestions"></div>
<div id="countryResult"></div>
</section>

<!-- Compare -->
<section id="comparePage" style="display:none">
<h2>Country Comparison</h2>
<select id="compare1"></select>
<select id="compare2"></select>
<button onclick="compareCountries()">Compare</button>
<div id="compareResult"></div>
</section>

<script>
let countries=<?php echo json_encode($countries); ?>;
</script>
<script src="script.js"></script>
</body>
</html>