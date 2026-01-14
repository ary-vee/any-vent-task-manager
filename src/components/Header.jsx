import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

/**
 * Header component with navigation links
 * Shows different links depending on whether a user is logged in
 * @returns {JSX.Element}
 */
export default function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <Navbar bg="light" expand="lg" className="shadow-sm">
      <Container>
        {/* Brand/logo */}
        <Navbar.Brand as={Link} to={user ? "/dashboard" : "/"}>
          ANY-VENT
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto flex-column flex-lg-row">
            {!user && (
              <>
                <Nav.Link as={Link} to="/" className="mb-2 mb-lg-0 me-lg-2">
                  Login
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/register"
                  className="mb-2 mb-lg-0 me-lg-2"
                >
                  Register
                </Nav.Link>
              </>
            )}

            {user && (
              <>
                <Nav.Link
                  as={Link}
                  to="/dashboard"
                  className="mb-2 mb-lg-0 me-lg-2"
                >
                  Dashboard
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/add"
                  className="mb-2 mb-lg-0 me-lg-2"
                >
                  Add Event
                </Nav.Link>
                <Nav.Link
                  as={Link}
                  to="/help"
                  className="mb-2 mb-lg-0 me-lg-2"
                >
                  Help
                </Nav.Link>
                <Button
                  variant="outline-danger"
                  onClick={handleLogout}
                  className="mt-2 mt-lg-0"
                >
                  Logout
                </Button>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
