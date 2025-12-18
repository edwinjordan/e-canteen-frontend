import { useMemo, useState } from 'react';
import { Navigate, Routes, Route, Outlet } from 'react-router-dom';
import { PageLink, PageTitle } from '../../_metronic/layout/core';
import ProgramTemplatePage from '../modules/ManajemenAudit/ProgramTemplate/List';
import { AuditKhusus } from '../modules/ManajemenAudit/SpecialAudite/List';
import FormAuditKhusus from '../modules/ManajemenAudit/SpecialAudite/Form';
import EditTemplate from '../modules/ManajemenAudit/ProgramTemplate/Form/index';
import DetailAuditKhusus from '../modules/ManajemenAudit/SpecialAudite/Detail';
import { ManajementAuditContext } from '../modules/ManajemenAudit/ManajemenAuditContext';
import AuditPreparation from '../modules/ManajemenAudit/AuditPreparation/List';
import DetailAuditPreparation from '../modules/ManajemenAudit/AuditPreparation/Detail';
import EditAuditPreparation from '../modules/ManajemenAudit/AuditPreparation/Form';
import ReviewAuditPreparation from '../modules/ManajemenAudit/ReviewAuditPreparation/List';
import DetailReviewAuditPreparation from '../modules/ManajemenAudit/ReviewAuditPreparation/Detail';
import AddTemplate from '../modules/ManajemenAudit/ProgramTemplate/Form/AddTemplate';

const AuditManagementBreadcumbs: Array<PageLink> = [
	{
		title: 'Audit Management',
		path: '/audit-management',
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

const AuditeManagementPage = () => {
	const [program, setProgram] = useState<any>([]);
	const [processCounter, setProcessCounter] = useState<number>(1);
	const [riskCounter, setRiskCounter] = useState<number>(1);
	const [dataAuditPrep, setDataAuditPrep] = useState([]);
	const providerValue = useMemo(
		() => ({
			program,
			setProgram,
			processCounter,
			setProcessCounter,
			riskCounter,
			setRiskCounter,
			dataAuditPrep,
			setDataAuditPrep,
		}),
		[
			program,
			setProgram,
			processCounter,
			setProcessCounter,
			riskCounter,
			setRiskCounter,
			dataAuditPrep,
			setDataAuditPrep,
		]
	);

	return (
		<ManajementAuditContext.Provider value={providerValue}>
			<Routes>
				<Route element={<Outlet />}>
					{/* Template Program Routes */}
					<Route element={<Outlet />}>
						<Route
							path="template-program/*"
							element={
								<Routes>
									<Route element={<Outlet />}>
										<Route
											path=""
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Program Template
													</PageTitle>
													<ProgramTemplatePage />
												</>
											}
										/>

										<Route
											path="add"
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Add New Program Template{' '}
													</PageTitle>
													<AddTemplate />
												</>
											}
										/>

										<Route
											path="/edit/:id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Edit Audit Management
													</PageTitle>
													<EditTemplate />
												</>
											}
										/>

										<Route
											path="*"
											element={
												<Navigate to="/error/404" />
											}
										/>
									</Route>
								</Routes>
							}
						/>
						<Route index element={<Navigate to="/add" />} />
					</Route>

					{/* Special Audite Routes */}
					<Route element={<Outlet />}>
						<Route
							path="audit-khusus/*"
							element={
								<Routes>
									<Route
										element={
											<>
												<Outlet />
											</>
										}
									>
										<Route
											path=""
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Special Audit
													</PageTitle>
													<AuditKhusus />
												</>
											}
										/>

										<Route
											path="add"
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Add Special Audit
													</PageTitle>
													<FormAuditKhusus />
												</>
											}
										/>

										<Route
											path=":id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Detail Special Audit
													</PageTitle>
													<DetailAuditKhusus />
												</>
											}
										/>

										<Route
											path="/edit/:id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Edit Special Audite
													</PageTitle>
													<FormAuditKhusus />
												</>
											}
										/>
									</Route>

									<Route
										path="*"
										element={<Navigate to="/error/404" />}
									/>
								</Routes>
							}
						/>
						<Route
							path="*"
							element={<Navigate to="/error/404" />}
						/>
						<Route index element={<Navigate to="/add" />} />
					</Route>

					{/* Audit Preparation Routes */}
					<Route element={<Outlet />}>
						<Route
							path="audit-preparation/*"
							element={
								<Routes>
									<Route
										element={
											<>
												<Outlet />
											</>
										}
									>
										<Route
											path=""
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Audit Preparation
													</PageTitle>
													<AuditPreparation />
												</>
											}
										/>

										<Route
											path="/view/:id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Detail Audit Preparation
													</PageTitle>
													<DetailAuditPreparation />
												</>
											}
										/>

										<Route
											path=":id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Audit Preparation
													</PageTitle>
													<EditAuditPreparation />
												</>
											}
										/>

										<Route
											path="*"
											element={
												<Navigate to="/error/404" />
											}
										/>
									</Route>
								</Routes>
							}
						/>
						<Route
							path="*"
							element={<Navigate to="/error/404" />}
						/>
						<Route index element={<Navigate to="/add" />} />
					</Route>

					{/* Review Preparation Routes */}
					<Route element={<Outlet />}>
						<Route
							path="review-preparation/*"
							element={
								<Routes>
									<Route
										element={
											<>
												<Outlet />
											</>
										}
									>
										<Route
											path=""
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Review Audit Preparation
													</PageTitle>
													<ReviewAuditPreparation />
												</>
											}
										/>

										<Route
											path=":id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															AuditManagementBreadcumbs
														}
													>
														Audit Preparation Review
													</PageTitle>
													<DetailReviewAuditPreparation />
												</>
											}
										/>

										<Route
											path="*"
											element={
												<Navigate to="/error/404" />
											}
										/>
									</Route>
								</Routes>
							}
						/>
						<Route
							path="*"
							element={<Navigate to="/error/404" />}
						/>
						<Route index element={<Navigate to="/add" />} />
						<Route
							path="*"
							element={<Navigate to="/error/404" />}
						/>
					</Route>

					<Route
						index
						element={<Navigate to="/audit-template-list" />}
					/>

					<Route path="*" element={<Navigate to="/error/404" />} />
				</Route>
			</Routes>
		</ManajementAuditContext.Provider>
	);
};

export default AuditeManagementPage;
