import { useState } from 'react'
import './App.css'
import {
 BrowserRouter,
 Routes,
 Route
}
from "react-router-dom";

function App() {
  const [count, setCount] = useState(0)

  return (
    <BrowserRouter>

<Routes>

<Route
 path="/login"
 element={<Login />}
/>

<Route
 path="/dashboard"
 element={
 <ProtectedRoute>
  <Dashboard />
 </ProtectedRoute>
 }
/>

<Route
 path="/workspaces"
 element={
 <ProtectedRoute>
  <Workspaces />
 </ProtectedRoute>
 }
/>

<Route
 path="/projects"
 element={
 <ProtectedRoute>
  <Projects />
 </ProtectedRoute>
 }
/>

<Route
 path="/tasks"
 element={
 <ProtectedRoute>
  <Tasks />
 </ProtectedRoute>
 }
/>

</Routes>

</BrowserRouter>
  )
}

export default App
