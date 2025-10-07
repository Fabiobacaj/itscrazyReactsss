import React from "react";
import Inizio from "./lezioni/11-React-Router/v6/risultato";
import { BrowserRouter as Router, Link } from "react-router-dom";

const App = () => {
  return (
    <div className="App">
      <section className="container text-center my-3">
        <Router>
          <nav className="d-flex flex-row justify-content-center mx-auto gap-2">
            <Link to="/Home"> Home</Link>
            <Link to="/About"> About</Link>
            <Link to="/Profile"> Profile</Link>
          </nav>
          <Inizio />
        </Router>
      </section>
    </div>
  );
};
export default App;
