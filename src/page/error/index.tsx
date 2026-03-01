
import { useNavigate, useRouteError } from 'react-router';
import './error.css';

const Error = () => {
    const navigate = useNavigate();
    const error = useRouteError() as { statusText?: string; message?: string; };

    return (
        <div className="error-container">
            <div className="error-content">
                <h1 className="error-code">404</h1>
                <h2 className="error-title">Oops! Page Not Found</h2>
                <p className="error-message">
                    {error?.statusText || error?.message || 'The page you are looking for does not exist or has been deleted.'}
                </p>
                <button className="error-button" onClick={() => navigate('/')}>
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default Error;