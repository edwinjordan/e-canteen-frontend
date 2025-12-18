import { lazy, FC, Suspense } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import { MasterLayout } from '../../_metronic/layout/MasterLayout';
import TopBarProgress from 'react-topbar-progress-indicator';
import DashboardPage from '../modules/Dashboard';
import { getCSSVariableValue } from '../../_metronic/assets/ts/_utils';
import { WithChildren } from '../../_metronic/helpers';

const SuspensedView: FC<WithChildren> = ({ children }) => {
	const baseColor = getCSSVariableValue('--kt-primary');
	TopBarProgress.config({
		barColors: {
			'0': baseColor,
		},
		barThickness: 1,
		shadowBlur: 5,
	});
	return <Suspense fallback={<TopBarProgress />}>{children}</Suspense>;
};

const PrivateRoutes = () => {
	const MasterRoutes = lazy(() => import('./MasterRoutes'));
	const PlanningRoutes = lazy(() => import('./PlanningRoutes'));
	const MonitoringRoutes = lazy(() => import('./MonitoringRoutes'));
	const SettingRoutes = lazy(() => import('./SettingRoutes'));
	const AuditeManagementRoutes = lazy(
		() => import('./AuditManagementRoutes')
	);
	const ImplementationRoutes = lazy(() => import('./ImplementationRoutes'));
	const KasirRoutes = lazy(() => import('./KasirRoutes'));
	const LaporanRoutes = lazy(() => import('./LaporanRoutes'));
	const FCMTestPage = lazy(() => import('../modules/Helper/FCMTest/FCMTestPage'));

	return (
		<Routes>
			<Route element={<MasterLayout />}>
				<Route path="auth" element={<Navigate to="/dashboard" />} />
				<Route path="dashboard" element={<DashboardPage />} />

				{/* Master Routes */}
				<Route
					path="master/*"
					element={
						<SuspensedView>
							<MasterRoutes />
						</SuspensedView>
					}
				/>

				{/* Master Data Routes */}
				<Route
					path="master-data/*"
					element={
						<SuspensedView>
							<MasterRoutes />
						</SuspensedView>
					}
				/>

				{/* Planning Routes */}
				<Route
					path="planning/*"
					element={
						<SuspensedView>
							<PlanningRoutes />
						</SuspensedView>
					}
				/>

				{/* Monitoring Routes */}
				<Route
					path="/monitoring/*"
					element={
						<SuspensedView>
							<MonitoringRoutes />
						</SuspensedView>
					}
				/>

				{/* Audit Management Routes */}
				<Route
					path="audit-management/*"
					element={
						<SuspensedView>
							<AuditeManagementRoutes />
						</SuspensedView>
					}
				/>

				{/* Implementation Routes */}
				<Route
					path="implementation/*"
					element={
						<SuspensedView>
							<ImplementationRoutes />
						</SuspensedView>
					}
				/>

				{/* Settings Routes */}
				<Route
					path="settings/*"
					element={
						<SuspensedView>
							<SettingRoutes />
						</SuspensedView>
					}
				/>

				{/* Kasir Routes */}
				<Route
					path="kasir/*"
					element={
						<SuspensedView>
							<KasirRoutes />
						</SuspensedView>
					}
				/>

				{/* Laporan Routes */}
				<Route
					path="laporan/*"
					element={
						<SuspensedView>
							<LaporanRoutes />
						</SuspensedView>
					}
				/>

				{/* FCM Test Page */}
				<Route
					path="fcm-test"
					element={
						<SuspensedView>
							<FCMTestPage />
						</SuspensedView>
					}
				/>

				{/* Page Not Found */}
				<Route path="*" element={<Navigate to="/error/404" />} />
			</Route>
		</Routes>
	);
};

export { PrivateRoutes };
