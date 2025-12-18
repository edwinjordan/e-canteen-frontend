import { Navigate, Routes, Route, Outlet } from 'react-router-dom';
import { PageLink, PageTitle } from '../../_metronic/layout/core';
import POSKasir from '../modules/Kasir/POS';
import OrderManagement from '../modules/Kasir/OrderManagement';

const kasirBreadcrumbs: Array<PageLink> = [
	{
		title: 'Kasir',
		path: '/kasir',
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

const KasirRoutes = () => (
	<Routes>
		<Route element={<Outlet />}>
			{/* POS Route */}
			<Route
				path="pos"
				element={
					<>
						<PageTitle breadcrumbs={kasirBreadcrumbs}>POS</PageTitle>
						<POSKasir />
					</>
				}
			/>

			{/* Order Management Route */}
			<Route
				path="orders"
				element={
					<>
						<PageTitle breadcrumbs={kasirBreadcrumbs}>
							Order Management
						</PageTitle>
						<OrderManagement />
					</>
				}
			/>

			{/* Default redirect */}
			<Route index element={<Navigate to="/kasir/pos" />} />
			<Route path="*" element={<Navigate to="/error/404" />} />
		</Route>
	</Routes>
);

export default KasirRoutes;
