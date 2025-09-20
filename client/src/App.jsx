import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom"
import './App.css'
import Signin from './components/signin'
import Signup from './components/signup'
import Events from './components/Events'
import EventCreation from "./components/EventCreation"
import Lots from "./components/Lots"
import InviteParticipants from "./components/InviteParticipants"
import EventSetup from "./components/EventSetup" 

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Market Point</h1>
        <nav>
          <NavLink to="/signup" className={({isActive}) => isActive ? 'active' : undefined}>Sign Up</NavLink>
          <NavLink to="/signin" className={({isActive}) => isActive ? 'active' : undefined}>Sign In</NavLink>
          <NavLink to="/Events" className={({isActive}) => isActive ? 'active' : undefined}>Events</NavLink>
          <NavLink to="/EventCreation" className={({isActive}) => isActive ? 'active' : undefined}>EventCreation</NavLink>
        </nav>
      </div>

      <div className="form-container">
        <Routes>
          <Route path="/Events" element={<Events />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/EventCreation" element={<EventCreation />} />
          <Route path="/Lots" element={<Lots />} />
          <Route path="/InviteParticipants" element={<InviteParticipants />} />
          <Route path="/EventSetup" element={<EventSetup />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

