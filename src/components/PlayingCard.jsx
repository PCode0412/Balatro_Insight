export default function PlayingCard({ rank, suit }) {
  const suitColors = {
    'Spades': '#222222',
    'Clubs': '#2d5a27', // Balatro green club
    'Hearts': '#d32f2f',
    'Diamonds': '#e67e22' // Balatro orange diamond
  };
  const color = suitColors[suit] || '#222';
  const suitSymbols = {
    'Spades': '♠',
    'Clubs': '♣',
    'Hearts': '♥',
    'Diamonds': '♦'
  };

  return (
    <div className="playing-card floating" style={{ animationDelay: `${Math.random() * 2}s` }}>
      <div className="playing-card-inner">
        <div className="card-corner card-top-left" style={{ color }}>
          <div className="card-rank">{rank}</div>
          <div className="card-suit">{suitSymbols[suit]}</div>
        </div>
        <div className="card-center" style={{ color }}>
          {suitSymbols[suit]}
        </div>
        <div className="card-corner card-bottom-right" style={{ color }}>
          <div className="card-rank">{rank}</div>
          <div className="card-suit">{suitSymbols[suit]}</div>
        </div>
      </div>
    </div>
  );
}
