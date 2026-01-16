var wms_layers = [];

var format_HUYE_BOUNDARY_0 = new ol.format.GeoJSON();
var features_HUYE_BOUNDARY_0 = format_HUYE_BOUNDARY_0.readFeatures(json_HUYE_BOUNDARY_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HUYE_BOUNDARY_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HUYE_BOUNDARY_0.addFeatures(features_HUYE_BOUNDARY_0);
var lyr_HUYE_BOUNDARY_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HUYE_BOUNDARY_0, 
                style: style_HUYE_BOUNDARY_0,
                popuplayertitle: 'HUYE_BOUNDARY',
                interactive: true,
                title: '<img src="styles/legend/HUYE_BOUNDARY_0.png" /> HUYE_BOUNDARY'
            });
var format_SECTORS_OF_HUYE_1 = new ol.format.GeoJSON();
var features_SECTORS_OF_HUYE_1 = format_SECTORS_OF_HUYE_1.readFeatures(json_SECTORS_OF_HUYE_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SECTORS_OF_HUYE_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SECTORS_OF_HUYE_1.addFeatures(features_SECTORS_OF_HUYE_1);
var lyr_SECTORS_OF_HUYE_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SECTORS_OF_HUYE_1, 
                style: style_SECTORS_OF_HUYE_1,
                popuplayertitle: 'SECTORS_OF_HUYE',
                interactive: true,
                title: '<img src="styles/legend/SECTORS_OF_HUYE_1.png" /> SECTORS_OF_HUYE'
            });
var format_PROPOSEDSECTOR_ROADS_2 = new ol.format.GeoJSON();
var features_PROPOSEDSECTOR_ROADS_2 = format_PROPOSEDSECTOR_ROADS_2.readFeatures(json_PROPOSEDSECTOR_ROADS_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROPOSEDSECTOR_ROADS_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROPOSEDSECTOR_ROADS_2.addFeatures(features_PROPOSEDSECTOR_ROADS_2);
var lyr_PROPOSEDSECTOR_ROADS_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROPOSEDSECTOR_ROADS_2, 
                style: style_PROPOSEDSECTOR_ROADS_2,
                popuplayertitle: 'PROPOSEDSECTOR_ROADS',
                interactive: true,
                title: '<img src="styles/legend/PROPOSEDSECTOR_ROADS_2.png" /> PROPOSEDSECTOR_ROADS'
            });
var format_PROPOSEDROADS_3 = new ol.format.GeoJSON();
var features_PROPOSEDROADS_3 = format_PROPOSEDROADS_3.readFeatures(json_PROPOSEDROADS_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROPOSEDROADS_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROPOSEDROADS_3.addFeatures(features_PROPOSEDROADS_3);
var lyr_PROPOSEDROADS_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROPOSEDROADS_3, 
                style: style_PROPOSEDROADS_3,
                popuplayertitle: 'PROPOSEDROADS',
                interactive: true,
                title: '<img src="styles/legend/PROPOSEDROADS_3.png" /> PROPOSEDROADS'
            });
var format_PROPOSED_S_SECTOR_ROADS_4 = new ol.format.GeoJSON();
var features_PROPOSED_S_SECTOR_ROADS_4 = format_PROPOSED_S_SECTOR_ROADS_4.readFeatures(json_PROPOSED_S_SECTOR_ROADS_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROPOSED_S_SECTOR_ROADS_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROPOSED_S_SECTOR_ROADS_4.addFeatures(features_PROPOSED_S_SECTOR_ROADS_4);
var lyr_PROPOSED_S_SECTOR_ROADS_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROPOSED_S_SECTOR_ROADS_4, 
                style: style_PROPOSED_S_SECTOR_ROADS_4,
                popuplayertitle: 'PROPOSED_S_SECTOR_ROADS',
                interactive: true,
                title: '<img src="styles/legend/PROPOSED_S_SECTOR_ROADS_4.png" /> PROPOSED_S_SECTOR_ROADS'
            });
var format_PROPOSED_HEALTH_FACILITIES_5 = new ol.format.GeoJSON();
var features_PROPOSED_HEALTH_FACILITIES_5 = format_PROPOSED_HEALTH_FACILITIES_5.readFeatures(json_PROPOSED_HEALTH_FACILITIES_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROPOSED_HEALTH_FACILITIES_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROPOSED_HEALTH_FACILITIES_5.addFeatures(features_PROPOSED_HEALTH_FACILITIES_5);
var lyr_PROPOSED_HEALTH_FACILITIES_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROPOSED_HEALTH_FACILITIES_5, 
                style: style_PROPOSED_HEALTH_FACILITIES_5,
                popuplayertitle: 'PROPOSED_HEALTH_FACILITIES',
                interactive: true,
                title: '<img src="styles/legend/PROPOSED_HEALTH_FACILITIES_5.png" /> PROPOSED_HEALTH_FACILITIES'
            });
var format_PROPOSED_DISTRICT_ROADS_6 = new ol.format.GeoJSON();
var features_PROPOSED_DISTRICT_ROADS_6 = format_PROPOSED_DISTRICT_ROADS_6.readFeatures(json_PROPOSED_DISTRICT_ROADS_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PROPOSED_DISTRICT_ROADS_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PROPOSED_DISTRICT_ROADS_6.addFeatures(features_PROPOSED_DISTRICT_ROADS_6);
var lyr_PROPOSED_DISTRICT_ROADS_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PROPOSED_DISTRICT_ROADS_6, 
                style: style_PROPOSED_DISTRICT_ROADS_6,
                popuplayertitle: 'PROPOSED_DISTRICT_ROADS',
                interactive: true,
                title: '<img src="styles/legend/PROPOSED_DISTRICT_ROADS_6.png" /> PROPOSED_DISTRICT_ROADS'
            });
var format_EXIST_NATINAL_ROADS_7 = new ol.format.GeoJSON();
var features_EXIST_NATINAL_ROADS_7 = format_EXIST_NATINAL_ROADS_7.readFeatures(json_EXIST_NATINAL_ROADS_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EXIST_NATINAL_ROADS_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EXIST_NATINAL_ROADS_7.addFeatures(features_EXIST_NATINAL_ROADS_7);
var lyr_EXIST_NATINAL_ROADS_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EXIST_NATINAL_ROADS_7, 
                style: style_EXIST_NATINAL_ROADS_7,
                popuplayertitle: 'EXIST_NATINAL_ROADS',
                interactive: true,
                title: '<img src="styles/legend/EXIST_NATINAL_ROADS_7.png" /> EXIST_NATINAL_ROADS'
            });
var format_EXIST_HEALTH_CARE_FACILITIES_8 = new ol.format.GeoJSON();
var features_EXIST_HEALTH_CARE_FACILITIES_8 = format_EXIST_HEALTH_CARE_FACILITIES_8.readFeatures(json_EXIST_HEALTH_CARE_FACILITIES_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EXIST_HEALTH_CARE_FACILITIES_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EXIST_HEALTH_CARE_FACILITIES_8.addFeatures(features_EXIST_HEALTH_CARE_FACILITIES_8);
var lyr_EXIST_HEALTH_CARE_FACILITIES_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EXIST_HEALTH_CARE_FACILITIES_8, 
                style: style_EXIST_HEALTH_CARE_FACILITIES_8,
                popuplayertitle: 'EXIST_HEALTH_CARE_FACILITIES',
                interactive: true,
                title: '<img src="styles/legend/EXIST_HEALTH_CARE_FACILITIES_8.png" /> EXIST_HEALTH_CARE_FACILITIES'
            });
var format_EXIST_DISTRICT_ROADS_9 = new ol.format.GeoJSON();
var features_EXIST_DISTRICT_ROADS_9 = format_EXIST_DISTRICT_ROADS_9.readFeatures(json_EXIST_DISTRICT_ROADS_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EXIST_DISTRICT_ROADS_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EXIST_DISTRICT_ROADS_9.addFeatures(features_EXIST_DISTRICT_ROADS_9);
var lyr_EXIST_DISTRICT_ROADS_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EXIST_DISTRICT_ROADS_9, 
                style: style_EXIST_DISTRICT_ROADS_9,
                popuplayertitle: 'EXIST_DISTRICT_ROADS',
                interactive: true,
                title: '<img src="styles/legend/EXIST_DISTRICT_ROADS_9.png" /> EXIST_DISTRICT_ROADS'
            });

lyr_HUYE_BOUNDARY_0.setVisible(true);lyr_SECTORS_OF_HUYE_1.setVisible(true);lyr_PROPOSEDSECTOR_ROADS_2.setVisible(true);lyr_PROPOSEDROADS_3.setVisible(true);lyr_PROPOSED_S_SECTOR_ROADS_4.setVisible(true);lyr_PROPOSED_HEALTH_FACILITIES_5.setVisible(true);lyr_PROPOSED_DISTRICT_ROADS_6.setVisible(true);lyr_EXIST_NATINAL_ROADS_7.setVisible(true);lyr_EXIST_HEALTH_CARE_FACILITIES_8.setVisible(true);lyr_EXIST_DISTRICT_ROADS_9.setVisible(true);
var layersList = [lyr_HUYE_BOUNDARY_0,lyr_SECTORS_OF_HUYE_1,lyr_PROPOSEDSECTOR_ROADS_2,lyr_PROPOSEDROADS_3,lyr_PROPOSED_S_SECTOR_ROADS_4,lyr_PROPOSED_HEALTH_FACILITIES_5,lyr_PROPOSED_DISTRICT_ROADS_6,lyr_EXIST_NATINAL_ROADS_7,lyr_EXIST_HEALTH_CARE_FACILITIES_8,lyr_EXIST_DISTRICT_ROADS_9];
lyr_HUYE_BOUNDARY_0.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'NOMDISTR': 'NOMDISTR', 'PROV': 'PROV', 'AREA_KM_': 'AREA_KM_', 'DISTR_ID': 'DISTR_ID', 'DISTR_NAME': 'DISTR_NAME', 'PERIMETER': 'PERIMETER', 'POP_02': 'POP_02', 'Area_sqkm': 'Area_sqkm', 'Pop_Densit': 'Pop_Densit', 'Pop_Dens_1': 'Pop_Dens_1', 'DisArea_m2': 'DisArea_m2', 'Shape_Leng': 'Shape_Leng', 'Shape_Area': 'Shape_Area', });
lyr_SECTORS_OF_HUYE_1.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'COD_SECT05': 'COD_SECT05', 'NOMSECT': 'NOMSECT', 'AREA_KMý': 'AREA_KMý', 'REGION': 'REGION', 'DISTR': 'DISTR', 'SECT_NAME': 'SECT_NAME', 'Shape_Leng': 'Shape_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Area': 'Shape_Area', });
lyr_PROPOSEDSECTOR_ROADS_2.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Leng': 'SHAPE_Leng', 'Length_km_': 'Length_km_', });
lyr_PROPOSEDROADS_3.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Leng': 'SHAPE_Leng', 'Length_km_': 'Length_km_', });
lyr_PROPOSED_S_SECTOR_ROADS_4.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Leng': 'SHAPE_Leng', 'Length_km_': 'Length_km_', });
lyr_PROPOSED_HEALTH_FACILITIES_5.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'X': 'X', 'Y': 'Y', });
lyr_PROPOSED_DISTRICT_ROADS_6.set('fieldAliases', {'OBJECTID': 'OBJECTID', 'SHAPE_Leng': 'SHAPE_Leng', });
lyr_EXIST_NATINAL_ROADS_7.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'objectid_2': 'objectid_2', 'road_no': 'road_no', 'settlement': 'settlement', 'new_id': 'new_id', 'class': 'class', 'status': 'status', 'district': 'district', 'commentsdi': 'commentsdi', 'type': 'type', 'source': 'source', 'capture': 'capture', 'globalid': 'globalid', 'created_us': 'created_us', 'created_da': 'created_da', 'last_edite': 'last_edite', 'last_edi_1': 'last_edi_1', 'shape_Leng': 'shape_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Le_2': 'Shape_Le_2', });
lyr_EXIST_HEALTH_CARE_FACILITIES_8.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID_2': 'OBJECTID_2', 'objectid': 'objectid', 'layer': 'layer', 'district': 'district', 'name': 'name', 'type': 'type', 'sector': 'sector', 'cell': 'cell', 'village': 'village', 'lat': 'lat', 'long': 'long', 'comments': 'comments', 'source': 'source', 'capture': 'capture', 'globalid': 'globalid', 'created_us': 'created_us', 'created_da': 'created_da', 'last_edite': 'last_edite', 'last_edi_1': 'last_edi_1', });
lyr_EXIST_DISTRICT_ROADS_9.set('fieldAliases', {'OBJECTID_1': 'OBJECTID_1', 'OBJECTID': 'OBJECTID', 'objectid_2': 'objectid_2', 'road_no': 'road_no', 'settlement': 'settlement', 'new_id': 'new_id', 'class': 'class', 'status': 'status', 'district': 'district', 'commentsdi': 'commentsdi', 'type': 'type', 'source': 'source', 'capture': 'capture', 'globalid': 'globalid', 'created_us': 'created_us', 'created_da': 'created_da', 'last_edite': 'last_edite', 'last_edi_1': 'last_edi_1', 'shape_Leng': 'shape_Leng', 'Shape_Le_1': 'Shape_Le_1', 'Shape_Le_2': 'Shape_Le_2', });
lyr_HUYE_BOUNDARY_0.set('fieldImages', {'OBJECTID': '', 'NOMDISTR': '', 'PROV': '', 'AREA_KM_': '', 'DISTR_ID': '', 'DISTR_NAME': '', 'PERIMETER': '', 'POP_02': '', 'Area_sqkm': '', 'Pop_Densit': '', 'Pop_Dens_1': '', 'DisArea_m2': '', 'Shape_Leng': '', 'Shape_Area': '', });
lyr_SECTORS_OF_HUYE_1.set('fieldImages', {'OBJECTID_1': '', 'OBJECTID': '', 'COD_SECT05': '', 'NOMSECT': '', 'AREA_KMý': '', 'REGION': '', 'DISTR': '', 'SECT_NAME': '', 'Shape_Leng': '', 'Shape_Le_1': '', 'Shape_Area': '', });
lyr_PROPOSEDSECTOR_ROADS_2.set('fieldImages', {'OBJECTID': '', 'SHAPE_Leng': '', 'Length_km_': '', });
lyr_PROPOSEDROADS_3.set('fieldImages', {'OBJECTID': '', 'SHAPE_Leng': '', 'Length_km_': '', });
lyr_PROPOSED_S_SECTOR_ROADS_4.set('fieldImages', {'OBJECTID': '', 'SHAPE_Leng': '', 'Length_km_': '', });
lyr_PROPOSED_HEALTH_FACILITIES_5.set('fieldImages', {'OBJECTID': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_PROPOSED_DISTRICT_ROADS_6.set('fieldImages', {'OBJECTID': '', 'SHAPE_Leng': '', });
lyr_EXIST_NATINAL_ROADS_7.set('fieldImages', {'OBJECTID_1': '', 'OBJECTID': '', 'objectid_2': '', 'road_no': '', 'settlement': '', 'new_id': '', 'class': '', 'status': '', 'district': '', 'commentsdi': '', 'type': '', 'source': '', 'capture': '', 'globalid': '', 'created_us': '', 'created_da': '', 'last_edite': '', 'last_edi_1': '', 'shape_Leng': '', 'Shape_Le_1': '', 'Shape_Le_2': '', });
lyr_EXIST_HEALTH_CARE_FACILITIES_8.set('fieldImages', {'OBJECTID_1': '', 'OBJECTID_2': '', 'objectid': '', 'layer': '', 'district': '', 'name': '', 'type': '', 'sector': '', 'cell': '', 'village': '', 'lat': '', 'long': '', 'comments': '', 'source': '', 'capture': '', 'globalid': '', 'created_us': '', 'created_da': '', 'last_edite': '', 'last_edi_1': '', });
lyr_EXIST_DISTRICT_ROADS_9.set('fieldImages', {'OBJECTID_1': '', 'OBJECTID': '', 'objectid_2': '', 'road_no': '', 'settlement': '', 'new_id': '', 'class': '', 'status': '', 'district': '', 'commentsdi': '', 'type': '', 'source': '', 'capture': '', 'globalid': '', 'created_us': '', 'created_da': '', 'last_edite': '', 'last_edi_1': '', 'shape_Leng': '', 'Shape_Le_1': '', 'Shape_Le_2': '', });
lyr_HUYE_BOUNDARY_0.set('fieldLabels', {'OBJECTID': 'no label', 'NOMDISTR': 'no label', 'PROV': 'no label', 'AREA_KM_': 'no label', 'DISTR_ID': 'no label', 'DISTR_NAME': 'inline label - always visible', 'PERIMETER': 'no label', 'POP_02': 'no label', 'Area_sqkm': 'no label', 'Pop_Densit': 'no label', 'Pop_Dens_1': 'no label', 'DisArea_m2': 'no label', 'Shape_Leng': 'no label', 'Shape_Area': 'no label', });
lyr_SECTORS_OF_HUYE_1.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'COD_SECT05': 'no label', 'NOMSECT': 'no label', 'AREA_KMý': 'no label', 'REGION': 'no label', 'DISTR': 'no label', 'SECT_NAME': 'inline label - always visible', 'Shape_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Area': 'no label', });
lyr_PROPOSEDSECTOR_ROADS_2.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'SHAPE_Leng': 'no label', 'Length_km_': 'no label', });
lyr_PROPOSEDROADS_3.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'SHAPE_Leng': 'no label', 'Length_km_': 'no label', });
lyr_PROPOSED_S_SECTOR_ROADS_4.set('fieldLabels', {'OBJECTID': 'no label', 'SHAPE_Leng': 'no label', 'Length_km_': 'no label', });
lyr_PROPOSED_HEALTH_FACILITIES_5.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'X': 'no label', 'Y': 'no label', });
lyr_PROPOSED_DISTRICT_ROADS_6.set('fieldLabels', {'OBJECTID': 'inline label - always visible', 'SHAPE_Leng': 'no label', });
lyr_EXIST_NATINAL_ROADS_7.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID': 'no label', 'objectid_2': 'no label', 'road_no': 'inline label - always visible', 'settlement': 'no label', 'new_id': 'no label', 'class': 'no label', 'status': 'no label', 'district': 'no label', 'commentsdi': 'no label', 'type': 'no label', 'source': 'no label', 'capture': 'no label', 'globalid': 'no label', 'created_us': 'no label', 'created_da': 'no label', 'last_edite': 'no label', 'last_edi_1': 'no label', 'shape_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Le_2': 'no label', });
lyr_EXIST_HEALTH_CARE_FACILITIES_8.set('fieldLabels', {'OBJECTID_1': 'no label', 'OBJECTID_2': 'no label', 'objectid': 'no label', 'layer': 'no label', 'district': 'no label', 'name': 'inline label - always visible', 'type': 'no label', 'sector': 'no label', 'cell': 'no label', 'village': 'no label', 'lat': 'no label', 'long': 'no label', 'comments': 'no label', 'source': 'no label', 'capture': 'no label', 'globalid': 'no label', 'created_us': 'no label', 'created_da': 'no label', 'last_edite': 'no label', 'last_edi_1': 'no label', });
lyr_EXIST_DISTRICT_ROADS_9.set('fieldLabels', {'OBJECTID_1': 'inline label - always visible', 'OBJECTID': 'no label', 'objectid_2': 'no label', 'road_no': 'no label', 'settlement': 'no label', 'new_id': 'no label', 'class': 'no label', 'status': 'no label', 'district': 'no label', 'commentsdi': 'no label', 'type': 'no label', 'source': 'no label', 'capture': 'no label', 'globalid': 'no label', 'created_us': 'no label', 'created_da': 'no label', 'last_edite': 'no label', 'last_edi_1': 'no label', 'shape_Leng': 'no label', 'Shape_Le_1': 'no label', 'Shape_Le_2': 'no label', });
lyr_EXIST_DISTRICT_ROADS_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});