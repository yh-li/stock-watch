import TickerCard from "./TickerCard";

export default function HelloStock({
  name = "Stock Watch",
}: {
  name?: string;
}) {
  return (
    <div style={{ padding: 16, border: "1px solid #eee", borderRadius: 12 }}>
      <h2>Hello, {name} 👋</h2>
      <p>more to be expected</p>
      <TickerCard symbol="TSLA" price={256.3} change={-2.84} />
    </div>
  );
}
