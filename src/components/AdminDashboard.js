// src/components/AdminDashboard.js
import React, { useEffect, useState } from 'react';
import { Table, Button, Container, Modal, Form } from 'react-bootstrap';
import axios from 'axios';
import { Row, Col, Card as BootstrapCard } from 'react-bootstrap';

const AdminDashboard = () => {
    const [events, setEvents] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [stats, setStats] = useState({ totalEvents: 0, totalTicketsSold: 0, totalRevenue: 0 });

    const fetchStats = () => {
        axios.get('http://localhost:8081/api/stats')
            .then(res => setStats(res.data))
            .catch(err => console.error(err));
    };

    // State dữ liệu form
    const [formData, setFormData] = useState({
        title: '', venue: '', price: 0, capacity: 0, startTime: ''
    });

    // State lỗi validation
    const [errors, setErrors] = useState({});

    // Load dữ liệu từ Java
    const fetchEvents = () => {
        axios.get('http://localhost:8081/api/events')
            .then(res => setEvents(res.data))
            .catch(err => console.error(err));
    };
    useEffect(() => { 
        fetchEvents(); 
        fetchStats(); // Gọi thêm hàm này
    }, []);
    useEffect(() => { fetchEvents(); }, []);

    // --- PHẦN ĂN ĐIỂM CÂU 1b: VALIDATION JAVASCRIPT ---
    const validateForm = () => {
        let newErrors = {};
        let isValid = true;

        if (!formData.title.trim()) {
            newErrors.title = "Tên sự kiện không được để trống!";
            isValid = false;
        }
        if (formData.price < 0) {
            newErrors.price = "Giá vé phải lớn hơn hoặc bằng 0!";
            isValid = false;
        }
        if (!formData.startTime) {
            newErrors.startTime = "Vui lòng chọn thời gian!";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSave = () => {
        if (validateForm()) {
            const payLoad = { 
                ...formData,
                startTime: formData.startTime + ":00"
            };

            axios.post('http://localhost:8081/api/events', formData)
                .then(() => {
                    alert("Thêm thành công!");
                    setShowModal(false);
                    fetchEvents();
                    setFormData({ title: '', venue: '', price: 0, capacity: 0, startTime: '' });
                    setErrors({});
                })
                .catch(err => {
                    console.error("Chi tiết lỗi:", err); // In lỗi ra console để dễ soi
                    alert("Lỗi Server! Bạn hãy nhấn F12 -> Console để xem chi tiết.");
                });
        }
    };

    return (
        <Container className="mt-5">
            <div className="d-flex justify-content-between mb-3">
                <h2 className="text-primary">Quản Lý Sự Kiện (Admin)</h2>
                <Button variant="success" onClick={() => setShowModal(true)}>+ Thêm Mới</Button>
            </div>
            
            <h2 className="text-primary mb-4">Dashboard Quản Lý (Admin)</h2>

            {/* --- PHẦN THỐNG KÊ MỚI --- */}
            <Row className="mb-4">
                <Col md={4}>
                    <BootstrapCard className="text-white bg-primary mb-3">
                        <BootstrapCard.Body>
                            <BootstrapCard.Title>Tổng Sự Kiện</BootstrapCard.Title>
                            <h3>{stats.totalEvents}</h3>
                        </BootstrapCard.Body>
                    </BootstrapCard>
                </Col>
                <Col md={4}>
                    <BootstrapCard className="text-white bg-success mb-3">
                        <BootstrapCard.Body>
                            <BootstrapCard.Title>Vé Đã Bán</BootstrapCard.Title>
                            <h3>{stats.totalTicketsSold}</h3>
                        </BootstrapCard.Body>
                    </BootstrapCard>
                </Col>
                <Col md={4}>
                    <BootstrapCard className="text-white bg-warning mb-3">
                        <BootstrapCard.Body>
                            <BootstrapCard.Title>Doanh Thu</BootstrapCard.Title>
                            <h3>{Number(stats.totalRevenue).toLocaleString()} VNĐ</h3>
                        </BootstrapCard.Body>
                    </BootstrapCard>
                </Col>
            </Row>

            <Table striped bordered hover>
                <thead className="table-dark">
                    <tr>
                        <th>ID</th><th>Tên Sự Kiện</th><th>Giá Vé</th><th>Thời Gian</th>
                    </tr>
                </thead>
                <tbody>
                    {events.map(ev => (
                        <tr key={ev.id}>
                            <td>{ev.id}</td>
                            <td>{ev.title}</td>
                            <td className="text-danger fw-bold">{ev.price} đ</td>
                            <td>{ev.startTime}</td>
                        </tr>
                    ))}
                </tbody>
            </Table>

            {/* Modal Form */}
            <Modal show={showModal} onHide={() => setShowModal(false)}>
                <Modal.Header closeButton><Modal.Title>Thêm Sự Kiện</Modal.Title></Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3">
                            <Form.Label>Tên sự kiện</Form.Label>
                            <Form.Control type="text" 
                                value={formData.title}
                                onChange={e => setFormData({...formData, title: e.target.value})}
                                isInvalid={!!errors.title}
                            />
                            <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Giá vé</Form.Label>
                            <Form.Control type="number" 
                                value={formData.price}
                                onChange={e => setFormData({...formData, price: e.target.value})}
                                isInvalid={!!errors.price}
                            />
                            <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Thời gian</Form.Label>
                            <Form.Control type="datetime-local" 
                                value={formData.startTime}
                                onChange={e => setFormData({...formData, startTime: e.target.value})}
                                isInvalid={!!errors.startTime}
                            />
                            <Form.Control.Feedback type="invalid">{errors.startTime}</Form.Control.Feedback>
                        </Form.Group>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="primary" onClick={handleSave}>Lưu</Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};
export default AdminDashboard;