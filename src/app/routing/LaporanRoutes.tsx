import { Navigate, Routes, Route, Outlet } from 'react-router-dom';
import { PageLink } from '../../_metronic/layout/core';
import OrderReport from '../modules/Laporan/OrderReport';

const laporanBreadcrumbs: Array<PageLink> = [
	{
		title: 'Laporan',
		path: '/laporan',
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

const LaporanRoutes = () => (
	<Routes>
		<Route element={<Outlet />}>
			{/* Order Report Route */}
			<Route
				path="penjualan"
				element={
					<OrderReport
						breadCrumb={laporanBreadcrumbs}
						pageTitle="Laporan Penjualan"
					/>
				}
			/>

			{/* Default redirect */}
			<Route index element={<Navigate to="/laporan/penjualan" />} />
			<Route path="*" element={<Navigate to="/error/404" />} />
		</Route>
	</Routes>
);

export default LaporanRoutes;
