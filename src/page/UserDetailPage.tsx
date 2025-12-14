import { useNavigate, useParams } from 'react-router-dom';
import './UserDetailPage.css';
import { useEffect, useState } from 'react';

interface UserDetail {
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
        };
    };
    website: string;
    company: {
        name: string;
        catchPhrase: string;
        bs: string;
    };
}

const UserDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [user, setUser] = useState<UserDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchUserDetail();
    }, [id]);

    const fetchUserDetail = async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);

            if (!response.ok) {
                throw new Error('Failed to fetch users');
            }

            const data = await response.json();
            setUser(data);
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
    
    if (user === null) {
        return <div>ไม่พบผู้ใช้ที่ระบุ</div>;
    }

    return (
        <>
            <div className="detail-sections">
                <div className="detail-section">
                    <h3 className="section-title">📄Contact Information</h3>
                    <div className="info-grid">
                        <div className="info-item">
                            <span className="info-label">ID:</span>
                            <span className="info-value">{user.id}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Username:</span>
                            <span className="info-value">{user.username}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Name:</span>
                            <span className="info-value">{user.name}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Email:</span>
                            <span className="info-value">{user.email}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Phone:</span>
                            <span className="info-value">{user.phone}</span>
                        </div>
                        <div className="info-item">
                            <span className="info-label">Website:</span>
                            <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
                                {user.website}
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default UserDetailPage;