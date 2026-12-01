/**
 * MOCK DATA — Service categories and sample helpers.
 *
 * ServiceCategory { id, name, description, icon (lucide name), helpersNearby, avgResponseMin }
 * Helper { id, name, categoryId, rating, reviews, jobsDone, distanceMi, about, verified }
 */
export const serviceCategories = [
  { id: 'assembly', name: 'Furniture assembly', description: 'Beds, desks, shelves and flat-pack anything.', icon: 'Hammer', helpersNearby: 42, avgResponseMin: 12 },
  { id: 'moving', name: 'Moving help', description: 'Extra hands for loading, lifting and carrying.', icon: 'Truck', helpersNearby: 35, avgResponseMin: 18 },
  { id: 'yard', name: 'Yard work', description: 'Mowing, leaves, weeding and garden care.', icon: 'Sprout', helpersNearby: 28, avgResponseMin: 25 },
  { id: 'cleaning', name: 'Cleaning', description: 'Home, move-out and deep cleaning.', icon: 'Sparkles', helpersNearby: 51, avgResponseMin: 15 },
  { id: 'repairs', name: 'Home repairs', description: 'Small fixes, mounting, painting and more.', icon: 'Wrench', helpersNearby: 23, avgResponseMin: 30 },
  { id: 'delivery', name: 'Delivery & pickup', description: 'Pick up a couch, drop off a package.', icon: 'Package', helpersNearby: 39, avgResponseMin: 10 },
  { id: 'general', name: 'General assistance', description: 'Errands, setup, and everyday tasks.', icon: 'HandHelping', helpersNearby: 64, avgResponseMin: 14 },
]

const names = ['Jordan B.', 'Maria C.', 'Tyler H.', 'Aisha N.', 'Kevin O.', 'Rachel F.', 'Marcus J.', 'Elena P.', 'Sam W.', 'Nina R.', 'David L.', 'Jasmine T.', 'Carlos E.', 'Lauren M.']

export const helpers = serviceCategories.flatMap((cat, ci) =>
  [0, 1].map((k) => {
    const n = ci * 2 + k
    return {
      id: `h-${cat.id}-${k}`,
      name: names[n % names.length],
      categoryId: cat.id,
      rating: [4.9, 5.0, 4.8, 4.7][n % 4],
      reviews: 12 + ((n * 17) % 90),
      jobsDone: 20 + ((n * 23) % 150),
      distanceMi: Number((0.5 + ((n * 0.7) % 4)).toFixed(1)),
      about: `Neighbor who enjoys helping with ${cat.name.toLowerCase()}. Usually available evenings and weekends.`,
      verified: n % 3 !== 2,
    }
  }),
)
