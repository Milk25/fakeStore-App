import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Navbar, Nav, Container } from "react-bootstrap";
import Home from "./components/Home";
import ProductList from "./components/ProductList";
import "./App.css";
import styles from "./components/intro.module.css";
import Gear from "./components/Gear";
import "./Gear.css";
import GearComponent from "./components/GearComponent";
import About from "./components/About";
import Contact from "./components/Contact";



function App() {
  return (
    <Router>
      {/* Navbar */}
      <Navbar bg="dark" variant="dark" expand="lg">
        <Container>
          <Navbar.Brand as={Link} to="/" style={{fontSize: "47px", fontFamily: "inherit"}}>
            🎣 Fishing App
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link as={Link} to="/" style={{fontSize: "23px", fontFamily: "cursive"}}>
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/about" style={{fontSize: "23px", fontFamily: "cursive"}}>About</Nav.Link>
              <Nav.Link as={Link} to="/contact" style={{fontSize: "23px", fontFamily: "cursive"}}>Contact</Nav.Link>
              <Nav.Link as={Link} to="/products" style={{fontSize: "23px", fontFamily: "cursive"}}>
                Products
              </Nav.Link>
              <Nav.Link as={Link} to="/gear" style={{fontSize: "23px", fontFamily: "cursive"}} />
            </Nav>
          </Navbar.Collapse>
    
        </Container>
      </Navbar>
     
      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="/gear" element={<Gear />} />
      </Routes>
    </Router>
  );
}

export default App;
