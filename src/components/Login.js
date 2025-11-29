import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8081/api/auth/login', formData)
            .then(res => {
                alert("Đăng nhập thành công!");
                // Lưu thông tin user vào bộ nhớ trình duyệt
                localStorage.setItem('user', JSON.stringify(res.data));
                
                // Kiểm tra quyền: Nếu là ADMIN thì vào trang Admin, USER thì về Trang chủ
                if (res.data.role === 'ADMIN') {
                    window.location.href = '/admin';
                } else {
                    window.location.href = '/';
                }
            })
            .catch(err => {
                setError("Sai email hoặc mật khẩu!");
            });
    };

    return (
        <Container className="mt-5 d-flex justify-content-center">
            <Card style={{ width: '400px' }} className="shadow">
                <Card.Body>
                    <h3 className="text-center mb-4">Đăng Nhập</h3>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Form onSubmit={handleLogin}>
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
                        <Button variant="success" type="submit" className="w-100">Đăng Nhập</Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default Login;