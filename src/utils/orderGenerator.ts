export function generateOrderId(): string {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const random = Math.floor(Math.random() * 100000).toString().padStart(5, '0');

    return `ORD-${year}${month}${day}-${random}`;
}

export function calculateTax(subtotal: number, taxRate: number = 0.10): number {
    return subtotal * taxRate;
}

export function calculateTotal(subtotal: number, tax: number): number {
    return subtotal + tax;
}
