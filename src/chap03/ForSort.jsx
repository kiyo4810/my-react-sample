import { Fragment } from "react";

export default function ForSort({ src }) {
  //[...src]にして一旦中身をスプレッドしないと原本のsrcの順番も変わる。
  // console.log(src);の中身も上書きされて書き換えられちゃう
  const sorted = [...src].sort((m, n) => m.price - n.price);
  console.log(sorted);
  console.log(src);

  return (
    <dl>
      {sorted.map((elem) => (
        <Fragment key={elem.isbn}>
          <dt>
            <a href={`https://wings.msn.to/books/${elem.isbn}/${elem.isbn}.jpg`}>
              {elem.title}（{elem.price}円）
            </a>
          </dt>
          <dd>{elem.summary}</dd>
        </Fragment>
      ))}
    </dl>
  );
}
