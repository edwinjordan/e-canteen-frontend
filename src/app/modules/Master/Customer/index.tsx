import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import customerApi from '../../Helper/services/api/customerApi';
import majorApi from '../../Helper/services/api/majorApi';

import { formCustomer, initialValues } from './initValues';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';
import View from './view';
import { deleteHelper, saveHelper } from '../../Helper/Action/actionHandler';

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
	// form requirements
	const [formLoading, setFormLoading] = useState<boolean>(false);
	const newInitialValues = formCustomer;
	const [initialValues, setInitialValues] = useState<any>(newInitialValues);

	// Get majors list for dropdown
	const { data: majorsList } = useQuery(
		'majorsList',
		() => majorApi.getMajors(1, 100),
		{
			refetchOnWindowFocus: false,
		}
	);

	const {
		data: customerList,
		isLoading: customerListLoading,
		refetch: customerListRefetch,
	} = useQuery(
		['customerList', search, currentPage, rowsPerPage],
		() => customerApi.getCustomers(currentPage, rowsPerPage, search),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const editHandler = async (id: string) => {
		setFormLoading(true);
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/customer/${id}`,
			headers: headersDefault,
		}).then((response) => {
			if (response?.data?.success || !response?.data?.error) {
				setFormLoading(false);
				// Format date if exists
				let customerData = response?.data?.data;
				if (
					customerData.customer_dob &&
					customerData.customer_dob.Valid
				) {
					const dobDate = new Date(customerData.customer_dob.String);
					customerData.customer_dob = dobDate
						.toISOString()
						.split('T')[0];
				}
				setInitialValues(customerData);
			}
		});
	};

	const deleteHandler = (id: string) => {
		deleteHelper({
			url: `${getBaseUrl()}/customer/${id}`,
			confirm: true,
			callback: (response: any) => {
				if (response.success || !response.error) {
					alertAfterAction(
						'Customer',
						response?.message,
						true,
						'success'
					);
					customerListRefetch();
					MenuComponent.reinitialization();
				} else {
					alertAfterAction(
						'Customer',
						response?.message,
						true,
						'error'
					);
				}
			},
		});
	};

	const saveHandler = (data: any, resetForm: any, type: string) => {
		const formData = new FormData();
		//formData.append('customer_code', data.customer_code);
		formData.append('customer_name', data.customer_name);
		formData.append('customer_gender', data.customer_gender);
		formData.append('customer_phonenumber', data.customer_phonenumber);
		formData.append('customer_email', data.customer_email);
		formData.append('customer_dob', data.customer_dob);
		formData.append('customer_class', data.customer_class);
		formData.append('customer_major_id', data.customer_major_id);
		if (data.image) {
			formData.append('image', data.image);
		}
		formData.append('customer_status', data.customer_status.toString());

		saveHelper({
			url:
				type === 'add'
					? `${getBaseUrl()}/customer`
					: `${getBaseUrl()}/customer/${data.customer_id}`,
			method: type === 'add' ? 'POST' : 'PUT',
			dataForm: formData,
			callback: (response: any) => {
				if (response.success || !response.error) {
					alertAfterAction(
						'Customer',
						response?.message,
						true,
						'success'
					);
					resetForm();
					setInitialValues(newInitialValues);
					customerListRefetch();
					MenuComponent.reinitialization();
				} else {
					alertAfterAction(
						'Customer',
						response?.message,
						true,
						'error'
					);
				}
			},
		});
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

	const formatDate = (dateString: any) => {
		if (!dateString || !dateString.Valid) return '-';
		const date = new Date(dateString.String);
		return date.toLocaleDateString('id-ID');
	};

	const columns: TableColumn<any>[] = [
		{
			name: 'No',
			width: '70px',
			cell: (row, index) => {
				const pageIndex = (currentPage - 1) * rowsPerPage;
				return <>{pageIndex + index + 1}</>;
			},
		},
		{
			name: 'Code',
			selector: (row) => row.customer_code,
			sortable: true,
			width: '100px',
		},
		{
			name: 'Name',
			selector: (row) => row.customer_name,
			sortable: true,
		},
		{
			name: 'Gender',
			selector: (row) => (row.customer_gender === 'L' ? 'L' : 'P'),
			width: '100px',
		},
		{
			name: 'Phone',
			selector: (row) => row.customer_phonenumber,
			width: '150px',
		},
		{
			name: 'Email',
			selector: (row) => row.customer_email,
		},
		{
			name: 'Class',
			selector: (row) => row.customer_class,
			width: '100px',
		},
		{
			name: 'Major',
			selector: (row) => row.jurusan?.major_name || '-',
		},
		{
			name: 'DOB',
			selector: (row) => formatDate(row.customer_dob),
			width: '120px',
		},
		{
			name: 'Action',
			width: '150px',
			cell: (row) => (
				<>
					<button
						onClick={() => editHandler(row.customer_id)}
						className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
						data-bs-toggle="modal"
						data-bs-target="#kt_modal_form_customer"
					>
						<i className="bi bi-pencil-fill fs-4"></i>
					</button>
					<button
						onClick={() => deleteHandler(row.customer_id)}
						className="btn btn-icon btn-bg-light btn-active-color-danger btn-sm me-1"
					>
						<i className="bi bi-trash-fill fs-4"></i>
					</button>
					<Link
						to={`/master-data/customers/${row.customer_id}`}
						className="btn btn-icon btn-bg-light btn-active-color-info btn-sm"
					>
						<i className="bi bi-eye-fill fs-4"></i>
					</Link>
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
				initialValues={initialValues}
				setInitialValues={setInitialValues}
				newInitialValues={newInitialValues}
				saveHandler={saveHandler}
				searchHandler={searchHandler}
				setCurrentPage={setCurrentPage}
				formLoading={formLoading}
				majorsList={majorsList?.data || []}
			/>
		</>
	);
};

export default Index;
