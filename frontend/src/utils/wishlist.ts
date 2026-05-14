const STORAGE_KEY = 'mipastry_wishlist';

type WishlistMap = Record<string, number[]>;

function readAll(): WishlistMap {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? (JSON.parse(raw) as WishlistMap) : {};
    } catch {
        return {};
    }
}

function writeAll(map: WishlistMap) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

export function getWishlist(email: string): number[] {
    return readAll()[email] ?? [];
}

export function isInWishlist(email: string, productId: number): boolean {
    return getWishlist(email).includes(productId);
}

export function toggleWishlist(email: string, productId: number): boolean {
    const all = readAll();
    const list = new Set(all[email] ?? []);
    const wasIn = list.has(productId);
    if (wasIn) list.delete(productId);
    else list.add(productId);
    all[email] = Array.from(list);
    writeAll(all);
    return !wasIn;
}
