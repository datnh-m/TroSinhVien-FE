import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
interface RouteGuardProps {
    component: React.ComponentType;  // Component cần bảo vệ
    roles?: string[];                // Role được phép truy cập
    permissions?: string[];          // Các permission yêu cầu
    layout?: React.ComponentType<{ children: React.ReactNode }>; // Layout nếu có
}


const RouteGuard = ({ component: Component, roles, permissions, layout: Layout }: RouteGuardProps) => {
    const { hasRole, hasPermission } = useAuth();


    if (Layout) {
        return (
            <Layout>
                <Component />
            </Layout>
        );
    }


    // Không có role phù hợp
    if (roles && !roles.some(role => hasRole(role))) {
        return <Navigate to="/unauthorized" replace />;
    }

    // Không đủ permission
    if (permissions && !permissions.every(permission => hasPermission(permission))) {
        return <Navigate to="/unauthorized" replace />;
    }


};

export default RouteGuard;
