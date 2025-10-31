"use client";
import Link from "next/link";
import "bootstrap/dist/css/bootstrap.min.css";
import { Navbar, Nav, Container } from "react-bootstrap";

export default function Header() {
  return (
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 p-3">
        <Container fluid className="m-1">
          <Navbar.Brand href="#">Welcome to the Admin Dashboard</Navbar.Brand>
          <Navbar.Toggle aria-controls="main-navbar" />
          <Navbar.Collapse id="main-navbar">
            <Nav className="ms-auto">
              <Nav.Link href="#">Home</Nav.Link>
              <Nav.Link href="#">Settings</Nav.Link>
              <Nav.Link href="#">Profile</Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

  );
}
