// src/components/TickerCard.tsx
type TickerCardProps = {
  symbol: string;
  price: number;
  change: number; // 涨跌幅百分比
};

export default function TickerCard({ symbol, price, change }: TickerCardProps) {
  const isUp = change >= 0;
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 8,
        padding: "12px 16px",
        marginBottom: 8,
        maxWidth: 240,
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <h3 style={{ margin: 0 }}>{symbol}</h3>
      <p style={{ margin: "4px 0" }}>${price.toFixed(2)}</p>
      <p
        style={{
          margin: 0,
          color: isUp ? "green" : "red",
          fontWeight: "bold",
        }}
      >
        {isUp ? "▲" : "▼"} {change.toFixed(2)}%
      </p>
    </div>
  );
}
