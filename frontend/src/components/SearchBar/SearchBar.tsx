import { useState } from 'react';
import { Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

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
        <form onSubmit={handleSearch} className="search-form">
            <button type="submit" className="search-btn">
                <Search size={18} color="var(--text-muted)" />
            </button>
            <input
                type="text"
                placeholder="Search for sweets..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="search-input"
            />
        </form>
    );
};

export default SearchBar;
