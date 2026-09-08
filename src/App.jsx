import { Routes, Route } from 'react-router-dom'
import { ScrollToTop } from '@components/common/ScrollToTop'
import { Header } from '@components/layout/Header'
import { Footer } from '@components/layout/Footer'
import Home from '@pages/Home'
import About from '@pages/About'
import Academics from '@pages/Academics'
import Admissions from '@pages/Admissions'
import CampusLife from '@pages/CampusLife'
import Placements from '@pages/Placements'
import Research from '@pages/Research'
import Contact from '@pages/Contact'
import NotFound from '@pages/NotFound'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1" id="main-content">
        <ScrollToTop>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/campus-life" element={<CampusLife />} />
            <Route path="/placements" element={<Placements />} />
            <Route path="/research" element={<Research />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </ScrollToTop>
      </main>
      <Footer />
    </div>
  )
}

export default App