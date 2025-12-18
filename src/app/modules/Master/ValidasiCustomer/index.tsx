import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import validasiCustomerApi from '../../Helper/services/api/validasiCustomerApi';

import { formValidasiCustomer } from './initValues';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';
import View from './view';
import DetailModal from './detailModal';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const Index = ({ breadCrumb, pageTitle }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [timer, setTimer] = useState<any>(null);
	const [page, setPage] = useState<any>({
		currentPage: 1,
		totalPage: 0,
		totalRows: 0,
		perPage: 10,
	});
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
	const [detailLoading, setDetailLoading] = useState<boolean>(false);

	const {
		data: customerList,
		isLoading: customerListLoading,
		refetch: customerListRefetch,
	} = useQuery(
		['validasiCustomerList', search, currentPage, rowsPerPage],
		() => validasiCustomerApi.getPendingCustomers(currentPage, rowsPerPage, search),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const viewDetailHandler = async (id: string) => {
		setDetailLoading(true);
		setSelectedCustomer(null);
		try {
			const response = await axios({
				method: 'GET',
				url: `${getBaseUrl()}/customer/${id}`,
				headers: headersDefault,
			});
			if (response?.data?.success || !response?.data?.error) {
				setSelectedCustomer(response?.data?.data);
			}
		} catch (error) {
			console.error('Error fetching customer details:', error);
			alertAfterAction(
				'Validasi Customer',
				'Gagal memuat detail customer',
				false,
				true
			);
		} finally {
			setDetailLoading(false);
		}
	};

	const approveHandler = async (id: string) => {
		try {
			const response = await axios({
				method: 'PUT',
				url: `${getBaseUrl()}/customer/${id}/approve`,
				headers: headersDefault,
			});

			if (response?.data?.success || !response?.data?.error) {
				alertAfterAction(
					'Validasi Customer',
					response?.data?.message || 'Customer berhasil divalidasi',
					true,
					true
				);
				customerListRefetch();
				MenuComponent.reinitialization();
			} else {
				alertAfterAction(
					'Validasi Customer',
					response?.data?.message || 'Gagal memvalidasi customer',
					false,
					true
				);
			}
		} catch (error: any) {
			alertAfterAction(
				'Validasi Customer',
				error?.response?.data?.message || 'Terjadi kesalahan',
				false,
				true
			);
		}
	};

	const rejectHandler = async (id: string) => {
		try {
			const response = await axios({
				method: 'PUT',
				url: `${getBaseUrl()}/customer/${id}/reject`,
				headers: headersDefault,
			});

			if (response?.data?.success || !response?.data?.error) {
				alertAfterAction(
					'Validasi Customer',
					response?.data?.message || 'Customer berhasil ditolak',
					true,
					true
				);
				customerListRefetch();
				MenuComponent.reinitialization();
			} else {
				alertAfterAction(
					'Validasi Customer',
					response?.data?.message || 'Gagal menolak customer',
					false,
					true
				);
			}
		} catch (error: any) {
			alertAfterAction(
				'Validasi Customer',
				error?.response?.data?.message || 'Terjadi kesalahan',
				false,
				true
			);
		}
	};

	const searchHandler = (e: any) => {
		const { value } = e.target;
		clearTimeout(timer);
		const newTimer = setTimeout(() => {
			setSearch(value);
			setCurrentPage(1);
		}, 1500);
		setTimer(newTimer);
	};

	const columns: TableColumn<any>[] = [
		{
			name: 'No',
			width: '80px',
			cell: (row, index) => {
				const pageIndex = (currentPage - 1) * rowsPerPage;
				return <>{pageIndex + index + 1}</>;
			},
		},
		{
			name: 'Nama Customer',
			selector: (row) => row.customer_name || '-',
			sortable: true,
			grow: 2,
		},
		{
			name: 'Email',
			selector: (row) => row.customer_email || '-',
			sortable: true,
			grow: 2,
		},
		{
			name: 'No. Telepon',
			selector: (row) => row.customer_phonenumber || '-',
			sortable: true,
		},
		{
			name: 'Status',
			width: '120px',
			cell: (row) => (
				<span className="badge badge-warning">
					Pending
				</span>
			),
		},
		{
			name: 'Action',
			width: '150px',
			cell: (row) => (
				<>
					<button
						onClick={() => viewDetailHandler(row.customer_id)}
						className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm"
						data-bs-toggle="modal"
						data-bs-target="#kt_modal_customer_detail"
						title="View Detail"
					>
						<i className="bi bi-eye-fill fs-4"></i>
					</button>
				</>
			),
		},
	];

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				customerList={customerList?.data || []}
				customerListLoading={customerListLoading}
				columns={columns}
				page={page}
				searchHandler={searchHandler}
				setCurrentPage={setCurrentPage}
			/>
			<DetailModal
				customer={selectedCustomer}
				loading={detailLoading}
				onApprove={approveHandler}
				onReject={rejectHandler}
			/>
		</>
	);
};

export default Index;
