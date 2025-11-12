import { ShoppingCart } from 'lucide-react'

function CartWidget() {
  return (
    <div className="relative cursor-pointer hover:scale-110 transition-transform">
      <ShoppingCart size={28} />
      <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full px-1.5 py-0.5">
        3
      </span>
    </div>
  )
}

export default CartWidget
