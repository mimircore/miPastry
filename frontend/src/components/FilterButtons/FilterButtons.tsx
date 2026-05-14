import './FilterButtons.css';

interface FilterButtonsProps {
    categories: string[];
    activeCategory: string;
    onSelect: (cat: string) => void;
}

const FilterButtons = ({ categories, activeCategory, onSelect }: FilterButtonsProps) => {
    return (
        <div className="filter-buttons-wrapper">
            <button
                onClick={() => onSelect('All')}
                className={`fade-in filter-btn ${activeCategory === 'All' ? 'active' : ''}`}
            >
                All
            </button>
            {categories.map((cat, index) => (
                <button
                    key={cat}
                    onClick={() => onSelect(cat)}
                    className={`fade-in filter-btn ${activeCategory === cat ? 'active' : ''}`}
                    style={{ animationDelay: `${index * 0.05}s` }}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default FilterButtons;
