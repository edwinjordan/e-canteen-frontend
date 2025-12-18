import { Navigate, Routes, Route, Outlet } from 'react-router-dom';
import { PageLink, PageTitle } from '../../_metronic/layout/core';
import PreparationApproval from '../modules/Settings/PreparationApproval';
import RealizationApproval from '../modules/Settings/RealizationApproval';
import MonitoringApproval from '../modules/Settings/MonitoringApproval';
import AccessPermissionPage from '../modules/Settings/AccessPermission';
import ProfilePage from '../modules/Settings/ProfilePage';

const SettingBreadcumbs: Array<PageLink> = [
	{
		title: 'Settings',
		path: '/settings',
		isSeparator: false,
		isActive: true,
	},
	{
		title: '',
		path: '',
		isSeparator: false,
		isActive: false,
	},
];

const SettingRoutes = () => {
	return (
		<Routes>
			<Route element={<Outlet />}>
				{/* External Audit Route */}
				<Route
					path="approval/*"
					element={
						<Routes>
							<Route element={<Outlet />}>
								<Route
									path="/preparation"
									element={
										<>
											<PageTitle
												breadcrumbs={SettingBreadcumbs}
											>
												Preparational Approval
											</PageTitle>
											<PreparationApproval />
										</>
									}
								/>

								<Route
									path="/realization"
									element={
										<>
											<PageTitle
												breadcrumbs={SettingBreadcumbs}
											>
												Realization Approval
											</PageTitle>
											<RealizationApproval />
										</>
									}
								/>

								<Route
									path="/monitoring"
									element={
										<>
											<PageTitle
												breadcrumbs={SettingBreadcumbs}
											>
												Monitoring Approval
											</PageTitle>
											<MonitoringApproval />
										</>
									}
								/>

								<Route
									path="*"
									element={<Navigate to="/error/404" />}
								/>
							</Route>
						</Routes>
					}
				/>

				<Route
					path="access-permission"
					element={
						<>
							<PageTitle breadcrumbs={SettingBreadcumbs}>
								Access Permission
							</PageTitle>
							<AccessPermissionPage />
						</>
					}
				/>

				<Route
					path="profile"
					element={
						<>
							<PageTitle breadcrumbs={SettingBreadcumbs}>
								Profile
							</PageTitle>
							<ProfilePage />
						</>
					}
				/>
				<Route index element={<Navigate to="/" />} />
				<Route path="*" element={<Navigate to="/error/404" />} />
			</Route>
		</Routes>
	);
};

export default SettingRoutes;
