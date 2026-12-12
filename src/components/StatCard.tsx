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
      <p className="stat-count" style={{ color }}>
        {count}
      </p>
    </div>
  );
}

export default StatCard;
