import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import categoryApi from '../../Helper/services/api/categoryApi';

import { formCategory, initialValues } from './initValues';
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
	const newInitialValues = formCategory;
	const [initialValues, setInitialValues] = useState<any>(newInitialValues);

	const {
		data: categoryList,
		isLoading: categoryListLoading,
		refetch: categoryListRefetch,
	} = useQuery(
		['categoryList', search, currentPage, rowsPerPage],
		() => categoryApi.getCategories(currentPage, rowsPerPage, search),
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
			url: `${getBaseUrl()}/category/${id}`,
			headers: headersDefault,
		}).then((response) => {
			if (response?.data?.success || !response?.data?.error) {
				// set loading page
				setFormLoading(false);
				// set data values
				setInitialValues(response?.data?.data);
			}
		});
	};

	const deleteHandler = (id: string) => {
		deleteHelper({
			url: `${getBaseUrl()}/category/${id}`,
			confirm: true,
			callback: (response: any) => {
				if (response.success || !response.error) {
					// refresh category list
					alertAfterAction(
						'Category',
						response?.message,
						true,
						'success'
					);
					categoryListRefetch();
					MenuComponent.reinitialization();
				} else {
					alertAfterAction(
						'Category',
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
		formData.append('category_name', data.category_name);
		console.info('type', type);
		saveHelper({
			url:
				type === 'add'
					? `${getBaseUrl()}/category`
					: `${getBaseUrl()}/category/${data.category_id}`,
			method: type === 'add' ? 'POST' : 'PUT',
			dataForm: formData,
			callback: (response: any) => {
				if (response.success || !response.error) {
					alertAfterAction(
						'Category',
						response?.message,
						true,
						'success'
					);
					resetForm();
					setInitialValues(newInitialValues);
					categoryListRefetch();
					MenuComponent.reinitialization();
				} else {
					alertAfterAction(
						'Category',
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

	const columns: TableColumn<any>[] = [
		{
			name: 'No',
			width: '100px',
			cell: (row, index) => {
				const pageIndex = (currentPage - 1) * rowsPerPage;
				console.info('pageIndex', pageIndex);
				return <>{pageIndex + index + 1}</>;
			},
		},
		{
			name: 'Category Name',
			selector: (row) => row.category_name,
			sortable: true,
		},
		{
			name: 'Action',
			width: '200px',
			cell: (row) => (
				<>
					<button
						onClick={() => editHandler(row.category_id)}
						className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
						data-bs-toggle="modal"
						data-bs-target="#kt_modal_form_category"
					>
						<i className="bi bi-pencil-fill fs-4"></i>
					</button>
					<button
						onClick={() => deleteHandler(row.category_id)}
						className="btn btn-icon btn-bg-light btn-active-color-danger btn-sm"
					>
						<i className="bi bi-trash-fill fs-4"></i>
					</button>
				</>
			),
		},
	];

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				categoryList={categoryList?.data || []}
				categoryListLoading={categoryListLoading}
				columns={columns}
				page={page}
				initialValues={initialValues}
				setInitialValues={setInitialValues}
				newInitialValues={newInitialValues}
				saveHandler={saveHandler}
				searchHandler={searchHandler}
				setCurrentPage={setCurrentPage}
				formLoading={formLoading}
			/>
		</>
	);
};

export default Index;
