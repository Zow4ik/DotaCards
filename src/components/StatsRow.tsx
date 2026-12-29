interface StatsRowProps {
  total: number;
  banned: number;
}

export function StatsRow({ total, banned }: StatsRowProps) {
  return (
    <div className="stats" role="group" aria-label="Card statistics">
      <div className="stat">
        <span className="stat__value">{total}</span>
        <span className="stat__label">Cards</span>
      </div>
      <div className={`stat stat--red${banned > 0 ? ' is-lit' : ''}`}>
        <span className="stat__value">{banned}</span>
        <span className="stat__label">Banned</span>
      </div>
      <div className="stat stat--green">
        <span className="stat__value">{total - banned}</span>
        <span className="stat__label">Available</span>
      </div>
    </div>
  );
}
