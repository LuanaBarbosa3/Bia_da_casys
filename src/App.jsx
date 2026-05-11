import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import OrderForm from './components/OrderForm'
import FloatingWhatsApp from './components/FloatingWhatsApp'

function App() {
  return (
    <div className="app-container">
      <Header />
      <main>
        <Hero />
        <OrderForm />
      </main>
      <FloatingWhatsApp />
    </div>
  )
}

export default App
