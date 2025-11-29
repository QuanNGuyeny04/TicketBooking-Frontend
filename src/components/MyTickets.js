import React, { useEffect, useState } from 'react';
import { Container, Table, Badge, Alert } from 'react-bootstrap';
import axios from 'axios';

const MyTickets = () => {
    const [tickets, setTickets] = useState([]);
    
    const userString = localStorage.getItem('user');
    const user = userString ? JSON.parse(userString) : null;

    useEffect(() => {
        if (user) {
            // Gọi API lấy vé theo User ID
            axios.get(`http://localhost:8081/api/tickets/user/${user.id}`)
                .then(res => setTickets(res.data))
                .catch(err => console.error(err));
        }
    }, []);

    if (!user) return <Alert variant="warning" className="mt-5 text-center">Vui lòng đăng nhập để xem vé!</Alert>;

    return (
        <Container className="mt-5">
            <h2 className="text-center mb-4">Vé Của Tôi</h2>
            {tickets.length === 0 ? (
                <p className="text-center">Bạn chưa đặt vé nào.</p>
            ) : (
                <Table striped bordered hover>
                    <thead className="bg-success text-white">
                        <tr>
                            <th>Mã Vé</th>
                            <th>Sự Kiện</th>
                            <th>Thời Gian</th>
                            <th>Địa Điểm</th>
                            <th>Trạng Thái</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tickets.map(ticket => (
                            <tr key={ticket.id}>
                                <td>#{ticket.id}</td>
                                <td className="fw-bold">{ticket.event.title}</td>
                                <td>{ticket.event.startTime.replace('T', ' ')}</td>
                                <td>{ticket.event.venue}</td>
                                <td>
                                    <Badge bg="success">Đã thanh toán</Badge>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </Table>
            )}
        </Container>
    );
};

export default MyTickets;