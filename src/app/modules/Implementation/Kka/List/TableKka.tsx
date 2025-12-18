import React, { useEffect, useState } from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import { Link } from 'react-router-dom';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';
import { useQuery } from 'react-query';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import ModalHistory from '../../../Helper/History/ModalHistory';
import kkaApi from '../../../Helper/services/api/kkaApi';
import dayjs from 'dayjs';
import { MenuComponent } from '../../../../../_metronic/assets/ts/components';

interface Props {
	search?: string;
	kkasLoading?: boolean;
	kkas?: any;
	currentPage: number;
	rowsPerPage: number;
}

const customStyles = {
	headRow: {
		style: {
			fontSize: '14px',
			fontWeight: '700',
		},
	},
	rows: {
		style: {
			outline: '1px solid #eee',
		},
	},
};

const TableKka: React.FC<Props> = ({
	kkasLoading,
	kkas,
	currentPage,
	rowsPerPage,
}) => {
	const [historyRowId, setHistoryRowId] = useState<string>('');

	const {
		data: historiesData,
		isLoading: historiesDataLoading,
		refetch: historiesDataRefetch,
	} = useQuery(['historiesData'], () => kkaApi.getHistoryKka(historyRowId), {
		refetchOnWindowFocus: false,
		enabled: !!historyRowId,
		onSuccess: (response) => { },
		onError: (err) => {
			alertAfterAction(
				'Cant Get History',
				'Somethings get wrong!',
				false
			);
		},
	});

	useEffect(() => {
		if (historyRowId !== '') {
			historiesDataRefetch();
		}
	}, [historyRowId, historiesDataRefetch]);

	const columns: TableColumn<KkaDataTable>[] = [
		{
			name: 'A/N',
			selector: (row) => row.noSt,
			width: '10%',
			grow: 2,
			cell: (row: KkaDataTable, rowIndex: number) => {
				if (row.noSt !== null)
					return (
						<span className="fw-semibold text-muted">
							{row.noSt}
						</span>
					);
				else return <span className="fw-semibold text-muted">-</span>;
			},
		},
		{
			name: 'Audit',
			selector: (row: KkaDataTable) => row.judul,
			sortable: true,
			grow: 2,
			cell: (row) => {
				return (
					<div className="d-flex flex-column">
						<span className="d-flex fw-bold">{row.judul}</span>
						<small className="d-flex text-muted fs-8">
							{row?.auditePath?.map(
								(item: string, index: number) => {
									return (
										<label
											key={item}
											className={
												index !==
													row.auditePath.length - 1
													? 'pe-1'
													: 'fw-bold pe-5'
											}
										>
											{index !== row.auditePath.length - 1
												? `${item};`
												: item}
										</label>
									);
								}
							)}
						</small>
					</div>
				);
			},
		},
		{
			name: 'Audit Status',
			selector: (row: KkaDataTable) => row.auditStatusName,
			sortable: true,
			width: '15%',
			cell: (row: KkaDataTable) => {
				const colorStatus = (statusName: string): string => {
					switch (statusName) {
						case 'Disiapkan':
							return 'dark';
						case 'Berlangsung':
							return 'warning';
						case 'Selesai':
							return 'success';
						case 'Ditutup':
							return 'info';
						default:
							return 'dark';
					}
				};

				return (
					<span
						className={`badge py-3 px-4 badge-light-${colorStatus(
							row.auditStatusName
						)}`}
						style={{ textTransform: 'capitalize' }}
					>
						{row.auditStatusName}
					</span>
				);
			},
		},
		{
			name: 'Paper Progress',
			selector: (row: KkaDataTable) => row.progress,
			sortable: true,
			width: '25%',
			hide: 768,
			cell: (row: KkaDataTable) => (
				<div className="d-flex flex-column w-100">
					<small className="fw-light text-gray-500 fw-semibold pb-1">
						Progress
					</small>
					<div
						className="bg-gray-300 rounded-pill h-15px cursor-default"
						data-bs-toggle="tooltip"
						data-bs-placement="bottom"
						data-bs-custom-class="custom-tooltip"
						data-bs-title={`Progress ${row.progress == null ? 0 : row.progress
							}%.`}
					>
						<div
							className={`${row.progress == 100
									? `bg-success`
									: `bg-warning`
								} h-15px text-white rounded-pill`}
							style={{
								width: `${row.progress == null ? 0 : row.progress
									}%`,
							}}
						>
							<small className="d-flex flex-center">
								{row.progress == null ? '0.00' : row.progress} %
							</small>
						</div>
					</div>
				</div>
			),
		},
		{
			name: 'Created at',
			selector: (row: KkaDataTable) => row.createdAt,
			width: '10&',
			center: true,
			sortable: true,
			allowOverflow: true,
			cell: (row: KkaDataTable) => {
				return (
					<div className="text-center">
						<p className="mb-0 fw-medium">
							{dayjs(row.createdAt).format('DD MMM YYYY, HH:mm')}
						</p>
					</div>
				);
			},
		},
		{
			name: 'Action',
			selector: (row: KkaDataTable) => row.id,
			width: '10%',
			center: true,
			button: true,
			allowOverflow: true,
			cell: (row: KkaDataTable) => (
				<>
					<button
						className="btn btn-sm btn-icon btn-bg-light btn-active-color-primary"
						type="button"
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
							<Link to={`./${row.id}`} className="menu-link">
								Open
							</Link>
						</div>
						<div className="menu-item">
							<a
								className="menu-link"
								data-bs-toggle="modal"
								data-bs-target="#history"
								onClick={() => {
									setHistoryRowId(row.id);
									historiesDataRefetch;
								}}
							>
								History
							</a>
						</div>
					</div>
					<ModalHistory
						data={historiesData}
						isLoading={historiesDataLoading}
					/>
				</>
			),
		},
	];

	if (kkasLoading) return <LoaderTable />;

	return (
		<DataTable
			columns={columns}
			data={kkas}
			customStyles={customStyles}
			responsive={true}
			className="min-h-250px"
		/>
	);
};

export default TableKka;
