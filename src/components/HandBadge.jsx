export default function HandBadge({ name, level = 1, chips, mult }) {
  return (
    <div className="hand-badge">
      <div className="hand-badge-header">
        <span className="hand-name">{name}</span>
        <span className="hand-lvl">lvl.{level}</span>
      </div>
      <div className="hand-badge-stats">
        <div className="stat-box chips-box">
          <span className="stat-val">{chips}</span>
        </div>
        <div className="stat-x">X</div>
        <div className="stat-box mult-box">
          <span className="stat-val">{mult}</span>
        </div>
      </div>
    </div>
  );
}
