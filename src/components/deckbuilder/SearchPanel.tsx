import { Search } from 'lucide-react';

interface SearchPanelProps {
  onSearchChange: (value: string) => void;
  onCategoryChange: (category: string) => void;
  currentCategory: string;
}

export const SearchPanel = ({ onSearchChange, onCategoryChange, currentCategory }: SearchPanelProps) => {
  const categories = ['All', 'Pokémon', 'Trainer', 'Energy'];

  return (
    <div className="bg-white p-4 rounded-xl shadow-sm border mb-6">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Barra de búsqueda */}
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Buscar por nombre de carta..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border rounded-lg outline-none focus:ring-2 focus:ring-blue-400 transition"
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>

        {/* Filtros de Categoría */}
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition ${currentCategory === cat
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};