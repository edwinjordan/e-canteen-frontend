import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import { Link } from 'react-router-dom';
import programApi from '../../../Helper/services/api/programApi';
import View from './View';
import dayjs from 'dayjs';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../../Helper/services/utils';
// import Swal from 'sweetalert2';

const ProgramTemplatePage = () => {
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const [search, setSearch] = useState<string>('');
	const [timer, setTimer] = useState<any>(null);
	const [selectedInfo, setSelectedInfo] = useState<AuditTemplateListType>();

	const {
		data: programs,
		isLoading: programsLoading,
		refetch: programsRefetch,
	} = useQuery(
		['programs', currentPage, search],
		() => programApi.getProgramsList(currentPage, search),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const deleteProgram = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/audit-program-template/${selectedInfo?.id}`,
			headers: headersDefault,
		}).then((res) => {
			if (res?.data?.success) {
				programsRefetch();
				alertAfterAction(
					'Program Template',
					res?.data?.message,
					res?.data?.success
				);
			} else {
				alertAfterAction(
					'Program Template',
					res?.data?.message,
					res?.data?.success
				);
			}
		});
	};

	const columns: TableColumn<AuditTemplateListType>[] = [
		{
			name: 'No.',
			sortable: false,
			selector: (row: AuditTemplateListType) => row.no,
			width: '5%',
			right: true,
			cell: (row: AuditTemplateListType, rowIndex: number) => {
				return (
					<span>
						{rowIndex + 1 + (currentPage - 1) * rowsPerPage}
					</span>
				);
			},
		},
		{
			name: 'Template Name',
			selector: (row: AuditTemplateListType) => row.judul,
			width: '55%',
			sortable: true,
			grow: 2,
		},
		{
			name: 'Last Edited',
			selector: (row: AuditTemplateListType) => row.updatedAt,
			width: '25%',
			center: true,
			sortable: true,
			cell: (row: AuditTemplateListType) => {
				return (
					<div className="text-center">
						<p className="mb-0 fs-7 fw-bold">
							by {row.createdByName}
						</p>
						<p className="mb-0 fs-8">
							{dayjs(row.updatedAt).format('DD MMM YYYY, HH:MM')}
						</p>
					</div>
				);
			},
		},
		{
			name: 'Action',
			selector: (row: AuditTemplateListType) => row.id,
			width: '15%',
			sortable: false,
			cell: (row) => (
				<div className={`dropdown-center'}`}>
					<button
						className="btn btn-sm"
						type="button"
						data-bs-toggle="dropdown"
						aria-expanded="false"
					>
						<i className="fi fi-rs-menu-dots fs-6" />
					</button>
					<ul className="dropdown-menu">
						<Link to={`./edit/${row.id}`} className="dropdown-item">
							Edit
						</Link>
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
			),
		},
	];

	//Function to pause typing search until 0.6s befor send to API
	const handleSearch = (pencarian: any) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setSearch(pencarian.target.value);
			}, 600)
		);
	};

	return (
		<View
			selectedInfo={selectedInfo}
			handleSearch={handleSearch}
			page={page}
			setPage={setPage}
			setRowsPerPage={setRowsPerPage}
			rowsPerPage={rowsPerPage}
			currentPage={currentPage}
			setCurrentPage={setCurrentPage}
			programs={programs}
			columns={columns}
			programsLoading={programsLoading}
			onDeleteProgram={deleteProgram}
		/>
	);
};

export default ProgramTemplatePage;
