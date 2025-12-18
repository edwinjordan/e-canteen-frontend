import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useMutation, useQuery } from 'react-query';
import View from './View';
import findingsTypeApi from '../../Helper/services/api/findingsTypeApi';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { formFindingFindingTypes, initialValues } from './initValues';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';
import findingCategoriesApi from '../../Helper/services/api/findingCategoriesApi';
import { deleteHelper, saveHelper } from '../../Helper/Action/actionHandler';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const Index = ({ pageTitle, breadCrumb }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [timer, setTimer] = useState<any>(null);
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	// form requirements
	const [formLoading, setFormLoading] = useState<boolean>(false);
	const newInitialValues = formFindingFindingTypes;
	const [initialValues, setInitialValues] = useState<any>(newInitialValues);

	const {
		data: findingsType,
		isLoading: findingsTypeLoading,
		refetch: findingsTypeRefetch,
	} = useQuery(
		['findingsType', search, rowsPerPage, currentPage],
		() =>
			findingsTypeApi.getAllFindingsType(
				search,
				currentPage,
				rowsPerPage
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response.page.perPage);
			},
		}
	);

	const editHandler = async (id: string) => {
		setFormLoading(true);
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/tipe-temuan/${id}`,
			headers: headersDefault,
		}).then((response) => {
			if (response?.data?.success) {
				// set loading page
				setFormLoading(false);
				findingsTypeRefetch();
				// set data values
				setInitialValues(response?.data?.data);
			}
		});
	};
	const deleteHandler = (id: string) => {
		deleteHelper({
			url: `${getBaseUrl()}/tipe-temuan/${id}`,
			confirm: true,
			callback: (res: any) => {
				if (res.success) {
					// refresh category list
					if (res?.success) {
						alertAfterAction(
							'Finding Types',
							res?.messages,
							res?.success
						);
						findingsTypeRefetch();
					}
				}
			},
		});
	};

	const columns: TableColumn<FindingsType>[] = [
		{
			name: 'No',
			sortable: false,
			width: '5%',
			center: true,
			cell: (row: FindingsType, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Type Name',
			selector: (row: FindingsType) => row.nama,
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => (
				<div data-tag="allowRowEvents" className="d-flex flex-column">
					<span className="fw-semibold">{row.nama}</span>
					<small className="fst-italic">{row.kode}</small>
				</div>
			),
		},
		{
			name: 'Category',
			selector: (row: FindingsType) => row.kategoriTemuanNama,
			width: '25%',
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
		},
		{
			name: 'Status',
			selector: (row: FindingsType) => row.isaktif,
			width: '20%',
			sortable: true,
			cell: (row) => {
				if (Number(row.isaktif) === 1)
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
			selector: (row: FindingsType) => row.id,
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
								data-bs-target="#formFindingTypes"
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

	const searchHandler = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	const {
		data: comboFindingCategories,
		isLoading: comboFindingCategoriesLoading,
		refetch: comboFindingCategoriesRefetch,
	} = useQuery(
		['comboFindingCategories'],
		() => findingCategoriesApi.comboFindingCategories(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const submitHandler = (dataForm: initialValues) => {
		const url = dataForm?.id
			? `${getBaseUrl()}/tipe-temuan/${dataForm?.id}`
			: `${getBaseUrl()}/tipe-temuan/`;

		const formData = new FormData();
		formData.append('kode', dataForm.kode);
		formData.append('nama', dataForm.nama);
		formData.append('kategoriId', dataForm.kategoriId);
		formData.append('isaktif', dataForm.isaktif);

		saveHelper({
			url,
			dataForm: formData,
			confirm: true,
			callback: (response: any) => {
				if (response.success) {
					// refresh findig type list
					findingsTypeRefetch();
					// reset form
					// resetForm();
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
				loadingTable={findingsTypeLoading}
				columns={columns}
				dataTable={findingsType?.data}
				page={page}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				setCurrentPage={setCurrentPage}
				// form requirements
				formLoading={formLoading}
				comboFindingCategories={comboFindingCategories}
				initialValues={initialValues}
				setInitialValues={setInitialValues}
				submitHandler={submitHandler}
			/>
		</>
	);
};

export default Index;
