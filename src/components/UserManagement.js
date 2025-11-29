import React, { useEffect, useState } from 'react';
import { Container, Table, Button } from 'react-bootstrap';
import axios from 'axios';

const UserManagement = () => {
    const [users, setUsers] = useState([]);

    const fetchUsers = () => {
        axios.get('http://localhost:8081/api/users')
            .then(res => setUsers(res.data))
            .catch(err => console.error(err));
    };

    useEffect(() => { fetchUsers(); }, []);

    const handleDelete = (id) => {
        if(window.confirm("Bạn chắc chắn muốn xóa user này?")) {
            axios.delete(`http://localhost:8081/api/users/${id}`)
                .then(() => { alert("Đã xóa!"); fetchUsers(); });
        }
    };

    return (
        <Container className="mt-5">
            <h2 className="mb-4">Quản Lý Người Dùng</h2>
            <Table striped bordered hover>
                <thead>
                    <tr><th>ID</th><th>Họ Tên</th><th>Email</th><th>Vai Trò</th><th>Hành Động</th></tr>
                </thead>
                <tbody>
                    {users.map(u => (
                        <tr key={u.id}>
                            <td>{u.id}</td><td>{u.fullName}</td><td>{u.email}</td><td>{u.role}</td>
                            <td>
                                <Button variant="danger" size="sm" onClick={() => handleDelete(u.id)}>Xóa</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </Container>
    );
};
export default UserManagement;