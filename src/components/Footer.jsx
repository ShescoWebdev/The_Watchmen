import React from 'react'

function Footer() {
  return (
    <div>
      <footer className="bg-slate-900 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-slate-400">
            &copy; {new Date().getFullYear()} The Watchmen. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Footer
