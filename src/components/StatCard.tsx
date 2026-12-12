import "./StatCard.css";
type StatCardProps = {
  title: string;
  count: number;
  color: string;
};

function StatCard({ title, count, color }: StatCardProps) {
  return (
    <div className="stat-card">
      <p>{title}</p>
      <h2 style={{ color: color }}>{count}</h2>
    </div>
  );
}

export default StatCard;
