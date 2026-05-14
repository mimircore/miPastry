import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Pencil, Trash2, Plus, X, Check } from 'lucide-react';
import type { Product } from '../../context/CartContext';
import './Admin.css';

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
            const res = await fetch('http://localhost:5130/api/products');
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
            await fetch(`http://localhost:5130/api/products/${id}`, { method: 'DELETE' });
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
            const res = await fetch(`http://localhost:5130/api/products/${id}`, {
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
            const res = await fetch('http://localhost:5130/api/products', {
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

    return (
        <div className="admin-container">

            <div className="admin-header">
                <h1 className="admin-title">Admin Panel</h1>
                <button
                    className="btn-primary admin-btn-add"
                    onClick={() => setShowAdd(!showAdd)}
                >
                    <Plus size={18} />
                    Add Product
                </button>
            </div>

            {message && (
                <div className={`admin-alert ${message.includes('deleted') || message.includes('updated') || message.includes('added') ? 'success' : 'error'}`}>
                    {message}
                </div>
            )}

            {showAdd && (
                <div className="admin-form-card">
                    <h2 className="admin-form-title">New Product</h2>
                    <form onSubmit={handleAdd} className="admin-form-grid">
                        <div>
                            <label className="admin-form-label">Name</label>
                            <input className="admin-input" value={addName} onChange={e => setAddName(e.target.value)} required placeholder="Product name" />
                        </div>
                        <div>
                            <label className="admin-form-label">Price ($)</label>
                            <input className="admin-input" type="number" step="0.01" min="0" value={addPrice} onChange={e => setAddPrice(e.target.value)} required placeholder="0.00" />
                        </div>
                        <div>
                            <label className="admin-form-label">Category</label>
                            <select className="admin-input" value={addCategory} onChange={e => setAddCategory(e.target.value)}>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="admin-form-label">Image URL (Unsplash)</label>
                            <input className="admin-input" type="url" value={addImage} onChange={e => setAddImage(e.target.value)} placeholder="https://images.unsplash.com/…" />
                        </div>
                        <div className="admin-form-actions">
                            <button type="button" onClick={() => setShowAdd(false)} className="admin-btn-cancel">Cancel</button>
                            <button type="submit" className="btn-primary admin-btn-submit">Add</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="admin-table-card">
                <div className="admin-table-header">
                    <h2 className="admin-table-title">All Products ({products.length})</h2>
                </div>
                {loading ? (
                    <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading products…</p>
                ) : (
                    <div className="admin-table-wrapper">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    {['Image', 'Name', 'Price', 'Category', 'Actions'].map(h => (
                                        <th key={h}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {products.map(product => (
                                    <tr key={product.id}>

                                        <td>
                                            <img
                                                src={editId === product.id ? (editData.image || product.image) : product.image}
                                                alt={product.name}
                                                className="admin-product-img"
                                                onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1551106652-a5bcf4b29ce6?auto=format&fit=crop&q=80&w=200'; }}
                                            />
                                        </td>

                                        <td>
                                            {editId === product.id ? (
                                                <input className="admin-input" style={{ width: '200px' }} value={editData.name || ''} onChange={e => setEditData(d => ({ ...d, name: e.target.value }))} />
                                            ) : <span style={{ fontWeight: 600 }}>{product.name}</span>}
                                        </td>

                                        <td>
                                            {editId === product.id ? (
                                                <input className="admin-input" style={{ width: '90px' }} type="number" step="0.01" min="0" value={editData.price ?? product.price} onChange={e => setEditData(d => ({ ...d, price: Number(e.target.value) }))} />
                                            ) : <span style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>${product.price.toFixed(2)}</span>}
                                        </td>

                                        <td>
                                            {editId === product.id ? (
                                                <select className="admin-input" style={{ width: '130px' }} value={editData.category || product.category} onChange={e => setEditData(d => ({ ...d, category: e.target.value }))}>
                                                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                                </select>
                                            ) : (
                                                <span className="admin-category-badge">
                                                    {product.category}
                                                </span>
                                            )}
                                        </td>

                                        <td>
                                            {editId === product.id ? (
                                                <div className="admin-action-group">
                                                    <input className="admin-input" style={{ width: '180px', fontSize: '0.8rem' }} placeholder="Image URL" value={editData.image || ''} onChange={e => setEditData(d => ({ ...d, image: e.target.value }))} />
                                                    <button onClick={() => saveEdit(product.id)} title="Save" className="admin-action-btn save">
                                                        <Check size={18} />
                                                    </button>
                                                    <button onClick={() => setEditId(null)} title="Cancel" className="admin-action-btn cancel">
                                                        <X size={18} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <div className="admin-action-group">
                                                    <button onClick={() => startEdit(product)} title="Edit" className="admin-action-btn edit">
                                                        <Pencil size={18} />
                                                    </button>
                                                    <button onClick={() => handleDelete(product.id)} title="Delete" className="admin-action-btn delete">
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
