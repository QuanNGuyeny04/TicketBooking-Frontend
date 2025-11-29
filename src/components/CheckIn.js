import React, { useState } from 'react';
import { Container, Form, Button, Card, Alert } from 'react-bootstrap';
import axios from 'axios';

const CheckIn = () => {
    const [ticketId, setTicketId] = useState('');
    const [status, setStatus] = useState(null); // null, 'success', 'error'
    const [message, setMessage] = useState('');

    const handleCheckIn = (e) => {
        e.preventDefault();
        setStatus(null);
        
        axios.post(`http://localhost:8081/api/tickets/checkin/${ticketId}`)
            .then(res => {
                setStatus('success');
                setMessage(res.data);
            })
            .catch(err => {
                setStatus('error');
                setMessage(err.response ? err.response.data : "Lỗi kết nối server!");
            });
    };

    return (
        <Container className="mt-5 d-flex justify-content-center">
            <Card style={{ width: '500px' }} className="shadow">
                <Card.Header className="bg-warning text-dark fw-bold text-center">
                    👮 SOÁT VÉ SỰ KIỆN
                </Card.Header>
                <Card.Body>
                    <Form onSubmit={handleCheckIn}>
                        <Form.Group className="mb-3">
                            <Form.Label>Nhập Mã Vé (Ticket ID)</Form.Label>
                            <Form.Control 
                                type="number" 
                                placeholder="Ví dụ: 123"
                                value={ticketId}
                                onChange={e => setTicketId(e.target.value)}
                                required autoFocus
                            />
                        </Form.Group>
                        <Button type="submit" variant="dark" className="w-100 py-2">KIỂM TRA NGAY</Button>
                    </Form>

                    {status === 'success' && (
                        <Alert variant="success" className="mt-4 text-center">
                            <h4>{message}</h4>
                        </Alert>
                    )}
                    
                    {status === 'error' && (
                        <Alert variant="danger" className="mt-4 text-center">
                            <h4>{message}</h4>
                        </Alert>
                    )}
                </Card.Body>
            </Card>
        </Container>
    );
};

export default CheckIn;