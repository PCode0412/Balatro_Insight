export default function JokerCard({ joker }) {
  return (
    <div className="joker-card floating">
      <div className="joker-card-inner">
        <img src={joker.img} alt={joker.name} onError={(e) => {
          e.target.style.display = 'none';
          e.target.parentElement.innerHTML = `<span style="color: black; font-weight: bold; text-align: center; padding: 10px;">${joker.name}</span>`;
        }} />
      </div>
      <div className="joker-label">{joker.name}</div>
    </div>
  );
}
