function showList(index) {
	document.querySelector(".list").scrollTop = 0;

	// 一覧を取得
	const contents = document.querySelectorAll(".content");

	// ボタンを取得
	const buttons = document.querySelectorAll(".buttons button");

	// 全部非表示
	contents.forEach((content) => {
		content.classList.remove("active");
	});

	// 全ボタンのactiveを解除
	buttons.forEach((button) => {
		button.classList.remove("active");
	});

	// 選択したものだけ表示
	contents[index].classList.add("active");
	buttons[index].classList.add("active");
}
