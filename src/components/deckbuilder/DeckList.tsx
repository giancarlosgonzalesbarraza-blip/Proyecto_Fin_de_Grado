export const DeckList = ({ cards, onRemove }: any) => (
  <div className="deck-list-container">
    <h3>Mazo ({cards.reduce((acc: number, c: any) => acc + c.qty, 0)} / 60)</h3>
    {cards.map((card: any) => (
      <div key={card.id} className="deck-item">
        <span>{card.qty}x</span>
        <span>{card.name}</span>
        <button onClick={() => onRemove(card.id)}>-</button>
      </div>
    ))}
  </div>
);