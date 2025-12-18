import React from 'react';
import { DashboardStats } from '../Helper/services/api/dashboardStatsApi';
import Chart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';

interface DashboardViewProps {
	data?: DashboardStats;
	isLoading: boolean;
	error: Error | null;
	selectedYear: number;
	onYearChange: (year: number) => void;
}

const DashboardView: React.FC<DashboardViewProps> = ({
	data,
	isLoading,
	error,
	selectedYear,
	onYearChange,
}) => {
	if (isLoading) {
		return (
			<div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
				<div className="spinner-border text-primary" role="status">
					<span className="visually-hidden">Loading...</span>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="alert alert-danger" role="alert">
				<h4 className="alert-heading">Error!</h4>
				<p>Failed to load dashboard data: {error.message}</p>
			</div>
		);
	}

	if (!data) {
		return (
			<div className="alert alert-warning" role="alert">
				No data available
			</div>
		);
	}

	// Format currency
	const formatCurrency = (amount: number) => {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0,
		}).format(amount);
	};

	// Monthly sales chart configuration
	const monthlySalesChartOptions: ApexOptions = {
		chart: {
			type: 'area',
			height: 350,
			toolbar: {
				show: false,
			},
		},
		dataLabels: {
			enabled: false,
		},
		stroke: {
			curve: 'smooth',
			width: 2,
		},
		xaxis: {
			categories: data.monthly_sales?.map((item) => item.month_name) || [],
		},
		yaxis: {
			labels: {
				formatter: (value) => formatCurrency(value),
			},
		},
		fill: {
			type: 'gradient',
			gradient: {
				shadeIntensity: 1,
				opacityFrom: 0.7,
				opacityTo: 0.3,
			},
		},
		colors: ['#009EF7'],
		tooltip: {
			y: {
				formatter: (value) => formatCurrency(value),
			},
		},
	};

	const monthlySalesChartSeries = [
		{
			name: 'Sales',
			data: data.monthly_sales?.map((item) => item.total_sales) || [],
		},
	];

	// Top products chart configuration
	const topProductsChartOptions: ApexOptions = {
		chart: {
			type: 'bar',
			height: 350,
			toolbar: {
				show: false,
			},
		},
		plotOptions: {
			bar: {
				horizontal: true,
				dataLabels: {
					position: 'top',
				},
			},
		},
		dataLabels: {
			enabled: true,
			formatter: (val) => val.toString(),
			offsetX: 20,
			style: {
				fontSize: '12px',
				colors: ['#304758'],
			},
		},
		xaxis: {
			categories: data.top_products?.slice(0, 10).map((item) => item.product_name) || [],
		},
		colors: ['#50CD89'],
		tooltip: {
			y: {
				formatter: (value, { dataPointIndex }) => {
					const product = data.top_products?.[dataPointIndex];
					return product
						? `${value} pcs - ${formatCurrency(product.total_sales)}`
						: value.toString();
				},
			},
		},
	};

	const topProductsChartSeries = [
		{
			name: 'Quantity Sold',
			data: data.top_products?.slice(0, 10).map((item) => item.total_quantity) || [],
		},
	];

	// Year selector
	const currentYear = new Date().getFullYear();
	const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

	return (
		<div className="container-fluid px-0">
			{/* Year Filter */}
			<div className="row mb-5">
				<div className="col-12">
					<div className="card">
						<div className="card-body">
							<label className="form-label">Select Year:</label>
							<select
								className="form-select w-200px"
								value={selectedYear}
								onChange={(e) => onYearChange(Number(e.target.value))}
							>
								{years.map((year) => (
									<option key={year} value={year}>
										{year}
									</option>
								))}
							</select>
						</div>
					</div>
				</div>
			</div>

			{/* Stats Cards */}
			<div className="row g-5 mb-5">
				{/* Total Sales Card */}
				<div className="col-xl-4">
					<div className="card card-flush h-100">
						<div className="card-header pt-5">
							<h3 className="card-title align-items-start flex-column">
								<span className="card-label fw-bold text-dark">Total Sales</span>
								<span className="text-muted mt-1 fw-semibold fs-7">All time</span>
							</h3>
						</div>
						<div className="card-body pt-0">
							<div className="d-flex align-items-center mb-2">
								<span className="fs-2hx fw-bold text-gray-800 me-2 lh-1">
									{formatCurrency(data.total_sales || 0)}
								</span>
							</div>
							<span className="fs-6 fw-semibold text-gray-400">
								Total revenue from all transactions
							</span>
						</div>
					</div>
				</div>

				{/* Total Transactions Card */}
				<div className="col-xl-4">
					<div className="card card-flush h-100">
						<div className="card-header pt-5">
							<h3 className="card-title align-items-start flex-column">
								<span className="card-label fw-bold text-dark">Total Transactions</span>
								<span className="text-muted mt-1 fw-semibold fs-7">Completed</span>
							</h3>
						</div>
						<div className="card-body pt-0">
							<div className="d-flex align-items-center mb-2">
								<span className="fs-2hx fw-bold text-gray-800 me-2 lh-1">
									{(data.total_transactions || 0).toLocaleString('id-ID')}
								</span>
							</div>
							<span className="fs-6 fw-semibold text-gray-400">
								Successfully completed transactions
							</span>
						</div>
					</div>
				</div>

				{/* Total Customers Card */}
				<div className="col-xl-4">
					<div className="card card-flush h-100">
						<div className="card-header pt-5">
							<h3 className="card-title align-items-start flex-column">
								<span className="card-label fw-bold text-dark">Total Customers</span>
								<span className="text-muted mt-1 fw-semibold fs-7">Active</span>
							</h3>
						</div>
						<div className="card-body pt-0">
							<div className="d-flex align-items-center mb-2">
								<span className="fs-2hx fw-bold text-gray-800 me-2 lh-1">
									{(data.total_customers || 0).toLocaleString('id-ID')}
								</span>
							</div>
							<span className="fs-6 fw-semibold text-gray-400">
								Registered active customers
							</span>
						</div>
					</div>
				</div>
			</div>

			{/* Monthly Sales Chart */}
			<div className="row g-5 mb-5">
				<div className="col-12">
					<div className="card">
						<div className="card-header border-0 pt-5">
							<h3 className="card-title align-items-start flex-column">
								<span className="card-label fw-bold text-dark">Monthly Sales - {selectedYear}</span>
								<span className="text-muted mt-1 fw-semibold fs-7">
									Sales trend throughout the year
								</span>
							</h3>
						</div>
						<div className="card-body">
							<Chart
								options={monthlySalesChartOptions}
								series={monthlySalesChartSeries}
								type="area"
								height={350}
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Top Products */}
			<div className="row g-5">
				<div className="col-12">
					<div className="card">
						<div className="card-header border-0 pt-5">
							<h3 className="card-title align-items-start flex-column">
								<span className="card-label fw-bold text-dark">Top 10 Products</span>
								<span className="text-muted mt-1 fw-semibold fs-7">
									Best selling products by quantity
								</span>
							</h3>
						</div>
						<div className="card-body">
							{data.top_products && data.top_products.length > 0 ? (
								<>
									<Chart
										options={topProductsChartOptions}
										series={topProductsChartSeries}
										type="bar"
										height={350}
									/>
									
									{/* Products Table */}
									<div className="table-responsive mt-5">
										<table className="table table-row-bordered table-row-gray-100 align-middle gs-0 gy-3">
											<thead>
												<tr className="fw-bold text-muted">
													<th className="min-w-50px">Rank</th>
													<th className="min-w-150px">Product Name</th>
													<th className="min-w-120px">Variant</th>
													<th className="min-w-100px text-end">Quantity Sold</th>
													<th className="min-w-120px text-end">Total Sales</th>
												</tr>
											</thead>
											<tbody>
												{data.top_products.slice(0, 10).map((product, index) => (
													<tr key={product.product_id}>
														<td>
															<span className="badge badge-light-primary fs-7 fw-bold">
																#{index + 1}
															</span>
														</td>
														<td>
															<span className="text-dark fw-bold text-hover-primary fs-6">
																{product.product_name}
															</span>
														</td>
														<td>
															<span className="text-muted fw-semibold d-block fs-7">
																{product.variant_name}
															</span>
														</td>
														<td className="text-end">
															<span className="text-dark fw-bold d-block fs-6">
																{product.total_quantity.toLocaleString('id-ID')}
															</span>
														</td>
														<td className="text-end">
															<span className="text-dark fw-bold d-block fs-6">
																{formatCurrency(product.total_sales)}
															</span>
														</td>
													</tr>
												))}
											</tbody>
										</table>
									</div>
								</>
							) : (
								<div className="alert alert-info">No products data available</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DashboardView;
