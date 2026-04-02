import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout, reset } from '../slices/authSlice';

const LogoutPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(logout());
        dispatch(reset());
        navigate('/login');
    }, [dispatch, navigate]);

    return (
        <div className="min-h-screen bg-[#0a0c10] flex items-center justify-center">
            <div className="text-white text-xl">Logging out...</div>
        </div>
    );
};

export default LogoutPage;
