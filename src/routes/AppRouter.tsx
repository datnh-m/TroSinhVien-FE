import { Routes, Route, Outlet } from "react-router-dom";
import { useLocation, useNavigate } from "react-router-dom";
import RouteGuard from "../components/guard/RouteGuard";
import LayoutGuest from "../layouts/layoutGuest/LayoutGuest";
import HomePage from "../pages/home/HomePage";
import NotFoundPage from "../pages/NotFoundPage";
import SearchPage from "../pages/SearchPage";
import LoginPage from "../pages/login/LoginPage";
import Signup from "../pages/register/Signup";
import AboutUs from "../pages/about_Us/aboutUsPage";
import OTPVerification from "../pages/verify/otp-verification";
import VerifyEmailToken from "../pages/verify/VerifyEmailToken";
import BlogPage from "../pages/blogs/BlogPage";
import BlogDetailPage from "../pages/blogs/BlogData";
import ListRoom from "../pages/list-room-user/list-room";
import RentalDetail from "../pages/details/detail-room";
import RoomManagementPage from "../pages/room_management/RoomManagementPage";
import UserProfileView from "../pages/profile/profile-user";
import RoomForm from "../pages/room_management/create_room/RoomForm";
import SupportSeller from "../pages/supportSeller/support-seller";
import PaymentHistory from "../pages/payment-history/PaymentHistory";

function AppRouter() {
    return (
        <Routes>
            {/* Layout Guest - Nested Routes */}
            <Route
                element={
                    <RouteGuard layout={LayoutGuest} component={() => <Outlet />} />
                }
            >
                <Route path="/" element={<HomePage />} />
                <Route path="/detail" element={<SearchPage />} />
                <Route path="/about-us" element={<AboutUs />} />
                <Route path="/blog" element={<BlogPage />} />
                <Route path="/blog/:id" element={<BlogDetailPage />} />
                <Route path="/list-room" element={<ListRoom />} />
                <Route path="/list-room/:roomId" element={<RentalDetail />} />


            </Route>


            <Route
                element={
                    <RouteGuard layout={LayoutGuest} roles={["Chủ trọ", "Người thuê trọ"]} component={() => <Outlet />} />
                }
            >
                <Route path="/profile" element={<UserProfileView />} />
                <Route path="/room-management" element={<RoomManagementPage />} />
                <Route
                    path="/rooms/create"
                    element={<RoomForm />}
                />

                <Route path="/support-chat" element={<SupportSeller />} />
                <Route path="/payment-history" element={<PaymentHistory />} />
            </Route>

            <Route path="/Auth/verify-email" element={<VerifyEmailToken />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<Signup />} />

            <Route
                path="/otp-verification"
                element={<OTPVerificationWrapper />} />

            {/* Route mặc định hoặc 404 có thể thêm */}
            <Route path="/unauthorized" element={<NotFoundPage />} />
        </Routes>
    );
}

function OTPVerificationWrapper() {
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email || "";

    if (!email) {
        navigate("/register");
        return null;
    }

    return (
        <OTPVerification
            email={email}
            onVerificationSuccess={() => navigate("/login")}
        />
    );
}

export default AppRouter;