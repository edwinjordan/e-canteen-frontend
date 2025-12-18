import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import majorApi from '../../Helper/services/api/majorApi';

import { formMajor, initialValues } from './initValues';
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
	const newInitialValues = formMajor;
	const [initialValues, setInitialValues] = useState<any>(newInitialValues);

	const {
		data: majorList,
		isLoading: majorListLoading,
		refetch: majorListRefetch,
	} = useQuery(
		['majorList', search, currentPage, rowsPerPage],
		() => majorApi.getMajors(currentPage, rowsPerPage, search),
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
			url: `${getBaseUrl()}/major/${id}`,
			headers: headersDefault,
		}).then((response) => {
			if (response?.data?.success || !response?.data?.error) {
				setFormLoading(false);
				setInitialValues(response?.data?.data);
			}
		});
	};

	const deleteHandler = (id: string) => {
		deleteHelper({
			url: `${getBaseUrl()}/major/${id}`,
			confirm: true,
			callback: (response: any) => {
				if (response.success || !response.error) {
					alertAfterAction(
						'Major',
						response?.message,
						true,
						'success'
					);
					majorListRefetch();
					MenuComponent.reinitialization();
				} else {
					alertAfterAction(
						'Major',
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
		formData.append('major_name', data.major_name);

		saveHelper({
			url:
				type === 'add'
					? `${getBaseUrl()}/major`
					: `${getBaseUrl()}/major/${data.major_id}`,
			method: type === 'add' ? 'POST' : 'PUT',
			dataForm: formData,
			callback: (response: any) => {
				if (response.success || !response.error) {
					alertAfterAction(
						'Major',
						response?.message,
						true,
						'success'
					);
					resetForm();
					setInitialValues(newInitialValues);
					majorListRefetch();
					MenuComponent.reinitialization();
				} else {
					alertAfterAction(
						'Major',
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
				return <>{pageIndex + index + 1}</>;
			},
		},
		{
			name: 'Major Name',
			selector: (row) => row.major_name,
			sortable: true,
		},
		{
			name: 'Action',
			width: '200px',
			cell: (row) => (
				<>
					<button
						onClick={() => editHandler(row.major_id)}
						className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
						data-bs-toggle="modal"
						data-bs-target="#kt_modal_form_major"
					>
						<i className="bi bi-pencil-fill fs-4"></i>
					</button>
					<button
						onClick={() => deleteHandler(row.major_id)}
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
				majorList={majorList?.data || []}
				majorListLoading={majorListLoading}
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
