import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Navigate } from 'react-router-dom';
import { Pencil, Trash2, Plus, X, Check, ShoppingBag, Users, Package } from 'lucide-react';
import type { CategoryDto, ProductDto, OrderDto, UserDto } from '../../api/types';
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
    const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'users'>('products');

    const [products, setProducts] = useState<ProductDto[]>([]);
    const [categories, setCategories] = useState<CategoryDto[]>([]);
    const [orders, setOrders] = useState<OrderDto[]>([]);
    const [usersList, setUsersList] = useState<UserDto[]>([]);
    const [loading, setLoading] = useState(true);

    const [editId, setEditId] = useState<number | null>(null);
    const [editData, setEditData] = useState<EditDraft>({ name: '', price: 0, image: '', categoryId: 0 });
    const [message, setMessage] = useState('');
    const [showAdd, setShowAdd] = useState(false);

    const [addName, setAddName] = useState('');
    const [addPrice, setAddPrice] = useState('');
    const [addCategoryId, setAddCategoryId] = useState<number | ''>('');
    const [addImage, setAddImage] = useState('');

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'products') {
                const [prodList, catList] = await Promise.all([api.getProducts(), api.getCategories()]);
                setProducts(prodList);
                setCategories(catList);
                if (catList.length > 0 && addCategoryId === '') setAddCategoryId(catList[0].id);
            } else if (activeTab === 'orders') {
                const orderList = await api.getAllOrders();
                setOrders(orderList);
            } else if (activeTab === 'users') {
                const uList = await api.getAllUsers();
                setUsersList(uList);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [activeTab]);

    const flash = (msg: string) => { setMessage(msg); setTimeout(() => setMessage(''), 3000); };

    if (!user || user.role !== 'admin') return <Navigate to="/auth" />;

    // Product Handlers
    const handleDelete = async (id: number) => {
        if (!window.confirm('Delete this product?')) return;
        try {
            await api.deleteProduct(id);
            setProducts(prev => prev.filter(p => p.id !== id));
            flash('Product deleted.');
        } catch { flash('Failed to delete.'); }
    };
    const startEdit = (product: ProductDto) => {
        setEditId(product.id);
        setEditData({
            name: product.name, price: product.price, image: product.image,
            categoryId: product.category?.id ?? categories[0]?.id ?? 0,
        });
    };
    const saveEdit = async (id: number) => {
        const original = products.find(p => p.id === id);
        if (!original) return;
        try {
            const updated = await api.updateProduct(id, {
                ...original,
                name: editData.name, price: editData.price, image: editData.image, categoryId: editData.categoryId,
                ingredientIds: original.ingredients.map(i => i.id)
            });
            setProducts(prev => prev.map(p => p.id === id ? updated : p));
            setEditId(null);
            flash('Product updated!');
        } catch { flash('Failed to update.'); }
    };
    const handleAdd = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const created = await api.createProduct({
                name: addName, price: Number(addPrice), image: addImage, categoryId: Number(addCategoryId), ingredientIds: [],
            });
            setProducts(prev => [created, ...prev]);
            setAddName(''); setAddPrice(''); setAddImage(''); setShowAdd(false);
            flash('Product added!');
        } catch { flash('Failed to add product.'); }
    };

    const tabStyle = (tab: string) => ({
        padding: '12px 24px', fontSize: '1rem', fontWeight: 600 as const, border: 'none',
        background: activeTab === tab ? 'var(--accent-primary)' : 'transparent',
        color: activeTab === tab ? '#fff' : 'var(--text-muted)',
        borderRadius: '8px', cursor: 'pointer' as const, transition: 'all 0.2s ease', display: 'flex', alignItems: 'center', gap: '8px'
    });

    return (
        <div className="admin-container" style={{ paddingBottom: '100px' }}>
            <div className="admin-header" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                <h1 className="admin-title" style={{ marginBottom: '20px' }}>Admin Dashboard</h1>
                <div style={{ display: 'flex', gap: '10px', background: 'var(--bg-main)', padding: '5px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)' }}>
                    <button onClick={() => setActiveTab('products')} style={tabStyle('products')}><ShoppingBag size={18} /> Products</button>
                    <button onClick={() => setActiveTab('orders')} style={tabStyle('orders')}><Package size={18} /> Orders</button>
                    <button onClick={() => setActiveTab('users')} style={tabStyle('users')}><Users size={18} /> Users</button>
                </div>
            </div>

            {message && <div className={`admin-alert ${message.includes('Failed') ? 'error' : 'success'}`}>{message}</div>}

            {activeTab === 'products' && (
                <>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '15px' }}>
                        <button className="btn-primary admin-btn-add" onClick={() => setShowAdd(!showAdd)}>
                            <Plus size={18} /> Add Product
                        </button>
                    </div>
                    {showAdd && (
                        <div className="admin-form-card" style={{ marginBottom: '30px' }}>
                            <h2 className="admin-form-title">New Product</h2>
                            <form onSubmit={handleAdd} className="admin-form-grid">
                                <div><label className="admin-form-label">Name</label><input className="admin-input" value={addName} onChange={e => setAddName(e.target.value)} required /></div>
                                <div><label className="admin-form-label">Price ($)</label><input className="admin-input" type="number" step="0.01" value={addPrice} onChange={e => setAddPrice(e.target.value)} required /></div>
                                <div><label className="admin-form-label">Category</label><select className="admin-input" value={addCategoryId} onChange={e => setAddCategoryId(Number(e.target.value))}>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
                                <div><label className="admin-form-label">Image URL</label><input className="admin-input" type="url" value={addImage} onChange={e => setAddImage(e.target.value)} /></div>
                                <div className="admin-form-actions"><button type="button" onClick={() => setShowAdd(false)} className="admin-btn-cancel">Cancel</button><button type="submit" className="btn-primary admin-btn-submit">Add</button></div>
                            </form>
                        </div>
                    )}
                    <div className="admin-table-card">
                        <div className="admin-table-header"><h2 className="admin-table-title">Products ({products.length})</h2></div>
                        {loading ? <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</p> : (
                            <table className="admin-table">
                                <thead><tr>{['Image', 'Name', 'Price', 'Category', 'Actions'].map(h => <th key={h}>{h}</th>)}</tr></thead>
                                <tbody>
                                    {products.map(product => (
                                        <tr key={product.id}>
                                            <td><img src={editId === product.id ? editData.image : product.image} alt="" className="admin-product-img" /></td>
                                            <td>{editId === product.id ? <input className="admin-input" value={editData.name} onChange={e => setEditData(d => ({ ...d, name: e.target.value }))} /> : <strong>{product.name}</strong>}</td>
                                            <td>{editId === product.id ? <input className="admin-input" type="number" step="0.01" value={editData.price} onChange={e => setEditData(d => ({ ...d, price: Number(e.target.value) }))} /> : <span style={{ color: 'var(--accent-primary)', fontWeight: 700 }}>${product.price.toFixed(2)}</span>}</td>
                                            <td>{editId === product.id ? <select className="admin-input" value={editData.categoryId} onChange={e => setEditData(d => ({ ...d, categoryId: Number(e.target.value) }))}>{categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</select> : <span className="admin-category-badge">{product.category?.name ?? '—'}</span>}</td>
                                            <td>
                                                {editId === product.id ? (
                                                    <div className="admin-action-group">
                                                        <input className="admin-input" placeholder="Image URL" value={editData.image} onChange={e => setEditData(d => ({ ...d, image: e.target.value }))} />
                                                        <button onClick={() => saveEdit(product.id)} className="admin-action-btn save"><Check size={18} /></button>
                                                        <button onClick={() => setEditId(null)} className="admin-action-btn cancel"><X size={18} /></button>
                                                    </div>
                                                ) : (
                                                    <div className="admin-action-group">
                                                        <button onClick={() => startEdit(product)} className="admin-action-btn edit"><Pencil size={18} /></button>
                                                        <button onClick={() => handleDelete(product.id)} className="admin-action-btn delete"><Trash2 size={18} /></button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                </>
            )}

            {activeTab === 'orders' && (
                <div className="admin-table-card">
                    <div className="admin-table-header"><h2 className="admin-table-title">Orders History ({orders.length})</h2></div>
                    {loading ? <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</p> : (
                        <table className="admin-table">
                            <thead><tr><th>Order ID</th><th>User ID</th><th>Date</th><th>Items</th><th>Delivery</th><th>Total</th><th>Payment</th></tr></thead>
                            <tbody>
                                {orders.slice().reverse().map(order => (
                                    <tr key={order.id}>
                                        <td style={{ fontWeight: 'bold' }}>#{String(order.id).padStart(5, '0')}</td>
                                        <td>{order.userId}</td>
                                        <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                                        <td>{order.items.map(i => `${i.product.name} (x${i.quantity})`).join(', ')}</td>
                                        <td>$5.00</td>
                                        <td style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>${order.total.toFixed(2)}</td>
                                        <td style={{ textTransform: 'capitalize' }}>{order.paymentMethod || 'Card'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}

            {activeTab === 'users' && (
                <div className="admin-table-card">
                    <div className="admin-table-header"><h2 className="admin-table-title">Registered Users ({usersList.length})</h2></div>
                    {loading ? <p style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading...</p> : (
                        <table className="admin-table">
                            <thead><tr><th>ID</th><th>Username</th><th>Email</th><th>Role</th><th>Registered</th></tr></thead>
                            <tbody>
                                {usersList.map(u => (
                                    <tr key={u.id}>
                                        <td>{u.id}</td>
                                        <td style={{ fontWeight: 'bold' }}>{u.username}</td>
                                        <td>{u.email}</td>
                                        <td><span className="admin-category-badge" style={{ background: u.role === 'admin' ? 'var(--heart-color)' : 'var(--accent-primary)', color: '#fff' }}>{u.role.toUpperCase()}</span></td>
                                        <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
};

export default Admin;
