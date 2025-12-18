import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import findingCategoriesApi from '../../Helper/services/api/findingCategoriesApi';

import {
	formFindingCategories,
	headersMultipart,
	initialValues,
} from './initValues';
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
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	// form requirements
	const [formLoading, setFormLoading] = useState<boolean>(false);
	const newInitialValues = formFindingCategories;
	const [initialValues, setInitialValues] = useState<any>(newInitialValues);

	const {
		data: categoriesList,
		isLoading: categoriesListLoading,
		refetch: categoriesListRefetch,
	} = useQuery(
		['categoriesList', search, currentPage, rowsPerPage],
		() =>
			findingCategoriesApi.getFindingCategorieslist(
				search,
				currentPage,
				rowsPerPage
			),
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
			url: `${getBaseUrl()}/kategori-temuan/${id}`,
			headers: headersDefault,
		}).then((response) => {
			if (response?.data?.success) {
				// set loading page
				setFormLoading(false);
				// set data values
				setInitialValues(response?.data?.data);
			}
		});
	};

	const deleteHandler = (id: string) => {
		deleteHelper({
			url: `${getBaseUrl()}/kategori-temuan/${id}`,
			confirm: true,
			callback: (response: any) => {
				if (response.success) {
					// refresh category list
					alertAfterAction(
						'Finding Categories',
						response?.messages,
						response?.success
					);
					categoriesListRefetch();
				}
			},
		});
	};

	const columns: TableColumn<FindingCategories>[] = [
		{
			name: 'No',
			sortable: false,
			width: '5%',
			center: true,
			cell: (row: FindingCategories, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Categories',
			selector: (row) => row.nama,
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => (
				<div
					data-tag="allowRowEvents"
					className="d-flex flex-column fw-semibold"
				>
					<span className="text-dark">{row.nama}</span>
					<small className="text-muted fs-8">{row.kode}</small>
				</div>
			),
		},
		{
			name: 'Status',
			selector: (row) => row.isaktif,
			width: '15%',
			sortable: true,
			cell: (row) => {
				if (row.isaktif === '1')
					return (
						<span className="badge py-3 px-4 badge-light-success">
							Active
						</span>
					);
				else
					return (
						<span className="badge py-3 px-4 badge-light-danger">
							Inactive
						</span>
					);
			},
		},
		{
			name: 'Action',
			selector: (row) => row.id,
			width: '15%',
			sortable: false,
			grow: 2,
			cell: (row) => (
				<>
					<button
						type="button"
						className="btn btn-sm"
						data-kt-menu-trigger="click"
						data-kt-menu-placement="bottom-end"
						onClick={() => MenuComponent.reinitialization()}
					>
						<i className="fi fi-rs-menu-dots fs-6" />
					</button>
					<div
						className="menu menu-sub menu-sub-dropdown menu-column menu-gray-600 menu-state-bg-primary fw-bold w-150px py-2"
						data-kt-menu="true"
					>
						<div className={`menu-item`}>
							<a
								className="menu-link"
								onClick={() => editHandler(row.id)}
								data-bs-toggle="offcanvas"
								data-bs-target="#formCanvas"
								aria-controls="offcanvasExample"
							>
								Edit
							</a>
						</div>
						<div className={`separator my-2`}></div>
						<div className={`menu-item`}>
							<a
								className="menu-link text-danger text-hover-light "
								data-bs-toggle="modal"
								data-bs-target="#deleteModal"
								onClick={() => deleteHandler(row.id)}
							>
								Delete
							</a>
						</div>
					</div>
				</>
			),
		},
	];

	//Function to pause typing search until 0.6s befor send to API
	const searchHandler = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	const submitHandler = (dataForm: initialValues, resetForm: any) => {
		const url = dataForm?.id
			? `${getBaseUrl()}/kategori-temuan/${dataForm?.id}`
			: `${getBaseUrl()}/kategori-temuan/`;

		const formData = new FormData();
		formData.append('kode', dataForm.kode);
		formData.append('nama', dataForm.nama);
		formData.append('isaktif', dataForm.isaktif);

		saveHelper({
			url,
			dataForm: formData,
			confirm: true,
			callback: (response: any) => {
				if (response.success) {
					// refresh category list
					categoriesListRefetch();
					// reset form
					resetForm();
				}
			},
		});
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				// card requirements
				pageTitle={pageTitle}
				// datatable requirements
				searchHandler={searchHandler}
				loadingTable={categoriesListLoading}
				columns={columns}
				dataTable={categoriesList?.data}
				page={page}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				setCurrentPage={setCurrentPage}
				// form requirements
				formLoading={formLoading}
				initialValues={initialValues}
				setInitialValues={setInitialValues}
				submitHandler={submitHandler}
			/>
		</>
	);
};

export default Index;
