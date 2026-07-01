function Navbar({ cartCount }) {
  return (
    <nav className="bg-pink-500 text-white p-4 flex justify-between items-center">

      <h1 className="text-2xl font-bold">
        Product Store
      </h1>

      <div className="bg-white text-pink-600 px-4 py-2 rounded-lg font-bold">
        Cart ({cartCount})
      </div>

    </nav>
  )
}

export default Navbar