import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Pencil, Trash2, Plus, X, Check } from 'lucide-react';
import type { Product } from '../context/CartContext';

type EditingProduct = Product & { _editing?: boolean };

const CATEGORIES = ['Cakes', 'Macarons', 'Pastries', 'Tarts'];

const Admin = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState<EditingProduct[]>([]);
    const [loading, setLoading] = useState(true);
    const [editId, setEditId] = useState<string | null>(null);
    const [editData, setEditData] = useState<Partial<Product>>({});
    const [message, setMessage] = useState('');
    const [showAdd, setShowAdd] = useState(false);

    const [addName, setAddName] = useState('');
    const [addPrice, setAddPrice] = useState('');
    const [addCategory, setAddCategory] = useState('Cakes');
    const [addImage, setAddImage] = useState('');


    const fetchProducts = async () => {
        setLoading(true);
        try {
            const res = await fetch('http://localhost:5000/api/products');
            const data = await res.json();
            setProducts(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchProducts(); }, []);

    const flash = (msg: string) => { setMessage(msg); setTimeout(() => setMessage(''), 3000); };

    const handleDelete = async (id: string) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await fetch(`http://localhost:5000/api/products/${id}`, { method: 'DELETE' });
            setProducts(prev => prev.filter(p => p.id !== id));
            flash('Product deleted.');
        } catch {
            flash('Failed to delete.');
        }
    };

    const startEdit = (product: Product) => {
        setEditId(product.id);
        setEditData({ name: product.name, price: product.price, category: product.category, image: product.image });
    };

    const saveEdit = async (id: string) => {
        try {
            const res = await fetch(`http://localhost:5000/api/products/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editData),
            });
            if (!res.ok) throw new Error('Failed to update');
            const updated = await res.json();
            setProducts(prev => prev.map(p => p.id === id ? updated : p));
            setEditId(null);
            flash('Product updated!');
        } catch {
            flash('Failed to update.');
        }
    };

    if (!user || user.role !== 'admin') return <Navigate to="/auth" />;

    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const res = await fetch('http://localhost:5000/api/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: addName, price: addPrice, category: addCategory, image: addImage }),
            });
            if (!res.ok) throw new Error('Failed to add');
            const newProd = await res.json();
            setProducts(prev => [newProd, ...prev]);
            setAddName(''); setAddPrice(''); setAddImage('');
            setShowAdd(false);
            flash('Product added!');
        } catch {
            flash('Failed to add product.');
        }
    };

    const inputStyle: React.CSSProperties = {
        width: '100%',
        padding: '8px 12px',
        borderRadius: '8px',
        border: '1.5px solid rgba(141,110,99,0.25)',
        fontSize: '0.95rem',
        outline: 'none',
        background: '#faf8f5',
    };

    const tdStyle: React.CSSProperties = {
        padding: '12px 14px',
        verticalAlign: 'middle',
        borderBottom: '1px solid rgba(141,110,99,0.12)',
        fontSize: '0.95rem',
    };

    return (
        <div className="container" style={{ padding: '60px 20px', maxWidth: '1100px', margin: '0 auto' }}>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '30px', flexWrap: 'wrap', gap: '16px' }}>
                <h1 style={{ fontSize: '2.2rem' }}>Admin Panel</h1>
                <button
                    className="btn-primary"
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', width: 'auto', padding: '12px 24px' }}
                    onClick={() => setShowAdd(!showAdd)}
                >
                    <Plus size={18} />
                    Add Product
                </button>
            </div>

            {message && (
                <div style={{
                    padding: '12px 20px', borderRadius: '10px', marginBottom: '20px',
                    backgroundColor: message.includes('deleted') || message.includes('updated') || message.includes('added') ? '#e8f5e9' : '#ffebee',
                    color: message.includes('deleted') || message.includes('updated') || message.includes('added') ? '#2e7d32' : '#c62828',
                    fontWeight: 600,
                }}>
                    {message}
                </div>
            )}

            {showAdd && (
                <div style={{ backgroundColor: '#fff', borderRadius: '16px', padding: '30px', boxShadow: 'var(--shadow-md)', marginBottom: '30px' }}>
                    <h2 style={{ marginBottom: '20px', fontSize: '1.4rem' }}>New Product</h2>
                    <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>Name</label>
                            <input style={inputStyle} value={addName} onChange={e => setAddName(e.target.value)} required placeholder="Product name" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>Price ($)</label>
                            <input style={inputStyle} type="number" step="0.01" min="0" value={addPrice} onChange={e => setAddPrice(e.target.value)} required placeholder="0.00" />
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>Category</label>
                            <select style={inputStyle} value={addCategory} onChange={e => setAddCategory(e.target.value)}>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600, fontSize: '0.9rem' }}>Image URL (Unsplash)</label>
                            <input style={inputStyle} type="url" value={addImage} onChange={e => setAddImage(e.target.value)} placeholder="https://images.unsplash.com/…" />
                        </div>
                        <div style={{ gridColumn: '1 / -1', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                            <button type="button" onClick={() => setShowAdd(false)} style={{ padding: '10px 20px', borderRadius: '8px', border: '1px solid rgba(141,110,99,0.3)', background: 'transparent', cursor: 'pointer' }}>Cancel</button>
                            <button type="submit" className="btn-primary" style={{ width: 'auto', padding: '10px 28px' }}>Add</button>
                        </div>
                    </form>
                </div>
            )}

            <div style={{ backgroundColor: '#fff', borderRadius: '16px', boxShadow: 'var(--shadow-md)', overflow: 'hidden' }}>
                <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(141,110,99,0.12)' }}>
                    <h2 style={{ fontSize: '1.2rem', margin: 0 }}>All Products ({products.length})</h2>
                </div>
                {loading ? (
                    <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading products…</p>
                ) : (
                    <div style={{ overflowX: 'auto' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead>
                                <tr style={{ backgroundColor: 'var(--bg-main)' }}>
                                    {['Image', 'Name', 'Price', 'Category', 'Actions'].map(h => (
                                        <th key={h} style={{ ...tdStyle, fontWeight: 700, fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)' }}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(product => (
                                    <tr key={product.id} style={{ transition: 'background 0.15s' }}
                                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#faf8f5')}
                                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}>

                                        <td style={tdStyle}>
                                            <img
                                                src={editId === product.id ? (editData.image || product.image) : product.image}
                                                alt={product.name}
                                                style={{ width: '56px', height: '56px', objectFit: 'cover', borderRadius: '8px' }}
                                                onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1551106652-a5bcf4b29ce6?auto=format&fit=crop&q=80&w=200'; }}
                                            />
                                        </td>

                                        <td style={tdStyle}>
                                            {editId === product.id ? (
                                                <input style={{ ...inputStyle, width: '200px' }} value={editData.name || ''} onChange={e => setEditData(d => ({ ...d, name: e.target.value }))} />
                                            ) : <span style={{ fontWeight: 600 }}>{product.name}</span>}
                                        </td>

                                        <td style={tdStyle}>
                                            {editId === product.id ? (
                                                <input style={{ ...inputStyle, width: '90px' }} type="number" step="0.01" min="0" value={editData.price ?? product.price} onChange={e => setEditData(d => ({ ...d, price: Number(e.target.value) }))} />
                                            ) : <span style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>${product.price.toFixed(2)}</span>}
                                        </td>

                                        <td style={tdStyle}>
                                            {editId === product.id ? (
                                                <select style={{ ...inputStyle, width: '130px' }} value={editData.category || product.category} onChange={e => setEditData(d => ({ ...d, category: e.target.value }))}>
                                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                                </select>
                                            ) : (
                                                <span style={{ padding: '4px 10px', borderRadius: '20px', backgroundColor: 'var(--bg-main)', fontSize: '0.85rem', fontWeight: 600 }}>
                                                    {product.category}
                                                </span>
                                            )}
                                        </td>

                                        <td style={tdStyle}>
                                            {editId === product.id ? (
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <input style={{ ...inputStyle, width: '180px', fontSize: '0.8rem' }} placeholder="Image URL" value={editData.image || ''} onChange={e => setEditData(d => ({ ...d, image: e.target.value }))} />
                                                    <button onClick={() => saveEdit(product.id)} title="Save" style={{ background: '#e8f5e9', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: '#2e7d32' }}>
                                                        <Check size={18} />
                                                    </button>
                                                    <button onClick={() => setEditId(null)} title="Cancel" style={{ background: '#fafafa', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: 'var(--text-muted)' }}>
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <button onClick={() => startEdit(product)} title="Edit" style={{ background: '#fff8e1', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: '#f57f17' }}>
                                                        <Pencil size={18} />
                                                    </button>
                                                    <button onClick={() => handleDelete(product.id)} title="Delete" style={{ background: '#ffebee', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', color: '#c62828' }}>
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Admin;
