import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import Contact from './components/Contact'

function App() {
    return (
        <div className="min-h-screen bg-primary-cream font-outfit text-primary-navy selection:bg-primary-gold selection:text-white">
            <Header />
            <main>
                <Hero />
                <Services />
                <Projects />
                <Contact />
            </main>

            <footer className="py-12 bg-primary-navy border-t border-white/5 text-center">
                <p className="text-white/40 text-sm">
                    © {new Date().getFullYear()} S.Nikam. All rights Reserved. Built with React & Node.js
                </p>
            </footer>
        </div>
    )
}

export default App
