import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import View from './View';
// import auditeTypeApi from '../../Helper/services/api/statusRecomendationApi';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import axios from 'axios';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import statusRecomendationApi from '../../Helper/services/api/statusRecomendationApi';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const Index = ({ breadCrumb, pageTitle }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [idCriteriaRisk, setidCriteriaRisk] = useState<string>('');
	const [selectedInfo, setSelectedInfo] = useState<any>({});
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);

	const columns: TableColumn<any>[] = [
		{
			name: 'No',
			sortable: false,
			width: '50px',
			center: true,
			cell: (row: any, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Name',
			selector: (row) => row.name,
			width: '50%',
			minWidth: '400px',
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => <span data-tag="allowRowEvents">{row.name}</span>,
		},

		{
			name: 'Status',
			selector: (row) => row.isaktif,
			width: '20%',
			minWidth: '100px',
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
					<div className="dropdown">
						<button
							className="btn btn-icon"
							type="button"
							data-bs-toggle="dropdown"
							aria-expanded="false"
						>
							<i className="fi fi-rs-menu-dots fs-6" />
						</button>
						<ul className="dropdown-menu">
							<li>
								<a
									href="#editTypeOfAuditee"
									className="dropdown-item "
									onClick={() => setSelectedInfo(row)}
									data-bs-toggle="offcanvas"
									data-bs-target="#editTypeOfAuditee"
									aria-controls="offcanvasExample"
								>
									Edit
								</a>
							</li>
							<div className="dropdown-divider"></div>
							<button
								className="dropdown-item text-danger"
								type="button"
								data-bs-toggle="modal"
								data-bs-target="#deleteModal"
								onClick={() => setSelectedInfo(row)}
							>
								Delete
							</button>
						</ul>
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
		data: statusRecomendations,
		isLoading: statusRecomendationsLoading,
		refetch: statusRecomendationsRefetch,
	} = useQuery(
		[currentPage, rowsPerPage, search],
		() =>
			statusRecomendationApi.getlStatusRecomendationlist(
				currentPage,
				rowsPerPage,
				search
			),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response.page.perPage);
			},
		}
	);

	const newInitialValues: any = {
		id: '',
		isaktif: '1',
		isopen: '1',
		name: '',
		kode: '',
		sort: '',
	};

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/status-rekomendasi/${selectedInfo?.id}`,
			headers: headersDefault,
		})
			.then((res) => {
				if (res?.data?.success) {
					statusRecomendationsRefetch();
					alertAfterAction(
						'Status Recomendation',
						res?.data?.message,
						res?.data?.success
					);
				} else {
					alertAfterAction(
						'Status Recomendation',
						res?.data?.message,
						res?.data?.success
					);
				}
			})
			.catch(() => {
				alertAfterAction(
					'Status Recomendation',
					'Somethings Wrong!',
					false
				);
			});
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				data={statusRecomendations?.data}
				column={columns}
				isLoader={statusRecomendationsLoading}
				setSubmited={setSubmitted}
				selected={selectedInfo}
				newInitialValues={newInitialValues}
				handleSearch={handleSearch}
				refetch={statusRecomendationsRefetch}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				setCurrentPage={setCurrentPage}
				currentPage={currentPage}
				page={page}
				deleteHandler={deleteHandler}
			/>
		</>
	);
};

export default Index;
