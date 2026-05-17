

interface StatsProps {
  stats: {
    total: number;
    pending: number;
    completed: number;
  };
}

export function Stats({ stats }: StatsProps) {
  return (
    <div className="stats-container">
      <div className="stat-card full glass">
        <h3>Total Tasks</h3>
        <p>{stats.total}</p>
      </div>
      <div className="stat-card glass">
        <h3>Pending</h3>
        <p>{stats.pending}</p>
      </div>
      <div className="stat-card glass">
        <h3>Completed</h3>
        <p>{stats.completed}</p>
      </div>
    </div>
  );
}
