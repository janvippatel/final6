import { Navbar, Nav, Form, FormControl, Button, Container, NavDropdown } from 'react-bootstrap';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { useAtom } from 'jotai';
import { searchHistoryAtom } from '@/store';
import { addToHistory } from '@/lib/userData';
import { removeToken } from '@/lib/authenticate';

export default function MainNav() {
  const router = useRouter();
  const [searchField, setSearchField] = useState('');
  const [searchHistory, setSearchHistory] = useAtom(searchHistoryAtom);
  const [isExpanded, setIsExpanded] = useState(false);
  const [userName, setUserName] = useState('');

  // ✅ Decode token on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('access_token');
      if (token) {
        try {
          const payload = JSON.parse(atob(token.split('.')[1]));
          setUserName(payload.userName);
          console.log("✅ Navbar userName:", payload.userName);
        } catch (err) {
          console.error("❌ Failed to decode token:", err);
        }
      }
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let queryString = `title=true`;
    if (searchField.trim()) queryString += `&q=${searchField}`;
    const updatedHistory = await addToHistory(queryString);
    setSearchHistory(updatedHistory);
    router.push(`/Artwork?${queryString}`);
    setIsExpanded(false);
  };

  const handleLinkClick = () => setIsExpanded(false);
  const toggleNavbar = () => setIsExpanded(!isExpanded);
  const logout = () => {
    removeToken();
    setUserName('');
    setIsExpanded(false);
    router.push('/login');
  };

  return (
    <Navbar className="fixed-top navbar-dark bg-primary" expand="lg" expanded={isExpanded}>
      <Container>
        <Navbar.Brand>Janvi Patel</Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" onClick={toggleNavbar} />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link href="/" passHref legacyBehavior>
              <Nav.Link active={router.pathname === "/"} onClick={handleLinkClick}>Home</Nav.Link>
            </Link>

            {userName && (
              <Link href="/search" passHref legacyBehavior>
                <Nav.Link active={router.pathname === "/search"} onClick={handleLinkClick}>Advanced Search</Nav.Link>
              </Link>
            )}
          </Nav>

          {userName && (
            <Form className="d-flex" onSubmit={handleSubmit}>
              <FormControl
                type="search"
                placeholder="Search"
                className="me-2"
                value={searchField}
                onChange={(e) => setSearchField(e.target.value)}
              />
              <Button type="submit" variant="outline-light">Search</Button>
            </Form>
          )}

          {!userName && (
            <Nav className="ms-auto">
              <Link href="/register" passHref legacyBehavior>
                <Nav.Link active={router.pathname === "/register"} onClick={handleLinkClick}>Register</Nav.Link>
              </Link>
              <Link href="/login" passHref legacyBehavior>
                <Nav.Link active={router.pathname === "/login"} onClick={handleLinkClick}>Login</Nav.Link>
              </Link>
            </Nav>
          )}

          {userName && (
            <Nav className="ms-auto">
              <NavDropdown title={userName} id="user-name-dropdown" align="end">
                <Link href="/favourites" passHref legacyBehavior>
                  <NavDropdown.Item onClick={handleLinkClick}>Favourites</NavDropdown.Item>
                </Link>
                <Link href="/history" passHref legacyBehavior>
                  <NavDropdown.Item onClick={handleLinkClick}>Search History</NavDropdown.Item>
                </Link>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
              </NavDropdown>
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
