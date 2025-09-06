export function formatVND(price: any) {
  return price.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
}
