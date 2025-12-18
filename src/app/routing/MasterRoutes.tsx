import { Navigate, Routes, Route, Outlet } from 'react-router-dom';
import { PageLink, PageTitle } from '../../_metronic/layout/core';
import { UsersListWrapper } from '../modules/Master/user-management/users-list/UsersList';
import AuditeesPage from '../modules/Master/Auditee';
import Employees from '../modules/Master/Employees';
import RiskCriteria from '../modules/Master/RiskCriteria';
import TypeAudite from '../modules/Master/AuditType';
import FindingCategories from '../modules/Master/FindingCategories';
import FindingsType from '../modules/Master/FindingsType';
import PositionsPage from '../modules/Master/Positions';
import ActivityType from '../modules/Master/ActivityTypes';
import FindingsRate from '../modules/Master/FindingsRating';
import StatusRecomendationPage from '../modules/Master/StatusRecomendation';
import RiskLevelPage from '../modules/Master/Risk Level';
import CategoryPage from '../modules/Master/Category';
import CustomerPage from '../modules/Master/Customer';
import CustomerDetail from '../modules/Master/Customer/detail';
import ValidasiCustomerPage from '../modules/Master/ValidasiCustomer';
import MajorPage from '../modules/Master/Major';
import ProductPage from '../modules/Master/Product';
import ProductDetail from '../modules/Master/Product/detail';

const masterBreadcumbs: Array<PageLink> = [
	{
		title: 'Master',
		path: '/master',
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

const masterDataBreadcumbs: Array<PageLink> = [
	{
		title: 'Master Data',
		path: '/master-data',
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

const MasterRoutes = () => (
	<Routes>
		<Route element={<Outlet />}>
			<Route
				path="auditees"
				element={
					<AuditeesPage
						breadCrumb={masterBreadcumbs}
						pageTitle="Auditees"
					/>
				}
			/>

			<Route
				path="employees"
				element={
					<Employees
						breadCrumb={masterBreadcumbs}
						pageTitle="Staff"
					/>
				}
			/>
			<Route
				path="positions"
				element={
					<PositionsPage
						breadCrumb={masterBreadcumbs}
						pageTitle="Positions"
					/>
				}
			/>
			{/* <Route
				path="auditor"
				element={
					<>
						<PageTitle breadcrumbs={masterBreadcumbs}>
							Auditor
						</PageTitle>
						<UsersListWrapper />
					</>
				}
			/> */}

			<Route
				path="risk-criteria/*"
				element={
					<Routes>
						<Route element={<Outlet />}>
							<Route
								path=""
								element={
									<RiskCriteria
										breadCrumb={masterBreadcumbs}
										pageTitle="Risk Criteria"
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

			{/* Level Resiko / Risk Level */}
			<Route
				path="level-resiko/*"
				element={
					<Routes>
						<Route element={<Outlet />}>
							<Route
								path=""
								element={
									<RiskLevelPage
										breadCrumb={masterBreadcumbs}
										pageTitle="Risk Level"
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

			{/* Jenis Kegiatan */}
			<Route
				path="activity-type/*"
				element={
					<Routes>
						<Route element={<Outlet />}>
							<Route
								path=""
								element={
									<ActivityType
										breadCrumb={masterBreadcumbs}
										pageTitle="Activity Type"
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

			{/* Tipe Audit Routes */}
			<Route
				path="type-audite/*"
				element={
					<Routes>
						<Route element={<Outlet />}>
							<Route
								path=""
								element={
									<TypeAudite
										breadCrumb={masterBreadcumbs}
										pageTitle="Audit Type"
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

			{/* Kategori Temuan */}
			<Route
				path="finding-categories/*"
				element={
					<Routes>
						<Route element={<Outlet />}>
							<Route
								path=""
								element={
									<FindingCategories
										breadCrumb={masterBreadcumbs}
										pageTitle="Findings Categories"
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

			{/* Tipe Temuan */}
			<Route
				path="findings-type/*"
				element={
					<Routes>
						<Route element={<Outlet />}>
							<Route
								path=""
								element={
									<FindingsType
										breadCrumb={masterBreadcumbs}
										pageTitle="Findings Types"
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

			{/* Rating Kegiatan / Finding Rate */}
			<Route
				path="findings-rate/*"
				element={
					<Routes>
						<Route element={<Outlet />}>
							<Route
								path=""
								element={
									<FindingsRate
										breadCrumb={masterBreadcumbs}
										pageTitle="Findings Rate"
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

			{/* Status Rekomendasi / Status Recomendation */}
			{/* <Route
				path="status-rekomendasi/*"
				element={
					<Routes>
						<Route element={<Outlet />}>
							<Route
								path=""
								element={
									<StatusRecomendationPage
										breadCrumb={masterBreadcumbs}
										pageTitle="Status Recomendation"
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
			/> */}

			{/* Category Route */}
			<Route
				path="category"
				element={
					<CategoryPage
						breadCrumb={masterDataBreadcumbs}
						pageTitle="Category"
					/>
				}
			/>

			{/* Customer Route */}
			<Route
				path="customers"
				element={
					<CustomerPage
						breadCrumb={masterDataBreadcumbs}
						pageTitle="Customers"
					/>
				}
			/>
			<Route
				path="customers/:id"
				element={
					<CustomerDetail
						breadCrumb={masterDataBreadcumbs}
					/>
				}
			/>

			{/* Validasi Customer Route */}
			<Route
				path="validasi-customer"
				element={
					<ValidasiCustomerPage
						breadCrumb={masterDataBreadcumbs}
						pageTitle="Validasi Customer"
					/>
				}
			/>

			{/* Major Route */}
			<Route
				path="majors"
				element={
					<MajorPage
						breadCrumb={masterDataBreadcumbs}
						pageTitle="Majors"
					/>
				}
			/>

			{/* Product Route */}
			<Route
				path="products"
				element={
					<ProductPage
						breadCrumb={masterDataBreadcumbs}
						pageTitle="Products"
					/>
				}
			/>
			<Route
				path="products/:id"
				element={
					<ProductDetail
						breadCrumb={masterDataBreadcumbs}
					/>
				}
			/>

			<Route index element={<Navigate to="/auditees" />} />
			<Route path="*" element={<Navigate to="/error/404" />} />
		</Route>
	</Routes>
);

export default MasterRoutes;
