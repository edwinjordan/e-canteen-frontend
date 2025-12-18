import React from 'react';
import { Navigate, Routes, Route, Outlet } from 'react-router-dom';
import { PageLink, PageTitle } from '../../_metronic/layout/core';
import FileAuditePage from '../modules/Planning/FileAudit';
import PlanningReportPage from '../modules/Planning/PlanReport';
import RiskAssessment from '../modules/Planning/AssesmentList/List';
import DetailPerencanaan from '../modules/Planning/PlanReviews/Detail';
import PlanReviews from '../modules/Planning/PlanReviews/List';
import DetailPerencanaanPlanList from '../modules/Planning/PlanList/Detail';
import EditPkat from '../modules/Planning/FormPkat/EditPkat';
import { PerencanaanProvider } from '../modules/Planning/PerencanaanContext';
import TambahPkat from '../modules/Planning/FormPkat/TambahPkat';
import PlanningAssessment from '../modules/Planning/PlanningAssessment';
import FormAssessmentLists from '../modules/Planning/AssesmentList/Form';
import DetailRiskAssessmentPage from '../modules/Planning/AssesmentList/Detail';
import PlanListPage from '../modules/Planning/PlanList/List';

const planningBreadcrumbs: Array<PageLink> = [
	{
		title: 'Planning',
		path: 'Planning',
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

const PlanningRoutes = () => {
	return (
		<PerencanaanProvider>
			<Routes>
				<Route element={<Outlet />}>
					<Route
						path="risk-assessments/*"
						element={
							<Routes>
								<Route element={<Outlet />}>
									<Route
										path=""
										element={
											<RiskAssessment
												breadCumb={planningBreadcrumbs}
												pageTitle="Risk Assesment"
											/>
										}
									/>
									<Route
										path="add"
										element={
											<FormAssessmentLists
												breadCumb={planningBreadcrumbs}
												pageTitle="Add Risk Assessment"
											/>
										}
									/>
									<Route
										path="edit/:auditeId"
										element={
											<FormAssessmentLists
												breadCumb={planningBreadcrumbs}
												pageTitle="Edit Risk Assesment"
											/>
										}
									/>
									<Route
										path="open/:auditeId"
										element={
											<DetailRiskAssessmentPage
												breadCumb={planningBreadcrumbs}
											/>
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
						path="assessments"
						element={
							<PlanningAssessment
								breadcrumb={planningBreadcrumbs}
								pageTitle="Planning"
							/>
						}
					/>

					<Route
						path="plans/*"
						element={
							<Routes>
								<Route element={<Outlet />}>
									<Route
										path=""
										element={
											<PlanListPage
												breadcrumb={planningBreadcrumbs}
												pageTitle="Plan List"
											/>
										}
									/>
									<Route
										path=":id"
										element={
											<DetailPerencanaanPlanList
												breadcrumb={planningBreadcrumbs}
												pageTitle="Detail Plan List"
											/>
										}
									/>
									<Route
										path="edit/:id"
										element={
											<>
												<PageTitle
													breadcrumbs={
														planningBreadcrumbs
													}
												>
													Edit Audit Plan
												</PageTitle>
												<EditPkat />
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
						path="plan-reviews/*"
						element={
							<Routes>
								<Route element={<Outlet />}>
									<Route
										path=""
										element={
											<PlanReviews
												breadcrumb={planningBreadcrumbs}
												pageTitle="Plan Reviews"
											/>
										}
									/>
									<Route
										path=":id"
										element={
											<DetailPerencanaan
												breadcrumb={planningBreadcrumbs}
												pageTitle="Detail Plan Review"
											/>
										}
									/>
									<Route
										path="edit"
										element={
											<>
												<PageTitle
													breadcrumbs={
														planningBreadcrumbs
													}
												>
													Edit Risk Assesment
												</PageTitle>
												<EditPkat />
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
						path="planning-report"
						element={
							<>
								<PageTitle breadcrumbs={planningBreadcrumbs}>
									Planning Report
								</PageTitle>
								<PlanningReportPage />
							</>
						}
					/>
					<Route
						path="file-audit"
						element={
							<>
								<PageTitle breadcrumbs={planningBreadcrumbs}>
									File Audit
								</PageTitle>
								<FileAuditePage />
							</>
						}
					/>
					<Route
						path="pkat/*"
						element={
							<Routes>
								<Route element={<Outlet />}>
									<Route
										path="add"
										element={
											<>
												<PageTitle
													breadcrumbs={
														planningBreadcrumbs
													}
												>
													Add New Audit Plan
												</PageTitle>
												<TambahPkat />
											</>
										}
									/>
									<Route
										path="edit/:id"
										element={
											<>
												<PageTitle
													breadcrumbs={
														planningBreadcrumbs
													}
												>
													Edit Audit Plan
												</PageTitle>
												<EditPkat />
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
						index
						element={<Navigate to="/planning/penilaian-resiko" />}
					/>
					<Route path="*" element={<Navigate to="/error/404" />} />
				</Route>
			</Routes>
		</PerencanaanProvider>
	);
};

export default PlanningRoutes;
