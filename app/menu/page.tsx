import Header from '@/components/Header'
import Footer from '@/components/Footer'
import MenuItem from '@/components/MenuItem'

const menuItems = [
  {
    id: 1,
    name: "Artisanal Croissant",
    description: "Buttery, flaky pastry baked fresh daily",
    price: 4.50,
    category: "Pastries"
  },
  {
    id: 2,
    name: "Avocado Toast",
    description: "Smashed avocado on sourdough with cherry tomatoes",
    price: 8.95,
    category: "Breakfast"
  },
  {
    id: 3,
    name: "Cappuccino",
    description: "Espresso with steamed milk and foam",
    price: 4.25,
    category: "Beverages"
  },
  {
    id: 4,
    name: "Chocolate Chip Cookies",
    description: "Fresh-baked cookies with premium chocolate chips",
    price: 3.75,
    category: "Desserts"
  },
  {
    id: 5,
    name: "Turkey Club Sandwich",
    description: "Turkey, bacon, lettuce, tomato on toasted bread",
    price: 12.50,
    category: "Sandwiches"
  },
  {
    id: 6,
    name: "Matcha Latte",
    description: "Premium matcha powder with steamed milk",
    price: 5.25,
    category: "Beverages"
  }
]

export default function Menu() {
  const categories = [...new Set(menuItems.map(item => item.category))]

  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-center mb-8 text-cafe-brown">Our Menu</h1>

        {categories.map(category => (
          <div key={category} className="mb-12">
            <h2 className="text-3xl font-semibold mb-6 text-cafe-brown border-b-2 border-cafe-light pb-2">
              {category}
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems
                .filter(item => item.category === category)
                .map(item => (
                  <MenuItem key={item.id} item={item} />
                ))}
            </div>
          </div>
        ))}
      </main>
      <Footer />
    </div>
  )
}