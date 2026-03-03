// export default function MyHello(props) {
//   return (
//     <div>こんにちは、{props.myName}さん！</div>
//   );
// }
// export default function MyHello(props) {
//   return <div>おはよう、{props.myName}殿！</div>;
// }
// export default function MyHello(props) {
//   return <div>おやすみ、{props.catName}ちゃん</div>;
// }
export default function MyHello({ bakaCat }) {
  return <div>こんにちは、猫兄弟の{bakaCat}です</div>;
}

// export default function MyHello({ myName }) {
//   return (
//     <div>こんにちは、{myName}さん！</div>
//   );
// }
