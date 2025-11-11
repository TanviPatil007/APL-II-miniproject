import React, { useContext } from 'react';
import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { UserContext } from '../context/UserContext';
import './Navbar.css';

const CustomNavbar = () => {
  const { user, setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <Navbar expand="lg" variant="dark" fixed="top" className="custom-navbar fixed-top">
      <Container>
        <Navbar.Brand as={Link} to="/">
          <img
            src="/images/logo.jfif"
            width="40"
            height="40"
            className="d-inline-block align-top"
            alt="DYPgram Logo"
          />{' '}
          <span className="ms-2 fw-bold">DYPCET</span>
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbar-nav" />
        <Navbar.Collapse id="navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>

            <NavDropdown title="Pages" id="nav-dropdown-pages">
              <NavDropdown.Item href="#about">About</NavDropdown.Item>
              <NavDropdown.Item href="#">Faculty</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link href="#">Campus</Nav.Link>
            {/* <Nav.Link href="#">Contacts</Nav.Link> */}

            {/* Show Notes link only when user is logged in */}
            {user && (
              <>
                <Nav.Link as={Link} to="/notes">Notes</Nav.Link>
                <Nav.Link as={Link} to="/groups">Groups</Nav.Link>
              </>
            )}

            {!user ? (
              <Nav.Link as={Link} to="/register">Signup</Nav.Link>
            ) : (
              <NavDropdown
                title={
                  <img
                    src="/images/profile-icon.png"
                    alt="Profile"
                    width="30"
                    height="30"
                    style={{ borderRadius: '50%' }}
                  />
                }
                id="nav-dropdown-profile"
              >
                <NavDropdown.Item as={Link} to="/profile">Profile</NavDropdown.Item>
                <NavDropdown.Item onClick={handleLogout}>Logout</NavDropdown.Item>
              </NavDropdown>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;
