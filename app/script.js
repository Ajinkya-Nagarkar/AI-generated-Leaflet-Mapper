// === YOUR 18 CAMPUS POINTS (from lat_long.kml) ===
// This list is now complete and matches your KML file.
const campusLocations = [
// Libraries
{ name: 'Leavey Library', coords: [34.02153309333901, -118.28303081842726] },
{ name: 'Doheny Library', coords: [34.02037610311187, -118.28415037766956] },
{ name: 'Hoose Library', coords: [34.01862473274226, -118.28648403988029] },

// Eateries
{ name: 'RTCC', coords: [34.020222664905454, -118.28631152888664] },
{ name: 'EVK', coords: [34.02125547141978, -118.28220510101738] },
{ name: 'Fertitta Cafe', coords: [34.01893001215148, -118.282298223626] },

// Waterworks
{ name: 'Genaration Fountain', coords: [34.02219592908872, -118.28324727244882] },
{ name: 'Doheny Fountatin', coords: [34.02052962767855, -118.28446687377786] },
{ name: 'Shumway Fountain', coords: [34.020222664905454, -118.28526674152653] },
{ name: 'Fubon Fountain', coords: [34.02523104748001, -118.28503409869414] },
{ name: 'Marshall Fountain', coords: [34.019087507543276, -118.2850333084606] },

// Department Buildings
{ name: 'SAL', coords: [34.01947731108682, -118.28924344811942] },
{ name: 'SGM', coords: [34.0213192, -118.2890078] },
{ name: 'USC Viterbi', coords: [34.0200484306049, -118.28806356068792] },
{ name: 'TTH', coords: [34.02238227716023, -118.28406684402886] },
{ name: 'USC Law', coords: [34.01884785174663, -118.28417482327542] },
{ name: 'USC Architecture', coords: [34.01928644715761, -118.28771237025748] },
{ name: 'USC Marshall', coords: [34.018599348625884, -118.2855286653286] }
];

// 1. Initialize the map and set its view to USC
const map = L.map('map').setView([34.0224, -118.2851], 15);

// 2. Add the base map tile layer (OpenStreetMap)
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// 3. Get references to ALL the HTML elements
const latInput = document.getElementById('lat');
const lonInput = document.getElementById('lon');
const okButton = document.getElementById('ok-button');
const prevButton = document.getElementById('prev-button');
const nextButton = document.getElementById('next-button');
const pointNameDisplay = document.getElementById('point-name');

// 4. State variables
let marker = null;
let currentIndex = -1; // Start at -1 so first "next" is 0

// 5. --- Core Plotting Function ---
function plotPoint(lat, lon, name) {
if (!isNaN(lat) && !isNaN(lon)) {
const newCoords = [lat, lon];
const popupText = `${name}<br/>${lat.toFixed(6)}, ${lon.toFixed(6)}`;

if (marker === null) {
    marker = L.marker(newCoords).addTo(map)
    .bindPopup(popupText)
    .openPopup();
} else {
    marker.setLatLng(newCoords)
    .setPopupContent(popupText)
    .openPopup();
}
map.flyTo(newCoords, 17); // Zoom in a bit closer
} else {
alert("Invalid coordinates.");
}
}

// 6. --- Button Event Listeners ---

// "Next" Button
nextButton.addEventListener('click', function() {
currentIndex++;
if (currentIndex >= campusLocations.length) {
currentIndex = 0; // Loop back to start
}

const loc = campusLocations[currentIndex];
pointNameDisplay.textContent = loc.name;
plotPoint(loc.coords[0], loc.coords[1], loc.name);
});

// "Previous" Button
prevButton.addEventListener('click', function() {
currentIndex--;
if (currentIndex < 0) {
currentIndex = campusLocations.length - 1; // Loop to end
}

const loc = campusLocations[currentIndex];
pointNameDisplay.textContent = loc.name;
plotPoint(loc.coords[0], loc.coords[1], loc.name);
});

// "Go" Button (for manual entry)
okButton.addEventListener('click', function() {
const lat = parseFloat(latInput.value);
const lon = parseFloat(lonInput.value);
pointNameDisplay.textContent = "Manual Entry";
plotPoint(lat, lon, "Manual Entry");
});