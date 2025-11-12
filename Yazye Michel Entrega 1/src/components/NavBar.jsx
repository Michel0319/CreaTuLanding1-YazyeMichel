import CartWidget from './CartWidget'

function NavBar() {
  return (
    <nav className="bg-violet-700 text-white flex items-center justify-between px-6 py-4 shadow-lg">
      <h1 className="text-2xl font-bold tracking-wide">MaicolStore</h1>

      <ul className="flex gap-6 text-lg">
        <li className="hover:text-gray-200 cursor-pointer">Inicio</li>
        <li className="hover:text-gray-200 cursor-pointer">Productos</li>
        <li className="hover:text-gray-200 cursor-pointer">Ofertas</li>
        <li className="hover:text-gray-200 cursor-pointer">Contacto</li>
      </ul>

      <CartWidget />
    </nav>
  )
}

export default NavBar
