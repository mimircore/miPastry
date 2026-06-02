export interface IdName {
    id: number;
    name: string;
}

export interface UserDto {
    id: number;
    email: string;
    username: string;
    role: string;
    createdAt: string;
}

export interface CategoryDto {
    id: number;
    name: string;
    description?: string | null;
}

export interface IngredientDto {
    id: number;
    name: string;
    isAllergen: boolean;
}

export interface ProductDto {
    id: number;
    name: string;
    description?: string | null;
    price: number;
    image: string;
    likes: number;
    category: IdName | null;
    ingredients: IdName[];
}

export interface CreateProductDto {
    name: string;
    description?: string | null;
    price: number;
    image: string;
    categoryId: number;
    ingredientIds: number[];
}

export interface UpdateProductDto extends CreateProductDto {
    likes: number;
}

export interface OrderItemDto {
    id: number;
    product: IdName;
    quantity: number;
    unitPrice: number;
}

export type OrderStatus = 0 | 1 | 2 | 3 | 4;

export interface OrderDto {
    id: number;
    userId: number;
    createdAt: string;
    status: OrderStatus;
    total: number;
    promotionId: number | null;
    paymentMethod?: string;
    items: OrderItemDto[];
}

export interface CreateOrderItemDto {
    productId: number;
    quantity: number;
}

export interface CreateOrderDto {
    userId: number;
    promotionId?: number | null;
    paymentMethod?: string;
    items: CreateOrderItemDto[];
}
