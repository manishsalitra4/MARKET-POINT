import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom"
import './App.css'
import Signin from './components/signin'
import Signup from './components/signup'
// import Events from './components/events'
import QuestionnaireQuestions from "./components/QuestionnaireQuestions"
import EventCreation from "./components/EventCreation"

function App() {
  return (
    <Router>
      <div className="App">
        <h1>Market Point</h1>
        <nav>
          <NavLink to="/signup" className={({isActive}) => isActive ? 'active' : undefined}>Sign Up</NavLink>
          <NavLink to="/signin" className={({isActive}) => isActive ? 'active' : undefined}>Sign In</NavLink>
          <NavLink to="/events" className={({isActive}) => isActive ? 'active' : undefined}>Events</NavLink>
          <NavLink to="/QuestionnaireQuestions" className={({isActive}) => isActive ? 'active' : undefined}>Questionnaire</NavLink>

        </nav>
      </div>

      <div className="form-container">
        <Routes>
          <Route path="/events" element={<EventCreation />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/QuestionnaireQuestions" element={<QuestionnaireQuestions />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

