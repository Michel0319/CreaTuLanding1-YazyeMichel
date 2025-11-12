import NavBar from './components/NavBar'
import ItemListContainer from './components/ItemListContainer'

function App() {
  return (
    <div className="bg-gray-950 min-h-screen text-white">
      <NavBar />
      <ItemListContainer greeting="🎮 ¡Bienvenido a MaicolStore! Tu universo gamer te espera 🔥" />
    </div>
  )
}

export default App
