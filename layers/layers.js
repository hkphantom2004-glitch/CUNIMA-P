var wms_layers = [];

var format_BOUNDARY_0 = new ol.format.GeoJSON();
var features_BOUNDARY_0 = format_BOUNDARY_0.readFeatures(json_BOUNDARY_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BOUNDARY_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BOUNDARY_0.addFeatures(features_BOUNDARY_0);
var lyr_BOUNDARY_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BOUNDARY_0, 
                style: style_BOUNDARY_0,
                popuplayertitle: 'BOUNDARY',
                interactive: true,
                title: '<img src="styles/legend/BOUNDARY_0.png" /> BOUNDARY'
            });
var format_GROUNDS_1 = new ol.format.GeoJSON();
var features_GROUNDS_1 = format_GROUNDS_1.readFeatures(json_GROUNDS_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GROUNDS_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GROUNDS_1.addFeatures(features_GROUNDS_1);
var lyr_GROUNDS_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GROUNDS_1, 
                style: style_GROUNDS_1,
                popuplayertitle: 'GROUNDS',
                interactive: true,
                title: '<img src="styles/legend/GROUNDS_1.png" /> GROUNDS'
            });
var format_MAINGROUND_2 = new ol.format.GeoJSON();
var features_MAINGROUND_2 = format_MAINGROUND_2.readFeatures(json_MAINGROUND_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_MAINGROUND_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_MAINGROUND_2.addFeatures(features_MAINGROUND_2);
var lyr_MAINGROUND_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_MAINGROUND_2, 
                style: style_MAINGROUND_2,
                popuplayertitle: 'MAIN GROUND',
                interactive: true,
                title: '<img src="styles/legend/MAINGROUND_2.png" /> MAIN GROUND'
            });
var format_PARKINGLOTS_3 = new ol.format.GeoJSON();
var features_PARKINGLOTS_3 = format_PARKINGLOTS_3.readFeatures(json_PARKINGLOTS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PARKINGLOTS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PARKINGLOTS_3.addFeatures(features_PARKINGLOTS_3);
var lyr_PARKINGLOTS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PARKINGLOTS_3, 
                style: style_PARKINGLOTS_3,
                popuplayertitle: 'PARKING LOTS',
                interactive: true,
                title: '<img src="styles/legend/PARKINGLOTS_3.png" /> PARKING LOTS'
            });
var format_ROADS_4 = new ol.format.GeoJSON();
var features_ROADS_4 = format_ROADS_4.readFeatures(json_ROADS_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ROADS_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ROADS_4.addFeatures(features_ROADS_4);
var lyr_ROADS_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ROADS_4, 
                style: style_ROADS_4,
                popuplayertitle: 'ROADS',
                interactive: true,
                title: '<img src="styles/legend/ROADS_4.png" /> ROADS'
            });

lyr_BOUNDARY_0.setVisible(true);lyr_GROUNDS_1.setVisible(true);lyr_MAINGROUND_2.setVisible(true);lyr_PARKINGLOTS_3.setVisible(true);lyr_ROADS_4.setVisible(true);
var layersList = [lyr_BOUNDARY_0,lyr_GROUNDS_1,lyr_MAINGROUND_2,lyr_PARKINGLOTS_3,lyr_ROADS_4];
lyr_BOUNDARY_0.set('fieldAliases', {'id': 'id', 'BOUNDARY': 'BOUNDARY', });
lyr_GROUNDS_1.set('fieldAliases', {'id': 'id', 'GROUNDS': 'GROUNDS', });
lyr_MAINGROUND_2.set('fieldAliases', {'id': 'id', 'MAIN GROUN': 'MAIN GROUN', });
lyr_PARKINGLOTS_3.set('fieldAliases', {'id': 'id', 'PARKING LO': 'PARKING LO', });
lyr_ROADS_4.set('fieldAliases', {'id': 'id', 'ROADS': 'ROADS', });
lyr_BOUNDARY_0.set('fieldImages', {'id': '', 'BOUNDARY': '', });
lyr_GROUNDS_1.set('fieldImages', {'id': '', 'GROUNDS': '', });
lyr_MAINGROUND_2.set('fieldImages', {'id': '', 'MAIN GROUN': '', });
lyr_PARKINGLOTS_3.set('fieldImages', {'id': '', 'PARKING LO': '', });
lyr_ROADS_4.set('fieldImages', {'id': '', 'ROADS': '', });
lyr_BOUNDARY_0.set('fieldLabels', {'id': 'no label', 'BOUNDARY': 'no label', });
lyr_GROUNDS_1.set('fieldLabels', {'id': 'no label', 'GROUNDS': 'no label', });
lyr_MAINGROUND_2.set('fieldLabels', {'id': 'no label', 'MAIN GROUN': 'no label', });
lyr_PARKINGLOTS_3.set('fieldLabels', {'id': 'header label - visible with data', 'PARKING LO': 'no label', });
lyr_ROADS_4.set('fieldLabels', {'id': 'header label - visible with data', 'ROADS': 'header label - visible with data', });
lyr_ROADS_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});