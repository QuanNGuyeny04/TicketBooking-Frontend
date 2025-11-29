import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Form, InputGroup } from 'react-bootstrap'; // Thêm Form, InputGroup
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const UserHome = () => {
    const [events, setEvents] = useState([]);
    const [searchTerm, setSearchTerm] = useState(''); // State lưu từ khóa tìm kiếm
    const navigate = useNavigate();

    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    useEffect(() => {
        fetchEvents();
    }, []);

    // Hàm gọi API (Có hỗ trợ tìm kiếm)
    const fetchEvents = (keyword = '') => {
        let url = 'http://localhost:8081/api/events';
        if (keyword) {
            url = `http://localhost:8081/api/events/search?keyword=${keyword}`;
        }
        
        axios.get(url)
            .then(res => setEvents(res.data))
            .catch(err => console.error(err));
    };

    // Xử lý khi bấm nút Tìm
    const handleSearch = (e) => {
        e.preventDefault();
        fetchEvents(searchTerm);
    };

    const handleBookTicket = (eventId) => { /*...Giữ nguyên code cũ...*/ };

    return (
        <Container className="py-5">
            <h2 className="text-center mb-4 fw-bold text-uppercase">Sự Kiện Nổi Bật</h2>

            {/* --- THANH TÌM KIẾM --- */}
            <Row className="justify-content-center mb-5">
                <Col md={6}>
                    <Form onSubmit={handleSearch}>
                        <InputGroup>
                            <Form.Control
                                placeholder="Tìm kiếm sự kiện..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <Button variant="primary" type="submit">Tìm Kiếm</Button>
                        </InputGroup>
                    </Form>
                </Col>
            </Row>

            {/* --- DANH SÁCH SỰ KIỆN --- */}
            <Row>
                {events.map(event => (
                    <Col md={4} key={event.id} className="mb-4">
                        <Card className="h-100 shadow border-0">
                            {/* ...Giữ nguyên phần hiển thị Card... */}
                            <div style={{height: '200px', backgroundColor: '#eee', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                                <span className="text-muted">Ảnh minh họa</span>
                            </div>
                            <Card.Body>
                                <Card.Title className="fw-bold">{event.title}</Card.Title>
                                <Card.Text>
                                    📍 {event.venue} <br/>
                                    ⏰ {event.startTime ? event.startTime.replace('T', ' ') : ''}
                                </Card.Text>
                                <h4 className="text-danger">{Number(event.price).toLocaleString()} đ</h4>
                                <Button variant="dark" className="w-100 mt-2" onClick={() => handleBookTicket(event.id)}>
                                    Đặt Vé Ngay
                                </Button>
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default UserHome;