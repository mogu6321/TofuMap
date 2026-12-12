var now_floor = "1階"; //今のレイヤー変数

var floor_layers = {
    "1階": floor_1_rooms_layer,
    "2階": floor_2_rooms_layer,
    "3階": floor_3_rooms_layer,
    "4階": floor_4_rooms_layer,
    "5階": floor_5_rooms_layer,
}; //すべての部屋のレイヤー

var F_show_rooms = null;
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

    //前レイヤーの部屋ごとの関数を消す
    if (prev_floor_layer) {
        prev_floor_layer.eachLayer(prev_room => {
            prev_room.off("mouseover", prev_room.change_color);
            prev_room.off("mouseout", prev_room.reset_color);
            prev_room.change_color = null;
            prev_room.reset_color = null;
        });
    }

    // 拡大率によって表示/削除・色消し
    F_show_rooms = function () {
        if (map.getZoom() >= 3) {
            FLOOR.addLayer(FLOOR_LAYER);
        } else {
            FLOOR_LAYER.eachLayer(room => {
                reset_color(room); //縮小したら色全消し
            });
            FLOOR.removeLayer(FLOOR_LAYER);
        }
    };
    F_show_rooms(); //表示させようとする
    map.on("zoomend", F_show_rooms);

    //色の制御
    FLOOR_LAYER.eachLayer(function (room) {
        //色を付ける
        room.change_color = function () {
            const other_rooms = FLOOR_LAYER.getLayers().filter(room => room !== this); //すべての部屋のリスト取得 -> thisを除外
            other_rooms.forEach(room => {
                reset_color(room);
                room.closeTooltip();
            }); //this以外の色を元に戻す

            this.bringToFront(); //最前面
            this.setStyle({ color: "#6fa3d1", fillColor: "#017bb0" }); //青くする
        };
        room.on("mouseover", room.change_color);

        //色をリセット
        room.reset_color = function () {
            reset_color(this);
        };
        room.on("mouseout", room.reset_color);
    });

    //このフロアのレイヤー情報を保存
    prev_floor_layer = FLOOR_LAYER;
}

//色のリセット
function reset_color(room) {
    if (room === r_ground) {
        room.setStyle({ color: "#7CAF8F", fillColor: "#A9E9C1" });
    } else {
        room.setStyle({ color: "#9B9B9B", fillColor: "#464545" });
    }
}

set_layers(floor_layers["1階"], floor_1); //最初はfloor_1