import { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SearchBar = () => {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            navigate(`/catalog?search=${encodeURIComponent(query)}`);
        } else {
            navigate(`/catalog`);
        }
    };

    return (
        <form onSubmit={handleSearch} style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#fff',
            borderRadius: '24px',
            padding: '8px 16px',
            boxShadow: 'inset 0 1px 3px rgba(62, 39, 35, 0.1)',
            border: '1px solid rgba(141, 110, 99, 0.2)'
        }}>
            <button type="submit" style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center' }}>
                <Search size={18} color="var(--text-muted)" />
            </button>
            <input
                type="text"
                placeholder="Search for sweets..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{
                    border: 'none',
                    outline: 'none',
                    marginLeft: '10px',
                    width: '100%',
                    fontSize: '15px',
                    backgroundColor: 'transparent'
                }}
            />
        </form>
    );
};

export default SearchBar;
