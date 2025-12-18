import { useMemo, useState } from 'react';
import { Navigate, Routes, Route, Outlet } from 'react-router-dom';
import { PageLink, PageTitle } from '../../_metronic/layout/core';
import AuditeInformationPage from '../modules/Monitoring/AuditeInformation';
import AuditeMonitoringPage from '../modules/Monitoring/AuditeMonitoring';
import { MonitoringContext } from '../modules/Monitoring/MonitoringContext';
import AuditExternalList from '../modules/Monitoring/AuditeExternal/List';
import AuditExternalPage from '../modules/Monitoring/AuditeExternal/Form';
import DetailAuditExternal from '../modules/Monitoring/AuditeExternal/Detail';
import MonitoringRecomendationListPage from '../modules/Monitoring/MonitoringRecomendation/List';
import MonitoringRekomendasiEditPage from '../modules/Monitoring/MonitoringRecomendation/Form';
import MonitoringRekomendasiDetailPage from '../modules/Monitoring/MonitoringRecomendation/Detail';

const monitoringBreadcumbs: Array<PageLink> = [
	{
		title: 'Monitoring',
		path: '/monitoring',
		isSeparator: false,
		isActive: false,
	},
	{
		title: '',
		path: '',
		isSeparator: true,
		isActive: false,
	},
];

const MonitoringRoutes = () => {
	const [monitoring, setMonitoring] = useState<any>([]);
	const [roleRecomendation, setRoleRecomendation] = useState<string>('');
	const [statusExternal, setStatusExternal] = useState<string>('');
	const providerValue = useMemo(
		() => ({
			monitoring,
			setMonitoring,
			roleRecomendation,
			setRoleRecomendation,
			statusExternal,
			setStatusExternal,
		}),
		[
			monitoring,
			setMonitoring,
			roleRecomendation,
			setRoleRecomendation,
			statusExternal,
			setStatusExternal,
		]
	);
	return (
		<MonitoringContext.Provider value={providerValue}>
			<Routes>
				<Route element={<Outlet />}>
					<Route
						path="audit-information"
						element={
							<AuditeMonitoringPage
								breadCrumb={monitoringBreadcumbs}
								pageTitle="Audite Information"
							/>
						}
					/>
					<Route
						path="auditor-information"
						element={
							<AuditeInformationPage
								breadCrumb={monitoringBreadcumbs}
								pageTitle="Auditor Information"
							/>
						}
					/>

					{/* External Audit Route */}
					<Route
						path="audit-external/*"
						element={
							<Routes>
								<Route element={<Outlet />}>
									<Route
										path=""
										element={
											<>
												<PageTitle
													breadcrumbs={
														monitoringBreadcumbs
													}
												>
													External Audit
												</PageTitle>
												<AuditExternalList />
											</>
										}
									/>

									<Route
										path="/add"
										element={
											<>
												<PageTitle
													breadcrumbs={
														monitoringBreadcumbs
													}
												>
													Add External Audit
												</PageTitle>
												<AuditExternalPage />
											</>
										}
									/>

									<Route
										path="/edit/:id"
										element={
											<>
												<PageTitle
													breadcrumbs={
														monitoringBreadcumbs
													}
												>
													Edit External Audit
												</PageTitle>
												<AuditExternalPage />
											</>
										}
									/>

									<Route
										path={`/:eksternalTemuanId`}
										element={
											<>
												<PageTitle
													breadcrumbs={
														monitoringBreadcumbs
													}
												>
													Detail External Audit
												</PageTitle>
												<DetailAuditExternal />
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

					{/* Monitoring Recomendation Route */}
					<Route
						path="monitoring-rekomendasi/*"
						element={
							<Routes>
								<Route element={<Outlet />}>
									<Route
										path=""
										element={
											<>
												<PageTitle
													breadcrumbs={
														monitoringBreadcumbs
													}
												>
													Realization Recommendation
												</PageTitle>
												<MonitoringRecomendationListPage />
											</>
										}
									/>

									<Route
										path="/edit/:id/:scope"
										element={
											<>
												<PageTitle
													breadcrumbs={
														monitoringBreadcumbs
													}
												>
													Edit Realization
													Recommendation
												</PageTitle>
												<MonitoringRekomendasiEditPage />
											</>
										}
									/>

									<Route
										path={`/:id/:scope`}
										element={
											<>
												<PageTitle
													breadcrumbs={
														monitoringBreadcumbs
													}
												>
													Detail Realization
													Recommendation
												</PageTitle>
												<MonitoringRekomendasiDetailPage />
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

					<Route index element={<Navigate to="/" />} />
					<Route path="*" element={<Navigate to="/error/404" />} />
				</Route>
			</Routes>
		</MonitoringContext.Provider>
	);
};

export default MonitoringRoutes;
