var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleRoad_1 = new ol.layer.Tile({
            'title': 'Google Road',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });
var format_DensidadMunicipal_2 = new ol.format.GeoJSON();
var features_DensidadMunicipal_2 = format_DensidadMunicipal_2.readFeatures(json_DensidadMunicipal_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DensidadMunicipal_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DensidadMunicipal_2.addFeatures(features_DensidadMunicipal_2);
var lyr_DensidadMunicipal_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DensidadMunicipal_2, 
                style: style_DensidadMunicipal_2,
                popuplayertitle: 'Densidad Municipal',
                interactive: true,
    title: 'Densidad Municipal<br />\
    <img src="styles/legend/DensidadMunicipal_2_0.png" /> 84 - 109<br />\
    <img src="styles/legend/DensidadMunicipal_2_1.png" /> 109 - 198<br />\
    <img src="styles/legend/DensidadMunicipal_2_2.png" /> 198 - 293<br />\
    <img src="styles/legend/DensidadMunicipal_2_3.png" /> 293 - 543<br />\
    <img src="styles/legend/DensidadMunicipal_2_4.png" /> 543 - 4821<br />' });
var format_ZonasdeAltaDensidad_3 = new ol.format.GeoJSON();
var features_ZonasdeAltaDensidad_3 = format_ZonasdeAltaDensidad_3.readFeatures(json_ZonasdeAltaDensidad_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonasdeAltaDensidad_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonasdeAltaDensidad_3.addFeatures(features_ZonasdeAltaDensidad_3);
var lyr_ZonasdeAltaDensidad_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonasdeAltaDensidad_3, 
                style: style_ZonasdeAltaDensidad_3,
                popuplayertitle: 'Zonas de Alta Densidad',
                interactive: true,
                title: '<img src="styles/legend/ZonasdeAltaDensidad_3.png" /> Zonas de Alta Densidad'
            });
var format_CentroidesAltaDensidad_4 = new ol.format.GeoJSON();
var features_CentroidesAltaDensidad_4 = format_CentroidesAltaDensidad_4.readFeatures(json_CentroidesAltaDensidad_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CentroidesAltaDensidad_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CentroidesAltaDensidad_4.addFeatures(features_CentroidesAltaDensidad_4);
var lyr_CentroidesAltaDensidad_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CentroidesAltaDensidad_4, 
                style: style_CentroidesAltaDensidad_4,
                popuplayertitle: 'Centroides: Alta Densidad',
                interactive: true,
                title: '<img src="styles/legend/CentroidesAltaDensidad_4.png" /> Centroides: Alta Densidad'
            });
var format_Grupo65aosoms_5 = new ol.format.GeoJSON();
var features_Grupo65aosoms_5 = format_Grupo65aosoms_5.readFeatures(json_Grupo65aosoms_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Grupo65aosoms_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Grupo65aosoms_5.addFeatures(features_Grupo65aosoms_5);
var lyr_Grupo65aosoms_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Grupo65aosoms_5, 
                style: style_Grupo65aosoms_5,
                popuplayertitle: 'Grupo 65 años o más',
                interactive: true,
    title: 'Grupo 65 años o más<br />\
    <img src="styles/legend/Grupo65aosoms_5_0.png" /> 8.5 - 9<br />\
    <img src="styles/legend/Grupo65aosoms_5_1.png" /> 9 - 9.9<br />\
    <img src="styles/legend/Grupo65aosoms_5_2.png" /> 9.9 - 10.8<br />\
    <img src="styles/legend/Grupo65aosoms_5_3.png" /> 10.8 - 12.1<br />\
    <img src="styles/legend/Grupo65aosoms_5_4.png" /> 12.1 - 13.9<br />' });
var format_Edadentre15y64_6 = new ol.format.GeoJSON();
var features_Edadentre15y64_6 = format_Edadentre15y64_6.readFeatures(json_Edadentre15y64_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Edadentre15y64_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Edadentre15y64_6.addFeatures(features_Edadentre15y64_6);
var lyr_Edadentre15y64_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Edadentre15y64_6, 
                style: style_Edadentre15y64_6,
                popuplayertitle: 'Edad entre 15 y 64',
                interactive: true,
    title: 'Edad entre 15 y 64<br />\
    <img src="styles/legend/Edadentre15y64_6_0.png" /> 61.7 - 62.6<br />\
    <img src="styles/legend/Edadentre15y64_6_1.png" /> 62.6 - 64.8<br />\
    <img src="styles/legend/Edadentre15y64_6_2.png" /> 64.8 - 66.4<br />\
    <img src="styles/legend/Edadentre15y64_6_3.png" /> 66.4 - 68.6<br />\
    <img src="styles/legend/Edadentre15y64_6_4.png" /> 68.6 - 70.6<br />' });
var format_Edadentre0y14_7 = new ol.format.GeoJSON();
var features_Edadentre0y14_7 = format_Edadentre0y14_7.readFeatures(json_Edadentre0y14_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Edadentre0y14_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Edadentre0y14_7.addFeatures(features_Edadentre0y14_7);
var lyr_Edadentre0y14_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Edadentre0y14_7, 
                style: style_Edadentre0y14_7,
                popuplayertitle: 'Edad entre 0 y 14',
                interactive: true,
    title: 'Edad entre 0 y 14<br />\
    <img src="styles/legend/Edadentre0y14_7_0.png" /> 15.6 - 16.5<br />\
    <img src="styles/legend/Edadentre0y14_7_1.png" /> 16.5 - 20.7<br />\
    <img src="styles/legend/Edadentre0y14_7_2.png" /> 20.7 - 23.3<br />\
    <img src="styles/legend/Edadentre0y14_7_3.png" /> 23.3 - 25<br />\
    <img src="styles/legend/Edadentre0y14_7_4.png" /> 25 - 27.9<br />' });
var format_IndicedeEnvejecimiento_8 = new ol.format.GeoJSON();
var features_IndicedeEnvejecimiento_8 = format_IndicedeEnvejecimiento_8.readFeatures(json_IndicedeEnvejecimiento_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IndicedeEnvejecimiento_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IndicedeEnvejecimiento_8.addFeatures(features_IndicedeEnvejecimiento_8);
var lyr_IndicedeEnvejecimiento_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IndicedeEnvejecimiento_8, 
                style: style_IndicedeEnvejecimiento_8,
                popuplayertitle: 'Indice de Envejecimiento',
                interactive: true,
    title: 'Indice de Envejecimiento<br />\
    <img src="styles/legend/IndicedeEnvejecimiento_8_0.png" /> 24 - 42<br />\
    <img src="styles/legend/IndicedeEnvejecimiento_8_1.png" /> 42 - 56<br />\
    <img src="styles/legend/IndicedeEnvejecimiento_8_2.png" /> 56 - 74<br />\
    <img src="styles/legend/IndicedeEnvejecimiento_8_3.png" /> 74 - 102<br />\
    <img src="styles/legend/IndicedeEnvejecimiento_8_4.png" /> 102 - 138<br />' });
var format_IndicedeMasculinidad_9 = new ol.format.GeoJSON();
var features_IndicedeMasculinidad_9 = format_IndicedeMasculinidad_9.readFeatures(json_IndicedeMasculinidad_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IndicedeMasculinidad_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IndicedeMasculinidad_9.addFeatures(features_IndicedeMasculinidad_9);
var lyr_IndicedeMasculinidad_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IndicedeMasculinidad_9, 
                style: style_IndicedeMasculinidad_9,
                popuplayertitle: 'Indice de Masculinidad',
                interactive: true,
    title: 'Indice de Masculinidad<br />\
    <img src="styles/legend/IndicedeMasculinidad_9_0.png" /> 84.09 - 84.78<br />\
    <img src="styles/legend/IndicedeMasculinidad_9_1.png" /> 84.78 - 86.91<br />\
    <img src="styles/legend/IndicedeMasculinidad_9_2.png" /> 86.91 - 88.79<br />\
    <img src="styles/legend/IndicedeMasculinidad_9_3.png" /> 88.79 - 90.37<br />\
    <img src="styles/legend/IndicedeMasculinidad_9_4.png" /> 90.37 - 92.07<br />' });
var group_GruposdeEdades = new ol.layer.Group({
                                layers: [lyr_Grupo65aosoms_5,lyr_Edadentre15y64_6,lyr_Edadentre0y14_7,],
                                fold: 'close',
                                title: 'Grupos de Edades'});
var group_DensidadMunicipal = new ol.layer.Group({
                                layers: [lyr_DensidadMunicipal_2,lyr_ZonasdeAltaDensidad_3,lyr_CentroidesAltaDensidad_4,],
                                fold: 'close',
                                title: 'Densidad Municipal'});

lyr_GoogleHybrid_0.setVisible(true);lyr_GoogleRoad_1.setVisible(true);lyr_DensidadMunicipal_2.setVisible(true);lyr_ZonasdeAltaDensidad_3.setVisible(true);lyr_CentroidesAltaDensidad_4.setVisible(true);lyr_Grupo65aosoms_5.setVisible(true);lyr_Edadentre15y64_6.setVisible(true);lyr_Edadentre0y14_7.setVisible(true);lyr_IndicedeEnvejecimiento_8.setVisible(true);lyr_IndicedeMasculinidad_9.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,lyr_GoogleRoad_1,group_DensidadMunicipal,group_GruposdeEdades,lyr_IndicedeEnvejecimiento_8,lyr_IndicedeMasculinidad_9];
lyr_DensidadMunicipal_2.set('fieldAliases', {'cmuni': 'cmuni', 'total': 'Total de Habitantes', 'hombre': 'hombre', 'mujer': 'mujer', 'densidad': 'Densidad', });
lyr_ZonasdeAltaDensidad_3.set('fieldAliases', {'fid': 'fid', 'cmuni': 'cmuni', 'total': 'Total de Habitantes', 'hombre': 'hombre', 'mujer': 'mujer', 'densidad': 'Densidad', });
lyr_CentroidesAltaDensidad_4.set('fieldAliases', {'fid': 'fid', 'cmuni': 'cmuni', 'total': 'Total de Habitantes', 'hombre': 'hombre', 'mujer': 'mujer', 'densidad': 'Densidad', 'muni_DISTRITO': 'Distrito', });
lyr_Grupo65aosoms_5.set('fieldAliases', {'cmuni': 'cmuni', 'edad_0_14': 'edad_0_14', 'edad_15_64': 'edad_15_64', 'edad_65_mas': 'Mas de 65 años', 'pob_total': 'Población Total', 'pct_0_14': 'pct_0_14', 'pct_15_64': 'pct_15_64', 'pct_65_mas': 'Porcentaje', });
lyr_Edadentre15y64_6.set('fieldAliases', {'cmuni': 'cmuni', 'edad_0_14': 'edad_0_14', 'edad_15_64': 'Edad entre 15 y 64 años', 'edad_65_mas': 'edad_65_mas', 'pob_total': 'Poblacion Total', 'pct_0_14': 'pct_0_14', 'pct_15_64': 'Porcentaje de poblacion', 'pct_65_mas': 'pct_65_mas', });
lyr_Edadentre0y14_7.set('fieldAliases', {'cmuni': 'cmuni', 'edad_0_14': 'Edad entre 0 y 14 años', 'edad_15_64': 'edad_15_64', 'edad_65_mas': 'edad_65_mas', 'pob_total': 'Poblacion Total', 'pct_0_14': 'Porcentaje de poblacion', 'pct_15_64': 'pct_15_64', 'pct_65_mas': 'pct_65_mas', });
lyr_IndicedeEnvejecimiento_8.set('fieldAliases', {'cdist': 'cdist', 'jovenes': 'Personas Jovenes', 'mayores': 'Personas Mayores', 'indice': 'Indice', 'DISTRITO': 'DISTRITO', 'MUNICIPIO': 'MUNICIPIO', });
lyr_IndicedeMasculinidad_9.set('fieldAliases', {'cmuni': 'cmuni', 'hombre': 'Hombres', 'mujer': 'Mujeres', 'indice': 'Indice', 'MUNICIPIO': 'MUNICIPIO', 'DEPTO': 'DEPTO', });
lyr_DensidadMunicipal_2.set('fieldImages', {'cmuni': 'TextEdit', 'total': 'Range', 'hombre': 'Range', 'mujer': 'Range', 'densidad': 'TextEdit', });
lyr_ZonasdeAltaDensidad_3.set('fieldImages', {'fid': 'TextEdit', 'cmuni': 'TextEdit', 'total': 'Range', 'hombre': 'Range', 'mujer': 'Range', 'densidad': 'TextEdit', });
lyr_CentroidesAltaDensidad_4.set('fieldImages', {'fid': 'TextEdit', 'cmuni': 'TextEdit', 'total': 'TextEdit', 'hombre': 'TextEdit', 'mujer': 'TextEdit', 'densidad': 'TextEdit', 'muni_DISTRITO': 'TextEdit', });
lyr_Grupo65aosoms_5.set('fieldImages', {'cmuni': 'TextEdit', 'edad_0_14': 'Range', 'edad_15_64': 'Range', 'edad_65_mas': 'Range', 'pob_total': 'TextEdit', 'pct_0_14': 'TextEdit', 'pct_15_64': 'TextEdit', 'pct_65_mas': 'TextEdit', });
lyr_Edadentre15y64_6.set('fieldImages', {'cmuni': 'TextEdit', 'edad_0_14': 'Range', 'edad_15_64': 'Range', 'edad_65_mas': 'Range', 'pob_total': 'TextEdit', 'pct_0_14': 'TextEdit', 'pct_15_64': 'TextEdit', 'pct_65_mas': 'TextEdit', });
lyr_Edadentre0y14_7.set('fieldImages', {'cmuni': 'TextEdit', 'edad_0_14': 'Range', 'edad_15_64': 'Range', 'edad_65_mas': 'Range', 'pob_total': 'TextEdit', 'pct_0_14': 'TextEdit', 'pct_15_64': 'TextEdit', 'pct_65_mas': 'TextEdit', });
lyr_IndicedeEnvejecimiento_8.set('fieldImages', {'cdist': 'TextEdit', 'jovenes': 'Range', 'mayores': 'Range', 'indice': 'TextEdit', 'DISTRITO': 'TextEdit', 'MUNICIPIO': 'TextEdit', });
lyr_IndicedeMasculinidad_9.set('fieldImages', {'cmuni': 'TextEdit', 'hombre': 'Range', 'mujer': 'Range', 'indice': 'TextEdit', 'MUNICIPIO': 'TextEdit', 'DEPTO': 'TextEdit', });
lyr_DensidadMunicipal_2.set('fieldLabels', {'cmuni': 'inline label - visible with data', 'total': 'inline label - visible with data', 'hombre': 'hidden field', 'mujer': 'hidden field', 'densidad': 'inline label - visible with data', });
lyr_ZonasdeAltaDensidad_3.set('fieldLabels', {'fid': 'hidden field', 'cmuni': 'inline label - visible with data', 'total': 'inline label - visible with data', 'hombre': 'hidden field', 'mujer': 'hidden field', 'densidad': 'inline label - visible with data', });
lyr_CentroidesAltaDensidad_4.set('fieldLabels', {'fid': 'hidden field', 'cmuni': 'inline label - always visible', 'total': 'inline label - visible with data', 'hombre': 'hidden field', 'mujer': 'hidden field', 'densidad': 'inline label - visible with data', 'muni_DISTRITO': 'inline label - visible with data', });
lyr_Grupo65aosoms_5.set('fieldLabels', {'cmuni': 'inline label - visible with data', 'edad_0_14': 'hidden field', 'edad_15_64': 'hidden field', 'edad_65_mas': 'inline label - visible with data', 'pob_total': 'inline label - visible with data', 'pct_0_14': 'hidden field', 'pct_15_64': 'hidden field', 'pct_65_mas': 'inline label - visible with data', });
lyr_Edadentre15y64_6.set('fieldLabels', {'cmuni': 'inline label - visible with data', 'edad_0_14': 'hidden field', 'edad_15_64': 'inline label - visible with data', 'edad_65_mas': 'hidden field', 'pob_total': 'inline label - visible with data', 'pct_0_14': 'hidden field', 'pct_15_64': 'inline label - visible with data', 'pct_65_mas': 'hidden field', });
lyr_Edadentre0y14_7.set('fieldLabels', {'cmuni': 'inline label - visible with data', 'edad_0_14': 'inline label - visible with data', 'edad_15_64': 'hidden field', 'edad_65_mas': 'hidden field', 'pob_total': 'inline label - visible with data', 'pct_0_14': 'inline label - visible with data', 'pct_15_64': 'hidden field', 'pct_65_mas': 'hidden field', });
lyr_IndicedeEnvejecimiento_8.set('fieldLabels', {'cdist': 'header label - visible with data', 'jovenes': 'inline label - visible with data', 'mayores': 'inline label - visible with data', 'indice': 'inline label - visible with data', 'DISTRITO': 'inline label - visible with data', 'MUNICIPIO': 'hidden field', });
lyr_IndicedeMasculinidad_9.set('fieldLabels', {'cmuni': 'inline label - visible with data', 'hombre': 'inline label - visible with data', 'mujer': 'inline label - visible with data', 'indice': 'inline label - visible with data', 'MUNICIPIO': 'inline label - visible with data', 'DEPTO': 'inline label - visible with data', });
lyr_IndicedeMasculinidad_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});