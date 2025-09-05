import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom"
import './App.css'
import Signin from './components/signin'
import Signup from './components/signup'

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Market Point</h1>
        <nav>
          <NavLink to="/signup" className={({isActive}) => isActive ? 'active' : undefined}>Sign Up</NavLink>
          <NavLink to="/signin" className={({isActive}) => isActive ? 'active' : undefined}>Sign In</NavLink>
        </nav>
      </div>

      <div className="form-container">
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

