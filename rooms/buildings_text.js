//文字の定義
var buildings = [];
var gokan_1 = L.marker(map.unproject([4648, 5325], 5), { icon: L.divIcon({ className: "building", html: "<div class='building'>1号館</div>", iconSize: [0, 0], iconAnchor: [0, 0] }) });
var gokan_2 = L.marker(map.unproject([5083, 6789], 5), { icon: L.divIcon({ className: "building", html: "<div class='building'>2号館</div>", iconSize: [0, 0], iconAnchor: [0, 0] }) });
var gokan_3 = L.marker(map.unproject([2948, 6376], 5), { icon: L.divIcon({ className: "building", html: "<div class='building'>3号館</div>", iconSize: [0, 0], iconAnchor: [0, 0] }) });
var gokan_4 = L.marker(map.unproject([7096, 5260], 5), { icon: L.divIcon({ className: "building", html: "<div class='building'>4号館</div>", iconSize: [0, 0], iconAnchor: [0, 0] }) });
var cic = L.marker(map.unproject([6640, 3989], 5), { icon: L.divIcon({ className: "building", html: "<div class='building'>CIC</div>", iconSize: [0, 0], iconAnchor: [0, 0] }) });
var ground = L.marker(map.unproject([3631, 3163], 5), { icon: L.divIcon({ className: "building", html: "<div class='building'>グラウンド</div>", iconSize: [0, 0], iconAnchor: [0, 0] }) });
buildings.push(gokan_1, gokan_2, gokan_3, gokan_4, cic, ground);

//レイヤーの定義
var building_layer = L.layerGroup(buildings);

//文字の配置及び削除
function show_texts() {
    if (map.getZoom() < 3) {
        building_layer.addTo(map);
    } else {
        map.removeLayer(building_layer);
    }
}

map.on("zoomend", show_texts);
show_texts();

map.on("baselayerchange", function (e) {
    map.removeLayer(building_layer);
	building_layer = L.layerGroup(buildings);//初期化
    if (e.layer !== floor_1) {
        building_layer.removeLayer(ground);
    }
    if (e.layer === floor_5) {
        building_layer.removeLayer(gokan_1);
        building_layer.removeLayer(gokan_2);
        building_layer.removeLayer(gokan_3);
    }
    show_texts();
});
