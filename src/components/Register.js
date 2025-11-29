import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
    const [formData, setFormData] = useState({
        fullName: '', email: '', password: '', phone: ''
    });
    const [error, setError] = useState('');
    const navigate = useNavigate(); // Dùng để chuyển trang

    const handleRegister = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8081/api/auth/register', formData)
            .then(() => {
                alert("Đăng ký thành công! Vui lòng đăng nhập.");
                navigate('/login'); // Chuyển sang trang Login
            })
            .catch(err => {
                setError("Đăng ký thất bại! Email có thể đã tồn tại.");
            });
    };

    return (
        <Container className="mt-5 d-flex justify-content-center">
            <Card style={{ width: '400px' }} className="shadow">
                <Card.Body>
                    <h3 className="text-center mb-4">Đăng Ký</h3>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form onSubmit={handleRegister}>
                        <Form.Group className="mb-3">
                            <Form.Label>Họ tên</Form.Label>
                            <Form.Control type="text" required 
                                onChange={e => setFormData({...formData, fullName: e.target.value})} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" required 
                                onChange={e => setFormData({...formData, email: e.target.value})} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Mật khẩu</Form.Label>
                            <Form.Control type="password" required 
                                onChange={e => setFormData({...formData, password: e.target.value})} />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Số điện thoại</Form.Label>
                            <Form.Control type="text" 
                                onChange={e => setFormData({...formData, phone: e.target.value})} />
                        </Form.Group>
                        <Button variant="primary" type="submit" className="w-100">Đăng Ký Ngay</Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default Register;