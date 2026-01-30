export default function Footer() {
  return (
    <footer className="bg-cafe-dark text-cafe-cream py-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4">Café Snack</h3>
            <p className="text-cafe-light">
              Your favorite spot for delicious snacks and great coffee.
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Hours</h3>
            <p className="text-cafe-light">
              Mon-Fri: 7AM-8PM<br />
              Sat-Sun: 8AM-9PM
            </p>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4">Contact</h3>
            <p className="text-cafe-light">
              123 Coffee Street<br />
              (555) 123-4567<br />
              hello@cafesnack.com
            </p>
          </div>
        </div>

        <div className="border-t border-cafe-brown mt-8 pt-8 text-center">
          <p className="text-cafe-light">
            © 2024 Café Snack. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}