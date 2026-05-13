import { Product } from '../types';

export const categories = [
'All',
'Apparel',
'Accessories',
'Home',
'Electronics'];


export const products: Product[] = [
{
  id: 'p1',
  name: 'Essential Cotton Crewneck',
  description:
  'A perfectly weighted cotton crewneck sweater. Ethically made from 100% organic cotton, featuring a relaxed fit that drapes beautifully. Perfect for layering or wearing on its own during transitional weather.',
  price: 85,
  category: 'Apparel',
  images: [
  'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.8,
  reviews: 124,
  isNew: true,
  isFeatured: true,
  sizes: ['XS', 'S', 'M', 'L', 'XL'],
  colors: [
  { name: 'Oatmeal', hex: '#E5DCC5' },
  { name: 'Charcoal', hex: '#333333' }]

},
{
  id: 'p2',
  name: 'Minimalist Leather Tote',
  description:
  'Handcrafted from full-grain vegetable-tanned leather. This spacious tote features an interior laptop sleeve, brass hardware, and reinforced handles. Ages beautifully with use.',
  price: 245,
  category: 'Accessories',
  images: [
  'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.9,
  reviews: 89,
  isFeatured: true,
  colors: [
  { name: 'Cognac', hex: '#8B4513' },
  { name: 'Black', hex: '#000000' }]

},
{
  id: 'p3',
  name: 'Ceramic Pour-Over Set',
  description:
  'Elevate your morning ritual with this handcrafted ceramic pour-over set. Includes a ribbed dripper and a matching 500ml carafe. Glazed in a matte speckled finish.',
  price: 68,
  category: 'Home',
  images: [
  'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.7,
  reviews: 56,
  isNew: true
},
{
  id: 'p4',
  name: 'Linen Blend Trousers',
  description:
  'Breathable, lightweight trousers perfect for warm weather. Features a high-rise waist, subtle pleat details, and a relaxed wide leg.',
  price: 110,
  category: 'Apparel',
  images: [
  'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1584370848010-d7fe6bc767ec?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.5,
  reviews: 42,
  sizes: ['24', '26', '28', '30', '32'],
  colors: [
  { name: 'Sand', hex: '#C2B2A4' },
  { name: 'Olive', hex: '#556B2F' }]

},
{
  id: 'p5',
  name: 'Wireless Over-Ear Headphones',
  description:
  'Premium active noise-canceling headphones with 30-hour battery life. Features custom-tuned 40mm drivers for rich, detailed sound and plush memory foam ear cushions.',
  price: 299,
  category: 'Electronics',
  images: [
  'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.8,
  reviews: 215,
  isFeatured: true,
  colors: [
  { name: 'Silver', hex: '#C0C0C0' },
  { name: 'Matte Black', hex: '#1A1A1A' }]

},
{
  id: 'p6',
  name: 'Textured Throw Blanket',
  description:
  'Woven from a blend of alpaca and merino wool, this throw adds warmth and texture to any space. Finished with hand-twisted fringe.',
  price: 145,
  category: 'Home',
  images: [
  'https://images.unsplash.com/photo-1580828369019-18a7391f0d24?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.9,
  reviews: 78,
  colors: [
  { name: 'Rust', hex: '#8B4000' },
  { name: 'Cream', hex: '#FFFDD0' }]

},
{
  id: 'p7',
  name: 'Everyday Canvas Sneakers',
  description:
  'A timeless silhouette updated with modern comfort. Features a cushioned insole, durable organic canvas upper, and natural rubber outsole.',
  price: 95,
  category: 'Apparel',
  images: [
  'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.6,
  reviews: 312,
  sizes: ['7', '8', '9', '10', '11', '12']
},
{
  id: 'p8',
  name: 'Matte Black Desk Lamp',
  description:
  'Architectural desk lamp with an adjustable arm and swiveling head. Provides focused task lighting with a sleek, minimalist profile.',
  price: 120,
  category: 'Home',
  images: [
  'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.7,
  reviews: 45
},
{
  id: 'p9',
  name: 'Classic Chronograph Watch',
  description:
  'A refined timepiece featuring a 40mm stainless steel case, domed sapphire crystal, and a genuine leather strap. Water-resistant to 50 meters.',
  price: 185,
  category: 'Accessories',
  images: [
  'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.8,
  reviews: 156,
  isFeatured: true
},
{
  id: 'p10',
  name: 'Ribbed Knit Beanie',
  description:
  'Stay warm in style with this chunky ribbed knit beanie. Made from a soft, itch-free merino wool blend.',
  price: 35,
  category: 'Accessories',
  images: [
  'https://images.unsplash.com/photo-1576871337622-98d48d1cf531?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.5,
  reviews: 89,
  colors: [
  { name: 'Mustard', hex: '#FFDB58' },
  { name: 'Navy', hex: '#000080' }]

},
{
  id: 'p11',
  name: 'Smart Home Speaker',
  description:
  'Compact smart speaker with room-filling sound. Features voice control, multi-room audio sync, and a minimalist fabric exterior.',
  price: 149,
  category: 'Electronics',
  images: [
  'https://images.unsplash.com/photo-1543512214-318c7553f230?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1589003071515-4a1a04188852?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.6,
  reviews: 432,
  isNew: true
},
{
  id: 'p12',
  name: 'Stoneware Dinner Plates (Set of 4)',
  description:
  'Durable stoneware plates with a subtle organic rim. Microwave and dishwasher safe. Perfect for everyday use or entertaining.',
  price: 85,
  category: 'Home',
  images: [
  'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?auto=format&fit=crop&q=80&w=1000',
  'https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?auto=format&fit=crop&q=80&w=1000'],

  rating: 4.9,
  reviews: 112
}];