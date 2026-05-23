export const DeckStats = ({ cards }: any) => {
  const counts = cards.reduce((acc: any, c: any) => {
    acc[c.category] = (acc[c.category] || 0) + c.qty;
    acc.total += c.qty;
    return acc;
  }, { total: 0 });

  const pct = (val: number) => (counts.total > 0 ? (val / counts.total) * 100 : 0);

  return (
    <div className="my-4 p-3 bg-white rounded-lg shadow-inner">
      <div className="flex h-2 w-full rounded-full overflow-hidden bg-gray-200 mb-2">
        <div style={{ width: `${pct(counts['Pokémon'])}%` }} className="bg-red-500" />
        <div style={{ width: `${pct(counts['Trainer'])}%` }} className="bg-teal-400" />
        <div style={{ width: `${pct(counts['Energy'])}%` }} className="bg-yellow-400" />
      </div>
      <div className="flex justify-between text-[10px] font-bold text-gray-500">
        <span>PKMN: {counts['Pokémon'] || 0}</span>
        <span>TRN: {counts['Trainer'] || 0}</span>
        <span>NRG: {counts['Energy'] || 0}</span>
      </div>
    </div>
  );
};