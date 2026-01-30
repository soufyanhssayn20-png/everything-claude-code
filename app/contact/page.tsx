import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-cafe-brown">Contact Us</h1>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="cafe-card">
              <h2 className="text-2xl font-semibold mb-4 text-cafe-brown">Visit Us</h2>
              <div className="space-y-2">
                <p><strong>Address:</strong></p>
                <p>123 Coffee Street<br />Downtown District<br />City, State 12345</p>
                <p><strong>Hours:</strong></p>
                <p>Monday - Friday: 7:00 AM - 8:00 PM<br />Saturday - Sunday: 8:00 AM - 9:00 PM</p>
              </div>
            </div>

            <div className="cafe-card">
              <h2 className="text-2xl font-semibold mb-4 text-cafe-brown">Get In Touch</h2>
              <div className="space-y-2">
                <p><strong>Phone:</strong> (555) 123-4567</p>
                <p><strong>Email:</strong> hello@cafesnack.com</p>
                <p><strong>Follow Us:</strong></p>
                <p>@cafesnack on Instagram<br />@cafesnack on Facebook</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}