import { Routes, Route } from 'react-router-dom'
import { navLinks } from './data/navLinks'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import './index.css'
import './App.css'

// Temporary home, body comes later
function Home() {
  return (
    <section className="text-center">
      <h1 className="text-3xl font-extrabold text-slate-900 md:text-5xl">
        GROUP CONSTITUTION - 2026 CYCLE
      </h1>
      <h2 className="mt-3 text-xl font-semibold uppercase tracking-widest text-amber-600">
        Group Particulars
      </h2>
    </section>
  )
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
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          {navLinks
            .filter((link) => link.path !== '/')
            .map(({ path, title }) => (
              <Route key={path} path={path} element={<PagePlaceholder title={title} />} />
            ))}
        </Routes>
      </main>
      <Footer />
    </div>
  )
}