import React from 'react';
import { Link } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
    return (
        <div style={{ textAlign: 'center', padding: '2rem' }}>
            <h1>404 - Trang không tìm thấy</h1>
            <p>Xin lỗi, trang bạn yêu cầu không tồn tại.</p>
            <Link to="/">Quay về trang chủ</Link>
        </div>
    );
};

export default NotFoundPage;