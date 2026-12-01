/**
 * MOCK DATA — Free items.
 * Shape mirrors what the future API / database should return, so swapping
 * to real data only requires changing services/api.js.
 *
 * FreeItem {
 *   id: string
 *   title: string
 *   description: string
 *   category: 'furniture' | 'electronics' | 'appliances' | 'home'
 *   image: string | null          // URL from photo storage
 *   location: { neighborhood: string, city: string, state: 'VA' }
 *   distanceMi: number            // computed server-side from user location
 *   postedAt: string              // ISO 8601
 *   status: 'available' | 'pending' | 'claimed'
 *   postedBy: { name: string, rating: number }
 * }
 */
import { unsplash } from '../lib/format'

const hoursAgo = (h) => new Date(Date.now() - h * 3600 * 1000).toISOString()

export const FREE_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'furniture', label: 'Furniture' },
  { id: 'electronics', label: 'Electronics' },
  { id: 'appliances', label: 'Appliances' },
  { id: 'home', label: 'Home & kitchen' },
]

export const freeItems = [
  {
    id: 'fi-001',
    title: 'Green velvet sofa',
    description: '3-seater in great shape. No pets, no smoke. You pick up.',
    category: 'furniture',
    image: unsplash('1555041469-a586c61ea9bc'),
    location: { neighborhood: 'The Fan', city: 'Richmond', state: 'VA' },
    distanceMi: 0.8,
    postedAt: hoursAgo(2),
    status: 'available',
    postedBy: { name: 'Megan R.', rating: 4.9 },
  },
  {
    id: 'fi-002',
    title: 'Queen bed with frame',
    description: 'Wood frame and headboard. Mattress not included.',
    category: 'furniture',
    image: unsplash('1505693416388-ac5ce068fe85'),
    location: { neighborhood: 'Clarendon', city: 'Arlington', state: 'VA' },
    distanceMi: 1.4,
    postedAt: hoursAgo(5),
    status: 'available',
    postedBy: { name: 'Daniel K.', rating: 5.0 },
  },
  {
    id: 'fi-003',
    title: 'Solid wood dining table',
    description: 'Seats six. A few scratches on top, very sturdy.',
    category: 'furniture',
    image: unsplash('1449247709967-d4461a6a6103'),
    location: { neighborhood: 'Old Town', city: 'Alexandria', state: 'VA' },
    distanceMi: 2.1,
    postedAt: hoursAgo(9),
    status: 'pending',
    postedBy: { name: 'Priya S.', rating: 4.8 },
  },
  {
    id: 'fi-004',
    title: 'Set of wooden chairs',
    description: 'Four matching chairs. Moving out this weekend.',
    category: 'furniture',
    image: unsplash('1503602642458-232111445657'),
    location: { neighborhood: 'Ghent', city: 'Norfolk', state: 'VA' },
    distanceMi: 1.1,
    postedAt: hoursAgo(20),
    status: 'available',
    postedBy: { name: 'Luis M.', rating: 4.7 },
  },
  {
    id: 'fi-005',
    title: '43" smart TV',
    description: 'Works perfectly. Remote and wall mount included.',
    category: 'electronics',
    image: unsplash('1593359677879-a4bb92f829d1'),
    location: { neighborhood: 'Carytown', city: 'Richmond', state: 'VA' },
    distanceMi: 1.9,
    postedAt: hoursAgo(30),
    status: 'available',
    postedBy: { name: 'Chris T.', rating: 4.9 },
  },
  {
    id: 'fi-006',
    title: 'Countertop microwave',
    description: '1000W, clean and working. Upgraded to a built-in.',
    category: 'appliances',
    image: unsplash('1574269909862-7e1d70bb8078'),
    location: { neighborhood: 'Downtown', city: 'Charlottesville', state: 'VA' },
    distanceMi: 3.2,
    postedAt: hoursAgo(44),
    status: 'available',
    postedBy: { name: 'Hannah L.', rating: 5.0 },
  },
  {
    id: 'fi-007',
    title: 'Mid-century armchair',
    description: 'Comfy reading chair. Fabric could use a cleaning.',
    category: 'furniture',
    image: unsplash('1567538096630-e0c55bd6374c'),
    location: { neighborhood: 'Mosaic', city: 'Fairfax', state: 'VA' },
    distanceMi: 2.6,
    postedAt: hoursAgo(52),
    status: 'claimed',
    postedBy: { name: 'Omar A.', rating: 4.6 },
  },
  {
    id: 'fi-008',
    title: 'Kitchen essentials box',
    description: 'Pots, pans, utensils and mugs. Great for a first apartment.',
    category: 'home',
    image: unsplash('1556911220-bff31c812dff'),
    location: { neighborhood: 'Short Pump', city: 'Henrico', state: 'VA' },
    distanceMi: 4.0,
    postedAt: hoursAgo(70),
    status: 'available',
    postedBy: { name: 'Grace W.', rating: 4.9 },
  },
  {
    id: 'fi-009',
    title: 'Writing desk',
    description: 'Compact desk with drawer. Fits small spaces.',
    category: 'furniture',
    image: unsplash('1518455027359-f3f8164ba6bd'),
    location: { neighborhood: 'Shockoe Bottom', city: 'Richmond', state: 'VA' },
    distanceMi: 1.2,
    postedAt: hoursAgo(80),
    status: 'available',
    postedBy: { name: 'Ben P.', rating: 4.8 },
  },
  {
    id: 'fi-010',
    title: 'Floor lamp',
    description: 'Warm light, adjustable arm. Bulb included.',
    category: 'home',
    image: unsplash('1507473885765-e6ed057f782c'),
    location: { neighborhood: 'Ballston', city: 'Arlington', state: 'VA' },
    distanceMi: 0.6,
    postedAt: hoursAgo(96),
    status: 'available',
    postedBy: { name: 'Sofia G.', rating: 5.0 },
  },
  {
    id: 'fi-011',
    title: 'Front-load washer',
    description: 'Works well, about 6 years old. Needs 2 people to move.',
    category: 'appliances',
    image: unsplash('1626806787461-102c1bfaaea1'),
    location: { neighborhood: 'Town Center', city: 'Virginia Beach', state: 'VA' },
    distanceMi: 5.3,
    postedAt: hoursAgo(120),
    status: 'pending',
    postedBy: { name: 'Mark D.', rating: 4.7 },
  },
  {
    id: 'fi-012',
    title: 'Bluetooth speaker',
    description: 'Good sound, holds a charge. Charging cable included.',
    category: 'electronics',
    image: unsplash('1608043152269-423dbba4e7e1'),
    location: { neighborhood: 'Del Ray', city: 'Alexandria', state: 'VA' },
    distanceMi: 2.4,
    postedAt: hoursAgo(140),
    status: 'available',
    postedBy: { name: 'Ana V.', rating: 4.9 },
  },
]
