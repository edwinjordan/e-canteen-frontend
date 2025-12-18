import { useRef, useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import View from './View';
import auditeTypeApi from '../../Helper/services/api/auditeType';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';
import { PageTitle } from '../../../../_metronic/layout/core';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const TypeAudit = ({ pageTitle, breadCrumb }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [submitted, setSubmitted] = useState<number>(0);
	const [timer, setTimer] = useState<any>(null);
	const [selectedInfo, setSelectedInfo] = useState<any>({});
	const [page, setPage] = useState<any>([]);
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	const newInitialValues: AuditType = {
		id: '',
		isaktif: '1',
		name: '',
		kode: '',
		sort: '',
	};
	const [initialValues, setInitialValues] = useState<any>(newInitialValues);
	const closeElement = useRef();

	const columns: TableColumn<AuditType>[] = [
		{
			name: 'No',
			sortable: false,
			width: '5%',
			center: true,
			cell: (row: AuditType, rowIndex: number) => {
				return <span>{row.no}</span>;
			},
		},
		{
			name: 'Name',
			selector: (row) => row.name,
			sortable: true,
			grow: 2,
			ignoreRowClick: true,
			cell: (row) => (
				<>
					<div className="d-flex flex-column">
						<span className="fw-semibold" data-tag="allowRowEvents">
							{row.name}
						</span>
						<span
							className="fw-semibold text-muted fs-8"
							data-tag="allowRowEvents"
						>
							{row.kode}
						</span>
					</div>
				</>
			),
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
								onClick={() => setInitialValues(row)}
								data-bs-toggle="offcanvas"
								data-bs-target="#addAuditType"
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
		data: auditType,
		isLoading: auditTypeLoading,
		refetch: auditTypeRefetch,
	} = useQuery(
		['auditType', search, currentPage, submitted, rowsPerPage],
		() => auditeTypeApi.getAuditeTypeList(search, currentPage, rowsPerPage),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response.page.perPage);
			},
		}
	);

	const submitHandler = async (formData: AuditType) => {
		const url =
			formData?.id && formData?.id != ''
				? `${getBaseUrl()}/tipe-audit/${formData.id}`
				: `${getBaseUrl()}/tipe-audit/`;

		await axios({
			method: 'POST',
			url,
			headers: headersDefault,
			data: formData,
		})
			.then((res) => {
				alertAfterAction(
					'Audit Type',
					res?.data?.message,
					res?.data?.success
				);
				if (res?.data?.success) auditTypeRefetch();
			})
			.catch((res) => {
				alertAfterAction('Audite Types', 'Somethings Wrong!', false);
			});
	};

	const deleteHandler = async () => {
		await axios({
			method: 'DELETE',
			url: `${getBaseUrl()}/tipe-audit/${selectedInfo?.id}`,
			headers: headersDefault,
		})
			.then((res) => {
				if (res?.data?.success) {
					auditTypeRefetch();
					alertAfterAction(
						'Risk Level',
						res?.data?.message,
						res?.data?.success
					);
				} else {
					alertAfterAction(
						'Risk Level',
						res?.data?.message,
						res?.data?.success
					);
				}
			})
			.catch(() => {
				alertAfterAction('Risk Level', 'Somethings Wrong!', false);
			});
	};

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				data={auditType?.data}
				column={columns}
				isLoader={auditTypeLoading}
				newInitialValues={newInitialValues}
				initialValues={initialValues}
				setInitialValues={setInitialValues}
				submitHandler={submitHandler}
				refetch={auditTypeRefetch}
				rowsPerPage={rowsPerPage}
				setRowsPerPage={setRowsPerPage}
				setCurrentPage={setCurrentPage}
				page={page}
				handleSearch={handleSearch}
				handelDelete={deleteHandler}
			/>
		</>
	);
};

export default TypeAudit;
