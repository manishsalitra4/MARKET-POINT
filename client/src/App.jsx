import { useEffect, useState } from "react"
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom"
import './App.css'
import Signin from './components/signin'
import Signup from './components/signup'
import Events from './components/events'
import EventCreation from "./components/EventCreation"
import Lots from "./components/Lots"
import InviteParticipants from "./components/InviteParticipants"

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [signOutError, setSignOutError] = useState("");

  useEffect(() => {
    let isMounted = true;

    fetch("/api/session")
      .then(async (response) => {
        if (!response.ok) return null;
        const result = await response.json();
        return result.user;
      })
      .then((user) => {
        if (isMounted && user) setCurrentUser(user);
      })
      .catch(() => {})
      .finally(() => {
        isMounted = false;
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const handleSignOut = async () => {
    setSignOutError("");
    try {
      const response = await fetch("/api/signout", { method: "DELETE" });
      if (!response.ok) throw new Error("Could not sign out.");
      setCurrentUser(null);
    } catch (error) {
      setSignOutError(error.message || "Could not sign out.");
    }
  };

  return (
    <Router>
      <div className="App">
        <h1>Market Point</h1>
        <nav>
          {currentUser ? (
            <>
              <span className="account-status">
                {currentUser.name} · {currentUser.role === "participant" ? "Participant" : "User"}
              </span>
              <button type="button" className="signout-btn" onClick={handleSignOut}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/signup" className={({isActive}) => isActive ? 'active' : undefined}>Sign Up</NavLink>
              <NavLink to="/signin" className={({isActive}) => isActive ? 'active' : undefined}>Sign In</NavLink>
            </>
          )}
          <NavLink to="/Events" className={({isActive}) => isActive ? 'active' : undefined}>Events</NavLink>
          <NavLink to="/EventCreation" className={({isActive}) => isActive ? 'active' : undefined}>EventCreation</NavLink>
        </nav>
      </div>
      {signOutError && <p className="auth-error" role="alert">{signOutError}</p>}

      <div className="form-container">
        <Routes>
          <Route path="/Events" element={<Events />} />
          <Route path="/signup" element={<Signup onAuthenticated={setCurrentUser} />} />
          <Route path="/signin" element={<Signin onAuthenticated={setCurrentUser} />} />
          <Route path="/EventCreation" element={<EventCreation />} />
          <Route path="/Lots" element={<Lots />} />
          <Route path="/InviteParticipants" element={<InviteParticipants />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App

