// 要素の取得
const input = document.querySelector("#textBox");
const displayArea = document.querySelector("#displayArea");
const showButton = document.querySelector("#showButton");
const bgButton = document.querySelector("#bgButton");
const table = document.querySelector("#myTable tbody"); // tbodyを指定

// 状態管理用の変数
let addCount = 0;
const colors = ["lightblue", "lightgreen", "lightcoral"];
let colorIndex = 0;

// 【表示ボタン】をクリックした時
showButton.addEventListener("click", () => {
    const text = input.value;

    // a) バリデーション
    if (text === "") {
        alert("入力値が空です。");
        return; // 何もせず終了
    }

    // b) テキスト表示
    displayArea.textContent = text;

    // c) クラスのトグル（ハイライト）
    displayArea.classList.toggle("highlight");

    // d) テーブルに行を追加する処理へ
    addRow(text);
});

// 【背景色を変更ボタン】をクリックした時
bgButton.addEventListener("click", () => {
    document.body.style.backgroundColor = colors[colorIndex];
    colorIndex = (colorIndex + 1) % colors.length; // 0, 1, 2 をループ
});

// 行を追加する関数
function addRow(text) {
    // 4件目なら古いもの（一番上）を削除
    if (table.rows.length >= 3) {
        table.deleteRow(0);
        addCount--; // カウントも減らす
    }

    const row = table.insertRow(-1); // 最下部に追加
    const cell1 = row.insertCell(0);
    const cell2 = row.insertCell(1);

    cell1.textContent = text;
    cell2.innerHTML = '<button class="deleteBtn">削除</button>';

    addCount++;

    // 3回以上の時は表示ボタンを消す
    if (addCount >= 3) {
        showButton.style.display = "none";
    }
}

// 【削除ボタン】が押された時の処理
table.addEventListener("click", (e) => {
    if (e.target.classList.contains("deleteBtn")) {
        const row = e.target.closest("tr");
        row.remove();
        
        addCount--;
        // 3回未満になったらボタンを出す
        if (addCount < 3) {
            showButton.style.display = "inline";
        }
    }
});

// ループ回数の表示
for (let i = 1; i <= 5; i++) {
    console.log(`ループ回数: ${i}`);
}