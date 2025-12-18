import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import orderApi from '../Helper/services/api/orderApi';
import { PageTitle } from '../../../_metronic/layout/core';
import DataTable from 'react-data-table-component';
import LoaderTable from '../Helper/LoaderComponents/LoaderTable';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const OrderReport = ({ breadCrumb, pageTitle }: Props) => {
	const [startDate, setStartDate] = useState<string>('');
	const [endDate, setEndDate] = useState<string>('');

	const {
		data: orderReportData,
		isLoading: orderReportLoading,
		refetch: orderReportRefetch,
	} = useQuery(
		['orderReport', startDate, endDate],
		() => orderApi.getOrderReport(startDate, endDate),
		{
			refetchOnWindowFocus: false,
			enabled: false, // Don't fetch automatically
		}
	);

	const handleFilter = () => {
		if (startDate || endDate) {
			orderReportRefetch();
		}
	};

	const handleReset = () => {
		setStartDate('');
		setEndDate('');
	};

	const formatCurrency = (amount: number) => {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: 'IDR',
			minimumFractionDigits: 0,
		}).format(amount);
	};

	const formatDate = (dateString: string) => {
		return new Date(dateString).toLocaleString('id-ID', {
			year: 'numeric',
			month: 'long',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		});
	};

	const getStatusBadge = (status: number) => {
		const statusMap: any = {
			0: { label: 'Menunggu', class: 'badge-light-warning' },
			1: { label: 'Selesai', class: 'badge-light-success' },
			2: { label: 'Diproses', class: 'badge-light-info' },
			3: { label: 'Dibatalkan', class: 'badge-light-danger' },
		};
		const statusInfo = statusMap[status] || { label: 'Unknown', class: 'badge-light-secondary' };
		return (
			<span className={`badge ${statusInfo.class}`}>
				{statusInfo.label}
			</span>
		);
	};

	const columns: TableColumn<any>[] = [
		{
			name: 'No',
			width: '70px',
			cell: (row, index) => <>{index + 1}</>,
		},
		{
			name: 'No. Invoice',
			selector: (row) => row.order_inv_number || '-',
			sortable: true,
			width: '150px',
		},
		{
			name: 'Tanggal',
			selector: (row) => row.order_create_at,
			sortable: true,
			cell: (row) => formatDate(row.order_create_at),
			width: '200px',
		},
		{
			name: 'Customer',
			selector: (row) => row.customer?.customer_name || '-',
			sortable: true,
		},
		{
			name: 'Tipe Pengiriman',
			selector: (row) => row.order_delivery_type,
			sortable: true,
			cell: (row) => (
				<span className="text-capitalize">{row.order_delivery_type}</span>
			),
		},
		{
			name: 'Total',
			selector: (row) => row.order_total,
			sortable: true,
			cell: (row) => formatCurrency(row.order_total || 0),
			right: true,
		},
		{
			name: 'Status',
			selector: (row) => row.order_status,
			sortable: true,
			cell: (row) => getStatusBadge(row.order_status),
			width: '150px',
		},
	];

	const calculateTotalRevenue = () => {
		if (!orderReportData?.data) return 0;
		return orderReportData.data.reduce(
			(total: number, order: any) => total + (order.order_total || 0),
			0
		);
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<div className="card">
				<div className="card-header border-0 pt-6">
					<div className="card-title">
						<h3 className="fw-bold m-0">Laporan Penjualan</h3>
					</div>
				</div>
				<div className="card-body py-4">
					<div className="row mb-6">
						<div className="col-md-3">
							<label className="form-label fw-bold">Tanggal Mulai</label>
							<input
								type="date"
								className="form-control"
								value={startDate}
								onChange={(e) => setStartDate(e.target.value)}
							/>
						</div>
						<div className="col-md-3">
							<label className="form-label fw-bold">Tanggal Akhir</label>
							<input
								type="date"
								className="form-control"
								value={endDate}
								onChange={(e) => setEndDate(e.target.value)}
							/>
						</div>
						<div className="col-md-3 d-flex align-items-end">
							<button
								className="btn btn-primary me-2"
								onClick={handleFilter}
								disabled={!startDate && !endDate}
							>
								<i className="bi bi-search me-2"></i>
								Filter
							</button>
							<button
								className="btn btn-secondary"
								onClick={handleReset}
							>
								<i className="bi bi-arrow-counterclockwise me-2"></i>
								Reset
							</button>
						</div>
					</div>

					{orderReportData?.data && (
						<div className="row mb-6">
							<div className="col-md-12">
								<div className="alert alert-primary d-flex align-items-center p-5">
									<i className="bi bi-cash-stack fs-2x me-4"></i>
									<div className="d-flex flex-column">
										<h4 className="mb-1">Total Penjualan</h4>
										<span className="fs-2 fw-bold">
											{formatCurrency(calculateTotalRevenue())}
										</span>
										<span className="text-muted">
											Total {orderReportData.data.length} transaksi
										</span>
									</div>
								</div>
							</div>
						</div>
					)}

					<DataTable
						columns={columns}
						data={orderReportData?.data || []}
						progressPending={orderReportLoading}
						progressComponent={<LoaderTable />}
						noDataComponent={
							<div className="py-10">
								<div className="text-center">
									<i className="bi bi-inbox fs-3x text-muted"></i>
									<p className="text-muted mt-3">
										{startDate || endDate
											? 'Klik tombol Filter untuk menampilkan data'
											: 'Pilih tanggal untuk melihat laporan penjualan'}
									</p>
								</div>
							</div>
						}
						pagination
						paginationPerPage={10}
						paginationRowsPerPageOptions={[10, 25, 50, 100]}
						highlightOnHover
						pointerOnHover
					/>
				</div>
			</div>
		</>
	);
};

export default OrderReport;
