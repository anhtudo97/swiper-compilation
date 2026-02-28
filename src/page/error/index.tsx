
import { useNavigate, useRouteError } from 'react-router';
import './error.css';

const Error = () => {
    const navigate = useNavigate();
    const error = useRouteError() as { statusText?: string; message?: string; };

    return (
        <div className="error-container">
            <div className="error-content">
                <h1 className="error-code">404</h1>
                <h2 className="error-title">Oops! Trang không tồn tại</h2>
                <p className="error-message">
                    {error?.statusText || error?.message || 'Trang bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.'}
                </p>
                <button className="error-button" onClick={() => navigate('/')}>
                    Quay về trang chủ
                </button>
            </div>
        </div>
    );
};

export default Error;