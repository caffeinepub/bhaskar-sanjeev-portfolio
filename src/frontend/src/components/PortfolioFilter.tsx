interface PortfolioFilterProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const filters = ['All', 'Logo', 'Branding', 'Posters', 'Social Media'];

export default function PortfolioFilter({ activeFilter, onFilterChange }: PortfolioFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onFilterChange(filter)}
          className={`px-6 py-2 rounded-full transition-all ${
            activeFilter === filter
              ? 'bg-gradient-to-r from-primary to-accent text-white shadow-lg'
              : 'glass-card hover:bg-accent/10'
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
