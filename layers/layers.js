var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_GeorgiaDVEmergencyShelters_1 = new ol.format.GeoJSON();
var features_GeorgiaDVEmergencyShelters_1 = format_GeorgiaDVEmergencyShelters_1.readFeatures(json_GeorgiaDVEmergencyShelters_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GeorgiaDVEmergencyShelters_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GeorgiaDVEmergencyShelters_1.addFeatures(features_GeorgiaDVEmergencyShelters_1);
var lyr_GeorgiaDVEmergencyShelters_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GeorgiaDVEmergencyShelters_1, 
                style: style_GeorgiaDVEmergencyShelters_1,
                popuplayertitle: 'Georgia DV Emergency Shelters',
                interactive: true,
                title: '<img src="styles/legend/GeorgiaDVEmergencyShelters_1.png" /> Georgia DV Emergency Shelters'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_GeorgiaDVEmergencyShelters_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_GeorgiaDVEmergencyShelters_1];
lyr_GeorgiaDVEmergencyShelters_1.set('fieldAliases', {'fid': 'fid', 'OBJECTID_1': 'OBJECTID_1', 'STATEFP10': 'STATEFP10', 'COUNTYFP10': 'COUNTYFP10', 'GEOID10': 'GEOID10', 'COUNTY': 'COUNTY', 'NAMELSAD10': 'NAMELSAD10', 'totpop10': 'totpop10', 'WFD': 'WFD', 'RDC_AAA': 'RDC_AAA', 'MNGWPD': 'MNGWPD', 'MPO': 'MPO', 'MSA': 'MSA', 'F1HR_NA': 'F1HR_NA', 'F8HR_NA': 'F8HR_NA', 'Reg_Comm': 'Reg_Comm', 'Acres': 'Acres', 'Sq_Miles': 'Sq_Miles', 'Label': 'Label', 'GlobalID': 'GlobalID', 'LINC_Regio': 'LINC_Regio', 'ShapeSTAre': 'ShapeSTAre', 'ShapeSTLen': 'ShapeSTLen', 'Number of Shelters Within the County': 'Number of Shelters Within the County', 'List of Shelters within the county': 'List of Shelters within the county', 'Number of eligible non home county shelters': 'Number of eligible non home county shelters', 'Total Number of Shelters serving members of the county': 'Total Number of Shelters serving members of the county', 'num_within_county': 'num_within_county', 'List of Organizations Serving the County ': 'List of Organizations Serving the County ', 'Help_options_County': 'Help_options_County', 'Help_options_Num_Organizations_Serving': 'Help_options_Num_Organizations_Serving', 'Help_options_service_area_list': 'Help_options_service_area_list', 'Help_options_Organizations_In_County': 'Help_options_Organizations_In_County', 'Help_options_Num_Organizations_In_County': 'Help_options_Num_Organizations_In_County', 'Help_options_num_out_of_county_orgs_serving': 'Help_options_num_out_of_county_orgs_serving', });
lyr_GeorgiaDVEmergencyShelters_1.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID_1': 'Range', 'STATEFP10': 'TextEdit', 'COUNTYFP10': 'TextEdit', 'GEOID10': 'TextEdit', 'COUNTY': 'TextEdit', 'NAMELSAD10': 'TextEdit', 'totpop10': 'Range', 'WFD': 'TextEdit', 'RDC_AAA': 'TextEdit', 'MNGWPD': 'TextEdit', 'MPO': 'TextEdit', 'MSA': 'TextEdit', 'F1HR_NA': 'TextEdit', 'F8HR_NA': 'TextEdit', 'Reg_Comm': 'TextEdit', 'Acres': 'TextEdit', 'Sq_Miles': 'TextEdit', 'Label': 'TextEdit', 'GlobalID': 'TextEdit', 'LINC_Regio': 'Range', 'ShapeSTAre': 'TextEdit', 'ShapeSTLen': 'TextEdit', 'Number of Shelters Within the County': 'Range', 'List of Shelters within the county': 'TextEdit', 'Number of eligible non home county shelters': 'Range', 'Total Number of Shelters serving members of the county': 'Range', 'num_within_county': 'Range', 'List of Organizations Serving the County ': 'TextEdit', 'Help_options_County': 'TextEdit', 'Help_options_Num_Organizations_Serving': 'Range', 'Help_options_service_area_list': 'TextEdit', 'Help_options_Organizations_In_County': 'TextEdit', 'Help_options_Num_Organizations_In_County': 'Range', 'Help_options_num_out_of_county_orgs_serving': 'Range', });
lyr_GeorgiaDVEmergencyShelters_1.set('fieldLabels', {'fid': 'hidden field', 'OBJECTID_1': 'hidden field', 'STATEFP10': 'hidden field', 'COUNTYFP10': 'hidden field', 'GEOID10': 'hidden field', 'COUNTY': 'header label - visible with data', 'NAMELSAD10': 'hidden field', 'totpop10': 'hidden field', 'WFD': 'hidden field', 'RDC_AAA': 'hidden field', 'MNGWPD': 'hidden field', 'MPO': 'hidden field', 'MSA': 'hidden field', 'F1HR_NA': 'hidden field', 'F8HR_NA': 'hidden field', 'Reg_Comm': 'hidden field', 'Acres': 'hidden field', 'Sq_Miles': 'hidden field', 'Label': 'hidden field', 'GlobalID': 'hidden field', 'LINC_Regio': 'hidden field', 'ShapeSTAre': 'hidden field', 'ShapeSTLen': 'hidden field', 'Number of Shelters Within the County': 'header label - visible with data', 'List of Shelters within the county': 'no label', 'Number of eligible non home county shelters': 'header label - visible with data', 'Total Number of Shelters serving members of the county': 'header label - visible with data', 'num_within_county': 'hidden field', 'List of Organizations Serving the County ': 'hidden field', 'Help_options_County': 'hidden field', 'Help_options_Num_Organizations_Serving': 'hidden field', 'Help_options_service_area_list': 'no label', 'Help_options_Organizations_In_County': 'hidden field', 'Help_options_Num_Organizations_In_County': 'hidden field', 'Help_options_num_out_of_county_orgs_serving': 'hidden field', });
lyr_GeorgiaDVEmergencyShelters_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});