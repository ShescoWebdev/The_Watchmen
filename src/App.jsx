import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import "./App.css";
import { navLinks } from './data/navLinks'
import Home from './pages/Home'
import Executives from './pages/Executives'
import Committee from './pages/Committee'
import Payments from './pages/Payments'
import Fines from './pages/Fines'
import Loans from './pages/Loans'
import Meetings from './pages/Meetings'

// Pages
const pages = {
  '/': Home,
  '/executives': Executives,
  '/committee': Committee,
  '/payments': Payments,
  '/fines': Fines,
  '/loans': Loans,
  '/meetings': Meetings,
}

// Temporary page, content comes later
function PagePlaceholder({ title }) {
  return (
    <section>
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-slate-500">Content coming soon.</p>
    </section>
  )
}

export default function App() {
  return (
    // Footer is sticky at the bottom of the viewport
    <div className="flex min-h-dvh flex-col bg-slate-50 text-slate-800">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10">
        <Routes>
          {navLinks.map(({ path, title }) => {
            const Page = pages[path]
            return (
              <Route
                key={path}
                path={path}
                element={Page ? <Page /> : <PagePlaceholder title={title} />}
              />
            )
          })}
        </Routes>
      </main>
      <Footer />
    </div>
  )
}