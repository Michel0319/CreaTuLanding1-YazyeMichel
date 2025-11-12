function ItemListContainer({ greeting }) {
  return (
    <section className="text-center mt-16">
      <h2 className="text-3xl font-semibold text-violet-400">{greeting}</h2>
      <p className="mt-4 text-gray-300 text-lg">
        Explorá lo último en hardware, periféricos y accesorios gamer ⚡
      </p>
    </section>
  )
}

export default ItemListContainer
