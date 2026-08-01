export default function Selector({ label, options, value, onChange }) {
  return (
    <div className="selector-group">
      <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--accent-gold)' }}>{label}</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="" disabled>{label}</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
    </div>
  );
}
