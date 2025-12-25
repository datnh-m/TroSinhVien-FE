// src/contexts/AuthContext.tsx
import { createContext, useContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';
import type { UserInfo } from '../types/UserInfo'
import instance from '../components/interceptor/axiosInstance';
import { UserService } from '../services/userService';

const AuthContext = createContext<any>(null);


export const AuthProvider = ({ children }: any) => {
    const [accessToken, setAccessToken] = useState<string | null>(null);
    const [refreshToken, setRefreshToken] = useState<string | null>(null);
    const [user, setUser] = useState<UserInfo | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const savedAccessToken = localStorage.getItem('accessToken');
        const savedRefreshToken = localStorage.getItem('refreshToken');



        const isValidJwt = (token: string) => {
            return /^[\w-]+\.[\w-]+\.[\w-]+$/.test(token);
        };

        if (savedAccessToken && savedAccessToken !== "undefined" && isValidJwt(savedAccessToken)) {
            try {
                const decoded: UserInfo = jwtDecode<UserInfo>(savedAccessToken);
                setAccessToken(savedAccessToken);
                setRefreshToken(savedRefreshToken);
                setUser(decoded);
            } catch (err) {
                localStorage.removeItem("accessToken");
                localStorage.removeItem("refreshToken");
            }
        } else {
            localStorage.removeItem("accessToken");
            localStorage.removeItem("refreshToken");
        }
    }, []);


    const login = async (accessToken: string, refreshToken: string) => {
        const decoded: UserInfo = jwtDecode<UserInfo>(accessToken);
        setAccessToken(accessToken);
        setRefreshToken(refreshToken);
        setUser(decoded);
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);

        // điều hướng
        if (decoded.role === 'Chủ trọ') {
            navigate('/', { state: { showPopup: true, popupType: 'success', popupMessage: 'Đăng nhập thành công!', popupSubMessage: 'Chào mừng bạn quay trở lại!' } });
        } else {
            navigate('/', { state: { showPopup: true, popupType: 'success', popupMessage: 'Đăng nhập thành công!', popupSubMessage: 'Chào mừng bạn quay trở lại!' } });
        }
    };

    useEffect(() => {
        const checkCurrentUser = async () => {
            try {
                if (accessToken) {
                    await UserService.getCurrentUser(); // test token validity
                }
            } catch (err: any) {
                if (err.response?.status === 401) {
                    console.warn("Token hết hạn hoặc không hợp lệ, tiến hành logout.");
                    logout(); // Gồm navigate('/login')
                }
            }
        };

        checkCurrentUser();
    }, [accessToken]);


    // Prevent access to login/register if already logged in
    useEffect(() => {
        if (accessToken && (window.location.pathname === '/login' || window.location.pathname === '/register')) {
            navigate('/', { replace: true });
        }
    }, [accessToken, navigate]);


    const logout = async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken');

            if (refreshToken) {
                await instance.post(`/Auth/revoke-token`, {
                    refreshToken: refreshToken
                });
            }
        } catch (error) {
            console.warn('Failed to revoke token, continue logout anyway.', error);
        } finally {
            // Xóa token và reset local state
            setAccessToken(null);
            setRefreshToken(null);
            setUser(null);
            localStorage.clear();
            navigate('/login');
        }
    };

    const isLoggedIn = !!accessToken;

    const hasRole = async (roles: string | string[]) =>
        user && (Array.isArray(roles) ? roles.includes(user.role) : user.role === roles);

    const hasPermission = async (permission: string) =>
        user?.permissions.includes(permission);

    return (
        <AuthContext.Provider value={{
            accessToken, refreshToken, user, isLoggedIn, hasRole, hasPermission, login, logout
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
