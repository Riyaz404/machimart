export type Product = {
  id: string
  name: string
  category: string
  price: number
  image: string
  tag?: string
}

export const PHONE_NUMBER = '9063877877'
export const WHATSAPP_NUMBER = `91${PHONE_NUMBER}`
export const FREE_DELIVERY_THRESHOLD = 999

export const products: Product[] = [
  { id: 'rohu', name: 'Rohu', category: 'Freshwater Fish', price: 220, image: '/fish/rohu.jpg', tag: 'Bestseller' },
  { id: 'katla', name: 'Katla', category: 'Freshwater Fish', price: 260, image: '/fish/katla.jpg' },
  { id: 'tilapia', name: 'Tilapia', category: 'Freshwater Fish', price: 180, image: '/fish/tilapia.jpg' },
  { id: 'bangda', name: 'Indian Mackerel', category: 'Sea Fish', price: 280, image: '/fish/indian-mackerel.jpg', tag: 'Fresh catch' },
  { id: 'vanjaram', name: 'Seer Fish', category: 'Premium Fish', price: 750, image: '/fish/seer-fish.jpg', tag: 'Premium' },
  { id: 'pomfret', name: 'Pomfret', category: 'Sea Fish', price: 650, image: '/fish/pomfret.jpg' },
  { id: 'prawns', name: 'Tiger Prawns', category: 'Prawns', price: 450, image: '/fish/tiger-prawns.jpg', tag: 'Popular' },
  { id: 'crab', name: 'Mud Crab', category: 'Crabs', price: 400, image: '/fish/mud-crab.jpg' },
  { id: 'sardines', name: 'Sardines', category: 'Sea Fish', price: 200, image: '/fish/sardines.jpg' },
  { id: 'salmon', name: 'Salmon', category: 'Premium Fish', price: 950, image: '/fish/salmon.jpg', tag: 'Premium' },
]

export const categories = [
  { name: 'Freshwater Fish', count: '12 varieties', imagePosition: '12% 52%' },
  { name: 'Sea Fish', count: '18 varieties', imagePosition: '42% 46%' },
  { name: 'Prawns', count: '8 varieties', imagePosition: '76% 82%' },
  { name: 'Crabs', count: '6 varieties', imagePosition: '92% 18%' },
  { name: 'Premium Fish', count: '9 varieties', imagePosition: '58% 12%' },
]
