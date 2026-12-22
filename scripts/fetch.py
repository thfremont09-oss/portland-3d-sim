import json,sys,time,urllib.parse,urllib.request,os
C='https://gis.portlandmaine.gov/maps/rest/services'
M='https://arcgisserver.maine.gov/arcgis/rest/services/mdot/MaineDOT_Dynamic/MapServer'
BB='-70.2960,43.6370,-70.2350,43.6800'
def get(u,p):
    for i in range(4):
        try:
            r=urllib.request.Request(u+'?'+urllib.parse.urlencode(p),headers={'User-Agent':'portland-twin/0.1'})
            return json.load(urllib.request.urlopen(r,timeout=120))
        except Exception as e:
            err=e; time.sleep(2*(i+1))
    raise err
def layer(name,url,fields,where='1=1',bbox=True,page=1000):
    out=f'raw/{name}.geojson'
    feats=[];off=0
    while True:
        p=dict(where=where,outFields=fields,outSR=4326,f='geojson',resultOffset=off,resultRecordCount=page,geometryPrecision=7)
        if bbox: p.update(geometry=BB,geometryType='esriGeometryEnvelope',inSR=4326,spatialRel='esriSpatialRelIntersects')
        d=get(url+'/query',p)
        if 'error' in d: print(name,'ERR',d['error']); return
        fs=d.get('features',[]); feats+=fs
        more=d.get('exceededTransferLimit') or d.get('properties',{}).get('exceededTransferLimit')
        off+=len(fs)
        if not fs or (not more and len(fs)<page): break
    json.dump({'type':'FeatureCollection','features':feats},open(out,'w'))
    print(name,len(feats),os.path.getsize(out)//1024,'KB',flush=True)
L=[
('peninsula',C+'/Boundaries/Peninsula_Outline/MapServer/24','*'),
('roads',C+'/Transportation/MDOT_Public_Roads/MapServer/109','*'),
('oneway',M+'/35','*'),
('aadt',M+'/806','*'),
('signals',C+'/PublicWorks/Traffic_Signals/MapServer/4','INTERSECTID,LOCATION'),
('ocean',C+'/oceans/Ocean/MapServer/37','OBJECTID'),
('water',C+'/inlandWaters/Water_Polygons/MapServer/34','ACAD_LAYER,FILL_TYPE'),
('rail',C+'/Transportation/Railroad/MapServer/32','NAME,Status,Type'),
('histdist',C+'/HistoricResources/Local_Historic_Districts/MapServer/2','district,name'),
('landmarks',C+'/HistoricResources/Local_Landmarks/MapServer/0','l8parcels_ias_parcel_id,landmarks_landmark_name,landmarks_designation_date'),
('overlay_flood',C+'/Zoning_Map_2026_05_01/MapServer/1','zone_,status'),
('overlay_inst',C+'/Zoning_Map_2026_05_01/MapServer/3','zone_,status,zoning'),
('overlay_shore',C+'/Zoning_Map_2026_05_01/MapServer/5','zone_,status'),
('overlay_fort',C+'/Zoning_Map_2026_05_01/MapServer/2','zone_,status'),
('zoning',C+'/Zoning_Map_2026_05_01/MapServer/8','ias_parcel_id,type,zone_recod,overlayzoning,IOZ,Zon_Popup'),
('buildings',C+'/structure/Buildings/MapServer/9','OBJECTID,ADDRESS,CBL,LEAD_CBL,PLACE,STATUS,BLDGSTATUS,LABEL_NAME,LastUpdate'),
('parcels',C+'/planningCadastre/Tax_Parcels_and_Values/MapServer/1','IAS_PARCEL_ID,ROW_NUM,TYPE,ST_NUM,ST_NAME,UNIT_NUM,LAND_USE,SQFT,UNITS,STORIES,YRBLT,CURRENT_LAND_VALUE,CURRENT_BLDG_VALUE,CURRENT_TOTAL_VALUE'),
('trees',C+'/ParksRec/Trees/MapServer/1','CommonName,DBH,TreeStatus'),
('pavement',C+'/Pavement_Markings/MapServer/4','St_Name,Width,Surface_type'),
('schools',C+'/structure/Schools/MapServer/69','NAMES,Type'),
('pave_poly',C+'/Pavement_Markings/MapServer/4','St_Name,Width,Surface_type'),
('mk_arrows',C+'/Pavement_Markings/MapServer/0','FType,Color,RotationAngle'),
('mk_cross',C+'/Pavement_Markings/MapServer/1','FType,Color'),
('mk_lines',C+'/Pavement_Markings/MapServer/2','FType,Color'),
('mk_polys',C+'/Pavement_Markings/MapServer/3','FType,Color'),
('sig_heads',C+'/PublicWorks/Traffic_Signals/MapServer/1','FEATURETYPE,ATTACHID'),
('sig_poles',C+'/PublicWorks/Traffic_Signals/MapServer/3','FACILITYID,POLE_USE'),
('sig_int',C+'/PublicWorks/Traffic_Signals/MapServer/4','FEATURETYPE,LOCATION'),
('sidewalks','https://services1.arcgis.com/Z84SVYy1QoXoOXkk/arcgis/rest/services/Appendix_2026_07_09_WFL1/FeatureServer/50','SWK_MATL,CURB_TYPE'),
('surface',C+'/WaterResources/IA_Stormwater/MapServer/2','SurfaceIA,Surface_IA,LastUpdate'),
('imperv',C+'/imageryBaseMapsEarthCover/BaseMap/MapServer/112','Layer'),
('signs','https://services1.arcgis.com/Z84SVYy1QoXoOXkk/arcgis/rest/services/StreetScanSigns/FeatureServer/0','SignLegend,SignType,Symbol,MUTCD'),
]
only=sys.argv[1:]
os.makedirs('raw',exist_ok=True)
if not only or 'dem' in only:   # USGS terrain. build.py relies on this exact box and size.
    q=urllib.parse.urlencode(dict(bbox=BB,bboxSR=4326,imageSR=4326,size='980,956',format='tiff',pixelType='F32',interpolation='RSP_BilinearInterpolation',f='image'))
    open('raw/dem.tif','wb').write(urllib.request.urlopen('https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer/exportImage?'+q,timeout=180).read()); print('dem',os.path.getsize('raw/dem.tif')//1024,'KB',flush=True)
for n,u,f in L:
    if only and n not in only: continue
    try: layer(n,u,f)
    except Exception as e: print(n,'FAIL',e,flush=True)
if not only or 'new_outlines' in only:   # buildings the city drew or changed after the 2020 laser scan. heights.py uses it
    layer('new_outlines',C+'/structure/Buildings/MapServer/9','OBJECTID,CreaterDate,LastUpdate',"BLDGSTATUS='existing' AND (CreaterDate>=DATE '2020-03-01' OR LastUpdate>=DATE '2020-03-01')")
