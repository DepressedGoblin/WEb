import { Route, Routes } from 'react-router-dom'
import { Layout } from './Layout.jsx'
import Browse from './pages/Browse.jsx'
import Landing from './pages/Landing.jsx'
import SubmitPrototype from './pages/SubmitPrototype.jsx'
import './App.css'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/browse" element={<Browse />} />
        <Route path="/submit" element={<SubmitPrototype />} />
      </Route>
    </Routes>
  )
}
