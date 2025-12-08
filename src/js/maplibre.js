import maplibregl from "maplibre-gl";

const carte = new maplibregl.Map({
	container: "mapContainer",
	center: [-66.458333, 80.826389],
	style: "https://tiles.stadiamaps.com/styles/stamen_watercolor.json",
	zoom: 2,
	attributionControl: false
})