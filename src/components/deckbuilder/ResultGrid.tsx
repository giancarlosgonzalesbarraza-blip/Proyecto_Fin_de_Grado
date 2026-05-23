export const ResultGrid = ({ results, onCardClick, loading }: any) => {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="aspect-[2/3] bg-gray-200 animate-pulse rounded-lg"></div>
        ))}
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-xl border border-dashed">
        <p className="text-gray-400">No se encontraron cartas con esos criterios.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {results.map((card: any) => (
        <div
          key={card.id}
          className="group relative cursor-pointer transition-transform hover:scale-105"
          onClick={() => onCardClick(card)}
        >
          <img
            src={card.image_url}
            alt={card.name}
            className="w-full h-auto rounded-lg shadow-sm group-hover:shadow-xl transition-shadow"
          />
          {/* Overlay al pasar el ratón (estilo Showdown) */}
          <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
            <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              + AÑADIR
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};