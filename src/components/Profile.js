import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import axios from 'axios';

const Profile = () => {
    const [user, setUser] = useState({ fullName: '', email: '', phone: '' });
    
    // Lấy user từ localStorage
    const localUser = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if(localUser) {
            setUser(localUser);
        }
    }, []);

    const handleUpdate = () => {
        axios.put(`http://localhost:8081/api/users/${localUser.id}`, user)
            .then(res => {
                alert("✅ Cập nhật thành công! Vui lòng đăng nhập lại để thấy thay đổi.");
                localStorage.setItem('user', JSON.stringify(res.data)); // Cập nhật luôn local
                window.location.reload(); // Tải lại trang
            })
            .catch(() => alert("❌ Lỗi cập nhật!"));
    };

    return (
        <Container className="mt-5 d-flex justify-content-center">
            <Card style={{ width: '500px' }} className="shadow">
                <Card.Header className="bg-info text-white fw-bold">👤 HỒ SƠ CÁ NHÂN</Card.Header>
                <Card.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control type="email" value={user.email} disabled className="bg-light" />
                            <Form.Text className="text-muted">Email không thể thay đổi.</Form.Text>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Họ và Tên</Form.Label>
                            <Form.Control type="text" value={user.fullName} 
                                onChange={e => setUser({...user, fullName: e.target.value})} />
                        </Form.Group>
                        <Form.Group className="mb-4">
                            <Form.Label>Số điện thoại</Form.Label>
                            <Form.Control type="text" value={user.phone} 
                                onChange={e => setUser({...user, phone: e.target.value})} />
                        </Form.Group>
                        <Button variant="info" className="w-100 text-white fw-bold" onClick={handleUpdate}>
                            LƯU THAY ĐỔI
                        </Button>
                    </Form>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default Profile;