import React from "react"
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header/Header";
import Work from "./components/Work/Work";
import About from "./components/About/About";
import Home from "./components/Home/Home";
import Clock from "./components/Clock/Clock";
import Profile from "./components/Profile/Profile";

function App() {
  return (<div>
          <Router>
              <Header />
              <Routes>
                <Route path= "/" element={<Home />}/>
                <Route path= "/profile" element={<Profile />}/>
                <Route path= "/work" element={<Work />}/>
                <Route path= "/about" element={<About />}/>
                <Route path="/clock" element={<Clock />} />
              </Routes>  
          </Router>
   </div>
  );
}

export default App;
