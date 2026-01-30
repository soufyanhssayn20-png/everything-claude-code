import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-cafe-brown text-cafe-cream shadow-lg">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold hover:text-cafe-light transition-colors">
            Café Snack
          </Link>

          <div className="space-x-6">
            <Link href="/" className="hover:text-cafe-light transition-colors">Home</Link>
            <Link href="/menu" className="hover:text-cafe-light transition-colors">Menu</Link>
            <Link href="/about" className="hover:text-cafe-light transition-colors">About</Link>
            <Link href="/contact" className="hover:text-cafe-light transition-colors">Contact</Link>
          </div>
        </div>
      </nav>
    </header>
  )
}