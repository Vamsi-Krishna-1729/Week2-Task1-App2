require([
  "esri/Map",
  "esri/views/MapView",
  "esri/layers/FeatureLayer"
], function(Map, MapView, FeatureLayer) {

  var map = new Map({
    basemap: "streets-navigation-vector"  
  });

  // Set up the view
  var view = new MapView({
    container: "viewDiv",
    map: map,
    center: [-90.1994, 38.6270], 
    zoom: 11
  });

  
  var featureLayer_1 = new FeatureLayer({
    url: "https://services7.arcgis.com/ZodPOMBKsdAsTqF4/arcgis/rest/services/St_Louis_City_Neighborhoods/FeatureServer"
  });

  var featureLayer_2 = new FeatureLayer({
    url: "https://services9.arcgis.com/l9yXFvhjz46ekkZV/arcgis/rest/services/St_Louis_City_Parks/FeatureServer"
  });

  map.add(featureLayer_1);
  map.add(featureLayer_2);

});
