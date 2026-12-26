const lessons = [
{id:1,level:"beginner",icon:"⌘",title:"World Codeのはじめ方",time:"8分",description:"Bloxdのコード環境とJavaScriptの役割を知ろう。",body:"Bloxd.ioのWorld Codeは、ワールド内の仕組みをJavaScriptで作るための環境だよ。コードを書く前に、ワールドのCode画面を開いて、保存・実行・エラー表示の場所を確認しよう。",points:["World Codeはワールドの動作をカスタマイズする仕組み","JavaScriptの文法を使って処理を書く","利用できるAPIは公式リファレンスで確認する"],code:"// まずはコメントを書いてみよう\n// この行は実行されない\n\nconst courseName = \"Bloxd Code Academy\";\nconsole.log(courseName);",quiz:{q:"JavaScriptでコメントを書く方法はどれ？",choices:["// コメント","<comment>コメント</comment>","** コメント"],answer:0,explain:"// の後ろはコメントとして扱われるよ。"}},
{id:2,level:"beginner",icon:"{} ",title:"変数とデータ型",time:"10分",description:"const・let・文字列・数値を使いこなそう。",body:"変数はデータに名前を付けて扱う仕組み。再代入しない値にはconst、後から値を変える場合にはletを使おう。文字列は\" \"や' 'で囲み、数値はそのまま書くよ。",points:["const name = \"Player\"; のように宣言","let score = 0; のように変更する値を宣言","文字列・数値・真偽値を区別する"],code:"const playerName = \"Builder\";\nlet score = 0;\nconst isReady = true;\n\nscore = score + 10;\nconsole.log(playerName, score);",quiz:{q:"後から値を変更する変数の宣言に使うのは？",choices:["const","let","fixed"],answer:1,explain:"letで宣言した変数は、後から別の値を代入できるよ。"}},
{id:3,level:"beginner",icon:"⇄",title:"条件分岐と繰り返し",time:"12分",description:"if・else・forでゲームのルールを作ろう。",body:"if文を使うと条件によって処理を分けられる。for文やwhile文は同じ処理を繰り返すときに使うよ。無限ループにならないよう、終了条件を必ず考えよう。",points:["if (条件) { 処理 } で分岐","elseで条件に合わない場合の処理を書く","for文では回数や終了条件を設定する"],code:"const score = 75;\n\nif (score >= 50) {\n  console.log(\"クリア！\");\n} else {\n  console.log(\"もう一度挑戦！\");\n}\n\nfor (let i = 0; i < 3; i++) {\n  console.log(i);\n}",quiz:{q:"条件がtrueのときに実行されるのは？",choices:["ifブロック","elseブロック","必ず両方"],answer:0,explain:"ifの条件がtrueならifブロックが実行されるよ。"}},
{id:4,level:"intermediate",icon:"ƒ",title:"関数とイベント",time:"15分",description:"処理をまとめてイベントに反応させよう。",body:"関数は処理をひとまとめにして、必要なときに呼び出す仕組み。Bloxdではイベント用の関数を定義して、プレイヤーの参加や操作などに反応するコードを書くよ。",points:["関数は処理を再利用しやすくする","引数で関数にデータを渡す","イベント名・引数・戻り値はAPI仕様に合わせる"],code:"function greet(name) {\n  return `こんにちは、${name}！`;\n}\n\nconst message = greet(\"Builder\");\nconsole.log(message);\n\n// Bloxdイベントの形の例\nonPlayerJoin = (playerId) => {\n  // 参加時の処理を書く\n};",quiz:{q:"関数に渡すデータを何という？",choices:["引数","コメント","CSS"],answer:0,explain:"関数を呼び出すときに渡す値を引数というよ。"}},
{id:5,level:"intermediate",icon:"◉",title:"Bloxd APIとプレイヤー",time:"18分",description:"apiオブジェクトとプレイヤーIDの考え方。",body:"BloxdのAPIは、ワールド内のプレイヤーやブロックなどを操作するための機能を提供する。イベントから受け取ったplayerIdを使う場面が多いよ。APIの関数名・引数・戻り値は必ず公式リファレンスで確認しよう。",points:["playerIdは対象プレイヤーを識別する値","apiはワールド操作用の機能にアクセスする入口","似た名前の関数でも引数や用途が違うことがある"],code:"// 参加イベントの基本形（API例）\nonPlayerJoin = (playerId) => {\n  api.sendMessage(\n    playerId,\n    \"ワールドへようこそ！\",\n    { color: \"cyan\" }\n  );\n};",quiz:{q:"APIの引数や機能を確認する一番確実な方法は？",choices:["名前から推測する","公式APIリファレンスを見る","適当に書いて公開する"],answer:1,explain:"APIの仕様はバージョンで変わることもあるため、公式リファレンスを確認しよう。"}},
{id:6,level:"intermediate",icon:"▦",title:"座標とブロック操作",time:"20分",description:"X・Y・Z座標とワールドの位置関係を理解。",body:"3DワールドではX・Y・Zの3つの数値で位置を表す。一般的にはXとZが水平位置、Yが高さを表す。ブロック操作APIを使う場合は、座標の型・ブロックID・範囲制限などを確認しよう。",points:["座標は [x, y, z] のように表現するAPIが多い","Y座標は高さを考えるときに重要","大量のブロック操作は負荷や実行制限に注意"],code:"const spawnPosition = [100, 10, 100];\nconst x = spawnPosition[0];\nconst y = spawnPosition[1];\nconst z = spawnPosition[2];\n\nconsole.log(`X:${x} Y:${y} Z:${z}`);\n// 実際のブロック操作関数は\n// 使用中のAPIリファレンスで確認！",quiz:{q:"[100, 10, 100] の2番目の値は？",choices:["X","Y","Z"],answer:1,explain:"配列の番号は0から始まるので、[1]は2番目の値でYだよ。"}},
{id:7,level:"advanced",icon:"✧",title:"UI・ショップ・ゲーム設計",time:"25分",description:"プレイヤーが遊びやすい仕組みを設計しよう。",body:"ショップやゲームモードを作るときは、画面の見やすさだけでなく、データの管理や不正な操作への対策も大切。購入処理では所持金の確認、価格の検証、購入後の更新を一連の流れとして考えよう。",points:["画面表示とゲーム内部の処理を分ける","購入前に所持金・アイテム・権限を検証する","プレイヤーごとのデータを混同しない"],code:"function canPurchase(balance, price) {\n  if (price < 0) return false;\n  if (balance < price) return false;\n  return true;\n}\n\nconsole.log(canPurchase(100, 30)); // true\nconsole.log(canPurchase(10, 30));  // false",quiz:{q:"ショップの購入処理で最初に確認すべきことは？",choices:["所持金が価格以上か","画面の色だけ","プレイヤー名の長さ"],answer:0,explain:"所持金などをサーバー側の処理で検証してから購入を確定しよう。"}},
{id:8,level:"advanced",icon:"⚙",title:"実践：ミニゲームを設計",time:"30分",description:"学んだ内容を組み合わせてゲームを企画しよう。",body:"最後はミニゲームの設計に挑戦。いきなり全部を作るのではなく、参加・開始・プレイ中・終了の状態を分けて、必要なイベントやデータを整理しよう。小さく作ってテストするのがコツ。",points:["ゲームの状態（待機・進行・終了）を定義する","イベントごとの役割とデータを整理する","小さな機能単位で実装・テストする"],code:"const GameState = {\n  WAITING: \"waiting\",\n  PLAYING: \"playing\",\n  FINISHED: \"finished\"\n};\n\nlet gameState = GameState.WAITING;\n\nfunction startGame() {\n  if (gameState !== GameState.WAITING) return;\n  gameState = GameState.PLAYING;\n  console.log(\"ゲーム開始！\");\n}",quiz:{q:"大きなゲームを作るときのおすすめの進め方は？",choices:["全部を一度に書く","機能を小さく分けてテストする","テストせず公開する"],answer:1,explain:"小さく実装してテストすると、エラーの原因を見つけやすいよ。"}}
];

const STORAGE_KEY = "bloxd-code-academy-progress-v1";
let completed = loadProgress();
let currentLesson = null;
const $ = (selector) => document.querySelector(selector);

function loadProgress() {
  try { const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function saveProgress() { localStorage.setItem(STORAGE_KEY, JSON.stringify(completed)); }
function updateProgress() {
  const count = lessons.filter(item => completed.includes(item.id)).length;
  const percent = Math.round(count / lessons.length * 100);
  $("#progressText").textContent = percent + "%";
  $("#progressBar").style.width = percent + "%";
  $("#progressCount").textContent = count + " / " + lessons.length + " レッスン完了";
}
function levelName(level) { return ({beginner:"初級",intermediate:"中級",advanced:"上級"})[level]; }
function renderLessons(filter = "all") {
  const grid = $("#lessonGrid");
  grid.innerHTML = "";
  lessons.filter(item => filter === "all" || item.level === filter).forEach(item => {
    const done = completed.includes(item.id);
    const card = document.createElement("article");
    card.className = "lesson-card";
    card.tabIndex = 0;
    card.setAttribute("role","button");
    card.setAttribute("aria-label", item.title + "を開く");
    card.innerHTML = `<div class="lesson-top"><span class="lesson-number">LESSON ${String(item.id).padStart(2,"0")}</span><span class="lesson-icon">${item.icon}</span></div><div><span class="level ${item.level}">${levelName(item.level)}</span><h3>${item.title}</h3><p>${item.description}</p></div><div class="lesson-meta"><span>${item.time}</span><span class="${done ? "done-mark" : ""}">${done ? "✓ COMPLETED" : "START →"}</span></div>`;
    card.addEventListener("click", () => openLesson(item.id));
    card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openLesson(item.id); } });
    grid.appendChild(card);
  });
}
function openLesson(id) {
  currentLesson = lessons.find(item => item.id === id);
  if (!currentLesson) return;
  $("#dialogLevel").textContent = levelName(currentLesson.level);
  const content = $("#dialogContent");
  content.innerHTML = "";
  const title = document.createElement("h2"); title.textContent = currentLesson.title; content.appendChild(title);
  const intro = document.createElement("p"); intro.textContent = currentLesson.body; content.appendChild(intro);
  const heading = document.createElement("h3"); heading.textContent = "このレッスンのポイント"; content.appendChild(heading);
  const list = document.createElement("ul");
  currentLesson.points.forEach(point => { const li = document.createElement("li"); li.textContent = point; list.appendChild(li); });
  content.appendChild(list);
  const codeHeading = document.createElement("h3"); codeHeading.textContent = "コード例"; content.appendChild(codeHeading);
  const pre = document.createElement("pre"); const code = document.createElement("code"); code.textContent = currentLesson.code; pre.appendChild(code); content.appendChild(pre);
  const quizHeading = document.createElement("h3"); quizHeading.textContent = "理解度チェック"; content.appendChild(quizHeading);
  const quiz = currentLesson.quiz;
  const question = document.createElement("p"); question.textContent = quiz.q; content.appendChild(question);
  const choices = document.createElement("div"); choices.className = "quiz-choices";
  quiz.choices.forEach((choice,index) => {
    const button = document.createElement("button"); button.className = "filter quiz-choice"; button.textContent = choice;
    button.addEventListener("click", () => {
      [...choices.children].forEach(el => el.disabled = true);
      button.classList.add(index === quiz.answer ? "correct" : "incorrect");
      const result = document.createElement("p"); result.className = "quiz-result"; result.textContent = index === quiz.answer ? "正解！ " + quiz.explain : "惜しい！ 正解は「" + quiz.choices[quiz.answer] + "」。" + quiz.explain;
      choices.appendChild(result);
    });
    choices.appendChild(button);
  });
  content.appendChild(choices);
  $("#completeLesson").textContent = completed.includes(id) ? "完了済み ✓" : "このレッスンを完了 ✓";
  $("#nextLesson").disabled = id === lessons.length;
  $("#lessonDialog").showModal();
}
function showToast(message) {
  const toast = $("#toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(showToast.timer); showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
}

$("#filters").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll(".filter-group .filter").forEach(el => el.classList.toggle("active", el === button));
  renderLessons(button.dataset.filter);
});
$("#closeDialog").addEventListener("click", () => $("#lessonDialog").close());
$("#lessonDialog").addEventListener("click", event => { if (event.target === $("#lessonDialog")) $("#lessonDialog").close(); });
$("#completeLesson").addEventListener("click", () => {
  if (!currentLesson) return;
  if (!completed.includes(currentLesson.id)) { completed.push(currentLesson.id); saveProgress(); updateProgress(); renderLessons(document.querySelector(".filter.active").dataset.filter); showToast("レッスンを完了にしたよ！"); }
  $("#completeLesson").textContent = "完了済み ✓";
});
$("#nextLesson").addEventListener("click", () => { if (currentLesson && currentLesson.id < lessons.length) openLesson(currentLesson.id + 1); });
$("#copySnippet").addEventListener("click", async () => {
  const text = $("#snippetCode").textContent;
  try { await navigator.clipboard.writeText(text); showToast("コードをコピーしたよ！"); }
  catch { showToast("コピーできない場合はコードを選択してね。"); }
});
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("light");
  $("#themeToggle").textContent = document.body.classList.contains("light") ? "☾" : "☼";
  localStorage.setItem("bloxd-academy-theme", document.body.classList.contains("light") ? "light" : "dark");
});
if (localStorage.getItem("bloxd-academy-theme") === "light") { document.body.classList.add("light"); $("#themeToggle").textContent = "☾"; }
$("#lessonCount").textContent = String(lessons.length).padStart(2,"0");
renderLessons(); updateProgress();
