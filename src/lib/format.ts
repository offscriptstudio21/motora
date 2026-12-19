const inr = new Intl.NumberFormat('en-IN')

export const formatPrice = (n: number) => `₹${inr.format(n)}`
export const formatKm = (n: number) => `${inr.format(n)} km`
