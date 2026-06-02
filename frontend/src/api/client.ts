import type {
    CategoryDto,
    CreateOrderDto,
    CreateProductDto,
    OrderDto,
    ProductDto,
    UpdateProductDto,
    UserDto,
} from './types';

export const API_BASE = 'http://localhost:5130';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const userJson = localStorage.getItem('mipastry_user');
    let role = '';
    if (userJson) {
        try { role = JSON.parse(userJson).role; } catch { /* ignore */ }
    }

    const res = await fetch(`${API_BASE}${path}`, {
        headers: {
            'Content-Type': 'application/json',
            ...(role ? { 'X-User-Role': role } : {})
        },
        ...init,
    });

    if (!res.ok) {
        let message = `Request to ${path} failed with status ${res.status}`;
        try {
            const body = await res.json();
            message = body.error ?? body.message ?? body.title ?? message;
        } catch {
            /* */
        }
        throw new Error(message);
    }

    if (res.status === 204) return undefined as T;
    return (await res.json()) as T;
}

export const api = {
    login: (email: string, password: string) =>
        request<UserDto>('/api/auth/login', {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        }),

    register: (email: string, username: string, password: string) =>
        request<UserDto>('/api/auth/register', {
            method: 'POST',
            body: JSON.stringify({ email, username, password }),
        }),

    updateUser: (id: number, payload: { email: string; username: string; role: string }) =>
        request<UserDto>(`/api/user/${id}`, {
            method: 'PUT',
            body: JSON.stringify(payload),
        }),
    getAllUsers: () => request<UserDto[]>('/api/user/all'),

    getProducts: () => request<ProductDto[]>('/api/products'),
    toggleLikeProduct: (id: number, increment: boolean) => request<ProductDto>(`/api/products/${id}/like?increment=${increment}`, { method: 'POST', body: '{}' }),
    getProduct: (id: number) => request<ProductDto>(`/api/products/${id}`),
    createProduct: (dto: CreateProductDto) =>
        request<ProductDto>('/api/products', {
            method: 'POST',
            body: JSON.stringify(dto),
        }),
    updateProduct: (id: number, dto: UpdateProductDto) =>
        request<ProductDto>(`/api/products/${id}`, {
            method: 'PUT',
            body: JSON.stringify(dto),
        }),
    deleteProduct: (id: number) =>
        request<void>(`/api/products/${id}`, { method: 'DELETE' }),

    getCategories: () => request<CategoryDto[]>('/api/categories'),

    getOrdersByUser: (userId: number) =>
        request<OrderDto[]>(`/api/order/user/${userId}`),
    getAllOrders: () => request<OrderDto[]>('/api/order/all'),
    createOrder: (dto: CreateOrderDto) =>
        request<OrderDto>('/api/order', {
            method: 'POST',
            body: JSON.stringify(dto),
        }),
};
