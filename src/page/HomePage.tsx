import { useState, useEffect } from 'react';
import './HomePage.css';
import { useNavigate } from 'react-router-dom';

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    address: {
        street: string;
        suite: string;
        city: string;
        zibcode: string;
        geo: {
            lat: string;
            lng: string;
        } 
    }
    website: string;
    company: {
        name : string;
        catchPhrase: string;
        bs: string;
    }
}

const HomePage: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleUserClick = (UserId: number) => {
        navigate(`/user/${UserId}`);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`https://jsonplaceholder.typicode.com/users`);

            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }

            const data = await response.json();
            setUsers(data);
        }
        catch (err) {
            setError(err instanceof Error ? err.message : 'An error occcurred');
        } finally {
            setLoading(false);
        }
    };
    
    if (loading) {
        return <div className="loading-message">🚀 กำลังโหลดข้อมูลผู้ใช้...</div>;
    }

    if (error) {
        return <div className="error-message">❌ เกิดข้อผิดพลาดในการโหลด: {error}</div>;
    }

    return (
        <div className="user-list-container">
            <h1>Users List</h1>
            {users.length === 0 ? (
                <div className="no-data-message">ไม่พบข้อมูลผู้ใช้</div>
            ) : (
                users.map((user) => (
                    <div key={user.id} className="card-Student" onClick={() => handleUserClick(user.id)}>
                        <p><strong>No.</strong> {user.id}</p>
                        <p><strong>Username:</strong> {user.username}</p>
                    </div>
                ))
            )}
        </div>
    );
};

export default HomePage;