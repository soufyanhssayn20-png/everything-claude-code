export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-cafe-brown to-cafe-dark text-cafe-cream py-20">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-5xl font-bold mb-6">Welcome to Café Snack</h1>
        <p className="text-xl mb-8 max-w-2xl mx-auto">
          Discover the perfect blend of delicious snacks, aromatic coffee, and cozy atmosphere.
          Your favorite spot for quality time and great taste.
        </p>
        <button className="cafe-button">
          Explore Our Menu
        </button>
      </div>
    </section>
  )
}