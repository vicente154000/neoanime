import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Explorar from './pages/Explorar.jsx'
import Detalles from './pages/Detalles.jsx'
import Profile from './pages/Profile.jsx'
import Error404 from './pages/Error404.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/anime" element={<Explorar />} />
        <Route path="/anime/:id" element={<Detalles />} />
        <Route path="/anime/profile" element={<Profile />} />
        <Route path="*" element={<Error404 />} />
      </Route>
    </Routes>
  )
}

