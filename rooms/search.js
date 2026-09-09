var now_selected = null;
var select = L.rectangle(
	[
		[0, 0],
		[-256, 256],
	],
	{ color: "#ffffff00", fillOpacity: 0 },
);//ほかの部屋の操作を禁じる

//検索モードをやめる
function remove() {
	map.removeLayer(select);
	now_selected.setStyle({ color: "#9B9B9B", fillColor: "#464545" });
	now_selected = null;
	map.setMinZoom(1);
	document.getElementById("notice").remove();
	layer_control.addTo(map)
}
select.on("click", remove);

//検索モード開始
function showRoom(room, floor) {
	//すでに始まってたら前の部屋を削除
	if (now_selected) {
		now_selected.setStyle({ color: "#9B9B9B", fillColor: "#464545" });
		now_selected.closeTooltip();
	}
	floor = floor + "階";//無理やり
	
	//uiを閉じる
	document.getElementById("search_ui").close();

	//違う階だったら合わせる
	if (now_floor != floor) {
		map.removeLayer(map_layers[now_floor]);
		map.addLayer(map_layers[floor]);
	}
	
	//一時的に追加
	map_layers[floor].addLayer(floor_layers[floor]);

	//操作を制限
	map.setMinZoom(5);

	//見栄えの設定
	map.fitBounds(room.getBounds());

	room.setStyle({ color: "#d16f6f", fillColor: "#b00101", fillOpacity: 0.2 }).toggleTooltip().bringToFront();
	select.addTo(map).bringToFront();
	layer_control.remove();

	//解除方法の提示
	if (!now_selected) {
		document.getElementById("map-wrapper").insertAdjacentHTML("beforeend", "<h1 class='notice' id = 'notice'>検索モードを終了するには<br>マップ上のどこかをクリックしてください</h1>");
	}
	now_selected = room;
}
