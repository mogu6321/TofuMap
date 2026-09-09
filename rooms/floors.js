var now_floor = "1階"; //今のレイヤー変数

var floor_layers = {
	"1階": floor_1_rooms_layer,
	"2階": floor_2_rooms_layer,
	"3階": floor_3_rooms_layer,
	"4階": floor_4_rooms_layer,
	"5階": floor_5_rooms_layer,
}; //すべての部屋のレイヤー

var F_show_rooms = null;
var F_all_reset_color = null;
var prev_floor_layer = null;

//レイヤーを変える
map.on("baselayerchange", function (e) {
	now_floor = e.name; //今の階数取得
	set_layers(floor_layers[e.name], e.layer);
});

//レイヤーの設定
function set_layers(FLOOR_LAYER, FLOOR) {
	//前の関数を削除
	if (F_show_rooms) {
		map.off("zoomend", F_show_rooms);
	}
	if (F_all_reset_color) {
		map.off("zoomend", F_all_reset_color);
	}
	//前のレイヤーの関数を消す
	if (prev_floor_layer) {
		prev_floor_layer.eachLayer(function (prev_rooms) {
			if (prev_rooms.change_color) {
				prev_rooms.off("mouseover", prev_rooms.change_color);
				prev_rooms.change_color = null;
			}
			if (prev_rooms.reset_color) {
				prev_rooms.off("mouseout", prev_rooms.reset_color);
				prev_rooms.reset_color = null;
			}
		});
	}

	// 拡大率によって表示/削除
	F_show_rooms = function show_rooms() {
		if (map.getZoom() >= 3) {
			FLOOR.addLayer(FLOOR_LAYER);
		} else if (map.getZoom() <= 3) {
			FLOOR.removeLayer(FLOOR_LAYER);
		}
	};
	F_show_rooms(); //表示させようとする
	map.on("zoomend", F_show_rooms);

	//縮小したら色全消し
	F_all_reset_color = function () {
		if (map.getZoom() < 3) {
			FLOOR_LAYER.eachLayer(function (rooms) {
				reset_color(rooms);
			});
		}
	};
	map.on("zoomend", F_all_reset_color);

	//色のリセット
	function reset_color(rooms) {
		if (rooms === r_ground) {
			rooms.setStyle({ color: "#7CAF8F", fillColor: "#A9E9C1" });
		} else {
			rooms.setStyle({ color: "#9B9B9B", fillColor: "#464545" });
		}
	}


	//色の制御
	FLOOR_LAYER.eachLayer(function (rooms) {
		//色を付ける
		rooms.change_color = function () {
			var other_rooms = FLOOR_LAYER.getLayers(); //すべての部屋のリスト取得
			other_rooms = other_rooms.filter(function (layer) {
				return layer !== this;
			}, this); //thisを除外
			other_rooms.forEach(function (rooms) {
					reset_color(rooms);
					rooms.closeTooltip();
			}); //this以外を元に戻す

			this.bringToFront(); //最前面
			if(now_selected !== this){
				this.setStyle({ color: "#6fa3d1", fillColor: "#017bb0" }); //青くする
			}
		};
		rooms.on("mouseover", rooms.change_color);

		//色をリセット
		rooms.reset_color = function () {
			if(now_selected !== this){
				reset_color(this);
			}
		};
		rooms.on("mouseout", rooms.reset_color);
	});

	//このフロアのレイヤー情報を保存
	prev_floor_layer = FLOOR_LAYER;
}

set_layers(floor_layers["1階"], floor_1); //最初はfloor_1