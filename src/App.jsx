import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Linktree from './components/Linktree'
import MenuHeader from './components/MenuHeader'
import MenuPage from './components/MenuPage'
import MenuFooter from './components/MenuFooter'

function MenuLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-coffee-800 font-body">
      <MenuHeader />
      <main className="flex-1">
        <MenuPage />
      </main>
      <MenuFooter />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Linktree />} />
        <Route path="/menu" element={<MenuLayout />} />
        <Route path="*" element={<Linktree />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
