import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-cafe-brown">About Us</h1>
          <div className="cafe-card">
            <h2 className="text-2xl font-semibold mb-4 text-cafe-brown">Welcome to Café Snack</h2>
            <p className="mb-4">
              Nestled in the heart of the city, Café Snack has been serving delicious snacks and beverages
              since 2010. Our cozy atmosphere and friendly staff make it the perfect place to relax and enjoy
              quality time with friends and family.
            </p>
            <p className="mb-4">
              We pride ourselves on using fresh, locally-sourced ingredients to create mouthwatering snacks
              that satisfy every craving. From our famous artisanal sandwiches to our decadent desserts,
              every item on our menu is crafted with care and passion.
            </p>
            <p>
              Whether you're looking for a quick bite or a leisurely afternoon treat, Café Snack is your
              go-to destination for exceptional food and warm hospitality.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}