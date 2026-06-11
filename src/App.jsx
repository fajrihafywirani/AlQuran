import { HashRouter, Route, Routes } from "react-router-dom"
import Navbar from "./components/Navbar"
import Content from "./components/Content"
import Dashboard from "./pages/Dashboard"
import DetailSurat from "./pages/DetailSurat"

function App() {
  return (
    <div className="d-flex">
      <HashRouter>
        <Navbar />
        <Content>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/surat/:id" element={<DetailSurat />} />
          </Routes>
        </Content>
      </HashRouter>
    </div>
  )
}

export default App
