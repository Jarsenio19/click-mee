
import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './components/Landing'
import Yes from './components/Yes'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/yes" element={<Yes />} />
    </Routes>
  )
}

export default App
