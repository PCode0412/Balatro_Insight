export default function ConsumableBadge({ name, type }) {
  const isTarot = type === 'Tarot';
  
  const formattedName = name.toLowerCase().replace(/ /g, '_');
  const path = isTarot 
    ? `tarot/${formattedName}.png` 
    : `planets/planet_${formattedName}.png`;
  
  const imgUrl = `https://raw.githubusercontent.com/Azyzraissi/Balatro-Compendium/main/assets/${path}`;

  return (
    <div className="consumable-card floating" style={{ animationDelay: `${Math.random() * 2}s` }}>
      <img src={imgUrl} alt={name} title={`${name} (${type})`} />
    </div>
  );
}
