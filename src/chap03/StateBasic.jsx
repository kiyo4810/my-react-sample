import { useState } from "react";

export default function StateBasic({ init, step }) {
  // count(現在の値)、setCount(書き換え用のペン)
  // useState(魔法のメモ帳(記憶保持マシン))
  // useState を呼び出すと、2つの要素が入った配列が返ってきます。それを分割代入してる
  // useStateの戻り値のイメージ
  // [ 0, function(newValue) { /* 内部で値を書き換えて再描画する処理 */ } ]
  // ▼
  // const [state, setState] = useState(initialState);
  // state: State値を格納する変数
  // setState: state値を更新するための関数
  // initialState: state値の初期値
  // ▲
  const [count, setCount] = useState(init); //useState関数を使うとinitを特別なメモリで預かっておいてくれる
  // React: 「よっしゃ、新しいメモリ（引き出し）を1個確保したぞ」
  // React: 「初期値は 0 だな。これを配列の0番に入れよう」
  // React: 「次に、この引き出しの**『値を変えて画面を出す』専用スイッチ（関数）を爆速で作るぞ。名前？…名前はないけど、機能はバッチリだ。これを配列の1番**に入れよう」
  // React: 「はい、どうぞ！ [0, (名前のない関数)] を返すよ！」
  // 分割代入しないとこんな感じ
  // const countState = useState(init);
  // const count = countState[0];
  // const setCount = countState[1];

  console.log(`count is ${count}.`);
  const handleClick = () => setCount(count + step);

  // const handleClick = () => {
  //   setCount(count + 1);
  //   setCount(count + 1);
  // };

  // const handleClick = () => {
  //   setCount(c => c + 1);
  //   setCount(c => c + 1);
  // };
  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <button onClick={handleClick}>カウント（{step > 0 ? `+${step}` : step}）</button>
      <p>{count}回、クリックされました。</p>
    </div>
  );
}
