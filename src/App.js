import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';

// Import components - Đảm bảo tên file chính xác (Case Sensitive)
import AdminDashboard from './components/AdminDashboard';
import UserHome from './components/UserHome';
import Login from './components/Login';
import Register from './components/Register';
import MyTickets from './components/MyTickets';
import UserManagement from './components/UserManagement';
import CheckIn from './components/CheckIn';
import Profile from './components/Profile';

function App() {
  // Load user từ localStorage
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    window.location.href = '/login'; 
  };

  return (
    <Router>
      <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm sticky-top">
        <Container>
          <Navbar.Brand as={Link} to="/" style={{ fontWeight: 'bold', fontSize: '1.5rem' }}>
            🎟️ TicketBooking
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={Link} to="/" className="fw-semibold">Trang Chủ</Nav.Link>
              
              {/* Menu cho User */}
              {user && (
                 <>
                    <Nav.Link as={Link} to="/my-tickets">Vé Của Tôi</Nav.Link>
                    <Nav.Link as={Link} to="/profile">Hồ Sơ</Nav.Link>
                 </>
              )}

              {/* Menu cho Admin */}
              {user && user.role === 'ADMIN' && (
                <>
                  <Nav.Link as={Link} to="/admin" className="text-warning">QL Sự Kiện</Nav.Link>
                  <Nav.Link as={Link} to="/admin/users" className="text-warning">QL User</Nav.Link>
                  <Nav.Link as={Link} to="/admin/checkin" className="text-warning fw-bold">Soát Vé</Nav.Link>
                </>
              )}
            </Nav>

            <Nav className="align-items-center">
              {user ? (
                <>
                  <span className="text-white fw-bold me-3">
                    Xin chào, {user.fullName}
                  </span>
                  <Button variant="light" size="sm" className="fw-bold text-primary" onClick={handleLogout}>
                    Đăng Xuất
                  </Button>
                </>
              ) : (
                <>
                  <Nav.Link as={Link} to="/login" className="text-white fw-bold">Đăng Nhập</Nav.Link>
                  <Button as={Link} to="/register" variant="warning" size="sm" className="ms-2 fw-bold text-dark">
                    Đăng Ký
                  </Button>
                </>
              )}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <div className="container mt-4 mb-5">
        <Routes>
          <Route path="/" element={<UserHome />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UserManagement />} />
          <Route path="/admin/checkin" element={<CheckIn />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/my-tickets" element={<MyTickets />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </div>
      
      <footer className="bg-light text-center py-3 mt-auto border-top">
        <Container>
          <small className="text-muted">© 2025 TicketBooking App. All rights reserved.</small>
        </Container>
      </footer>
    </Router>
  );
}

export default App;