import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Pencil, Trash2, Plus, X, Check } from 'lucide-react';
import type { CategoryDto, ProductDto } from '../../api/types';
import { api } from '../../api/client';
import './Admin.css';

interface EditDraft {
    name: string;
    price: number;
    image: string;
    categoryId: number;
}

const Admin = () => {
    const { user } = useAuth();
    const [products, setProducts] = useState<ProductDto[]>([]);
    const [categories, setCategories] = useState<CategoryDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [editId, setEditId] = useState<number | null>(null);
    const [editData, setEditData] = useState<EditDraft>({ name: '', price: 0, image: '', categoryId: 0 });
    const [message, setMessage] = useState('');
    const [showAdd, setShowAdd] = useState(false);

    const [addName, setAddName] = useState('');
    const [addPrice, setAddPrice] = useState('');
    const [addCategoryId, setAddCategoryId] = useState<number | ''>('');
    const [addImage, setAddImage] = useState('');

    const fetchAll = async () => {
        setLoading(true);
        try {
            const [prodList, catList] = await Promise.all([
                api.getProducts(),
                api.getCategories(),
            ]);
            setProducts(prodList);
            setCategories(catList);
            if (catList.length > 0 && addCategoryId === '') {
                setAddCategoryId(catList[0].id);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAll();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const flash = (msg: string) => { setMessage(msg); setTimeout(() => setMessage(''), 3000); };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await api.deleteProduct(id);
            setProducts(prev => prev.filter(p => p.id !== id));
            flash('Product deleted.');
        } catch {
            flash('Failed to delete.');
        }
    };

    const startEdit = (product: ProductDto) => {
        setEditId(product.id);
        setEditData({
            name: product.name,
            price: product.price,
            image: product.image,
            categoryId: product.category?.id ?? categories[0]?.id ?? 0,
        });
    };

    const saveEdit = async (id: number) => {
        const original = products.find(p => p.id === id);
        if (!original) return;
        try {
            const updated = await api.updateProduct(id, {
                name: editData.name,
                description: original.description,
                price: editData.price,
                image: editData.image,
                categoryId: editData.categoryId,
                likes: original.likes,
                ingredientIds: original.ingredients.map(i => i.id),
            });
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
        if (addCategoryId === '') {
            flash('Please pick a category.');
            return;
        }
        try {
            const created = await api.createProduct({
                name: addName,
                price: Number(addPrice),
                image: addImage,
                categoryId: Number(addCategoryId),
                ingredientIds: [],
            });
            setProducts(prev => [created, ...prev]);
            setAddName('');
            setAddPrice('');
            setAddImage('');
            setShowAdd(false);
            flash('Product added!');
        } catch {
            flash('Failed to add product.');
        }
    };

    const categoryName = (id: number) =>
        categories.find(c => c.id === id)?.name ?? '—';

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
                            <select className="admin-input" value={addCategoryId} onChange={e => setAddCategoryId(Number(e.target.value))}>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="admin-form-label">Image URL</label>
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
                                                src={editId === product.id ? editData.image : product.image}
                                                alt={product.name}
                                                className="admin-product-img"
                                                onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1551106652-a5bcf4b29ce6?auto=format&fit=crop&q=80&w=200'; }}
                                            />
                                        </td>

                                        <td>
                                            {editId === product.id ? (
                                                <input className="admin-input" style={{ width: '200px' }} value={editData.name} onChange={e => setEditData(d => ({ ...d, name: e.target.value }))} />
                                            ) : <span style={{ fontWeight: 600 }}>{product.name}</span>}
                                        </td>

                                        <td>
                                            {editId === product.id ? (
                                                <input className="admin-input" style={{ width: '90px' }} type="number" step="0.01" min="0" value={editData.price} onChange={e => setEditData(d => ({ ...d, price: Number(e.target.value) }))} />
                                            ) : <span style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>${product.price.toFixed(2)}</span>}
                                        </td>

                                        <td>
                                            {editId === product.id ? (
                                                <select className="admin-input" style={{ width: '150px' }} value={editData.categoryId} onChange={e => setEditData(d => ({ ...d, categoryId: Number(e.target.value) }))}>
                                                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                                </select>
                                            ) : (
                                                <span className="admin-category-badge">
                                                    {product.category?.name ?? categoryName(product.category?.id ?? 0)}
                                                </span>
                                            )}
                                        </td>

                                        <td>
                                            {editId === product.id ? (
                                                <div className="admin-action-group">
                                                    <input className="admin-input" style={{ width: '180px', fontSize: '0.8rem' }} placeholder="Image URL" value={editData.image} onChange={e => setEditData(d => ({ ...d, image: e.target.value }))} />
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
