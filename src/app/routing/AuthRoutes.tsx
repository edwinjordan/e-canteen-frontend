import { Navigate, Route, Routes } from 'react-router-dom';
import RegistrationPage from '../modules/auth/Registration';
import ForgotPasswordPage from '../modules/auth/ForgotPassword';
import LoginPage from '../modules/auth/Login';
import { AuthLayout } from '../modules/auth/AuthLayout';

const AuthRoutes = () => (
	<Routes>
		<Route element={<AuthLayout />}>
			<Route path="login" element={<LoginPage />} />
			<Route path="registration" element={<RegistrationPage />} />
			<Route path="forgot-password" element={<ForgotPasswordPage />} />
			<Route index element={<LoginPage />} />
			<Route path="*" element={<Navigate to="/error/404" />} />
		</Route>
	</Routes>
);

export default AuthRoutes;
