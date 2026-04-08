interface FilterButtonsProps {
    categories: string[];
    activeCategory: string;
    onSelect: (cat: string) => void;
}

const FilterButtons = ({ categories, activeCategory, onSelect }: FilterButtonsProps) => {
    return (
        <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            marginBottom: '40px'
        }}>
            <button
                onClick={() => onSelect('All')}
                className="fade-in"
                style={{
                    padding: '10px 24px',
                    borderRadius: '30px',
                    fontWeight: 600,
                    backgroundColor: activeCategory === 'All' ? 'var(--accent-primary)' : 'var(--bg-card)',
                    color: activeCategory === 'All' ? '#fff' : 'var(--text-muted)',
                    boxShadow: activeCategory === 'All' ? '0 4px 12px rgba(193, 122, 74, 0.3)' : '0 2px 8px rgba(107, 68, 35, 0.05)',
                    transition: 'all 0.3s ease',
                    transform: 'translateY(0)'
                }}
                onMouseEnter={(e) => { if (activeCategory !== 'All') e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={(e) => { if (activeCategory !== 'All') e.currentTarget.style.transform = 'translateY(0)' }}
            >
                All
            </button>
            {categories.map((cat, index) => (
                <button
                    key={cat}
                    onClick={() => onSelect(cat)}
                    className="fade-in"
                    style={{
                        padding: '10px 24px',
                        borderRadius: '30px',
                        fontWeight: 600,
                        backgroundColor: activeCategory === cat ? 'var(--accent-primary)' : 'var(--bg-card)',
                        color: activeCategory === cat ? '#fff' : 'var(--text-muted)',
                        boxShadow: activeCategory === cat ? '0 4px 12px rgba(193, 122, 74, 0.3)' : '0 2px 8px rgba(107, 68, 35, 0.05)',
                        transition: 'all 0.3s ease',
                        animationDelay: `${index * 0.05}s`
                    }}
                    onMouseEnter={(e) => { if (activeCategory !== cat) e.currentTarget.style.transform = 'translateY(-2px)' }}
                    onMouseLeave={(e) => { if (activeCategory !== cat) e.currentTarget.style.transform = 'translateY(0)' }}
                >
                    {cat}
                </button>
            ))}
        </div>
    );
};

export default FilterButtons;
