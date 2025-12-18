import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import View from './View';
import findingsRatingApi from '../../Helper/services/api/findingsRatingApi';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const Index = ({ breadCrumb, pageTitle }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [selectedInfo, setSelectedInfo] = useState<any>({});
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);

	const columns: TableColumn<FindingRatingType>[] = [
		{
			name: 'No',
			sortable: false,
			width: '50px',
			center: true,
			cell: (row: FindingRatingType, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Name',
			selector: (row: FindingRatingType) => row.name,
			width: '60%',
			minWidth: '400px',
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => (
				<div data-tag="allowRowEvents" className="d-flex flex-column">
					<span className="fw-bold">{row.name}</span>
					<small className="fst-italic">{row.kode}</small>
				</div>
			),
		},
		{
			name: 'Name',
			selector: (row: FindingRatingType) => row.isaktif,
			width: '20%',
			sortable: true,
			center: true,
			grow: 2,
			ignoreRowClick: true,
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
			selector: (row) => row.id,
			width: '15%',
			sortable: false,
			grow: 2,
			cell: (row) => (
				<>
					<button
						className="btn btn-icon"
						type="button"
						aria-expanded="false"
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
						<div className="menu-item">
							<a
								href="#editTypeOfAuditee"
								className="menu-link"
								onClick={() => setSelectedInfo(row)}
								data-bs-toggle="offcanvas"
								data-bs-target="#editTypeOfAuditee"
								aria-controls="offcanvasExample"
							>
								Edit
							</a>
						</div>
						<div className={`separator my-2`} />
						<div className="menu-item">
							<a
								className="menu-link text-danger text-hover-light"
								data-bs-toggle="modal"
								data-bs-target="#deleteModal"
								onClick={() => setSelectedInfo(row)}
							>
								Delete
							</a>
						</div>
					</div>
				</>
			),
		},
	];

	const handleSearch = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	const {
		data: findingsRating,
		isLoading: findingsRatingLoading,
		refetch: findingsRatingRefetch,
	} = useQuery(
		['findingsRating', submitted],
		() => findingsRatingApi.getAllFindingsRating(currentPage, rowsPerPage),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response.page.perPage);
			},
		}
	);

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/rating-temuan/${selectedInfo?.id}`,
			headers: headersDefault,
		})
			.then((res) => {
				if (res?.data?.success) {
					findingsRatingRefetch(); //untuk mentrigger useEffect
					alertAfterAction(
						'Finding Rates',
						res?.data?.messages,
						res?.data?.success
					);
				} else {
					alertAfterAction(
						'Finding Rates',
						res?.data?.messages,
						res?.data?.success
					);
				}
			})
			.catch(() => {
				alertAfterAction('Finding Rates', 'Somethings Wrong!', false);
			});
	};

	const newInitialValues: FindingRatingType = {
		id: '',
		name: '',
		isaktif: '1',
		kode: '',
		tipe: 0,
		sort: '0',
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				data={findingsRating?.data}
				column={columns}
				isLoader={findingsRatingLoading}
				setSubmited={setSubmitted}
				selected={selectedInfo}
				newInitialValues={newInitialValues}
				refetch={findingsRatingRefetch}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				currentPage={currentPage}
				setCurrentPage={setCurrentPage}
				page={page}
				handlerDelete={deleteHandler}
			/>
		</>
	);
};

export default Index;
