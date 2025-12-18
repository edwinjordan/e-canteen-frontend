import React, { Dispatch, SetStateAction } from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../Helper/LoaderComponents/LoaderTable';
import ExpandedTableComponent from './ExpandedTableComponent';
import CardSelected from './CardSelected';
import { usePerencanaan } from '../PerencanaanContext';
import { Card, Dropdown } from 'react-bootstrap';
import DatePicker from 'react-datepicker';

const customStyles = {
	headRow: {
		style: {
			fontSize: '14px',
			fontWeight: '600',
		},
	},
	rows: {
		style: {
			outline: '1px solid #eee',
		},
	},
};

type Props = {
	data: PlanningAssessementType[];
	column: TableColumn<PlanningAssessementType>[];
	isLoading: boolean;
	handleSearch: (pencarian: string) => void;
	handleCheckSameAudit: () => void;
	loadingCheck: boolean;
	handlePeriodFilter: (period?: number) => void;
	period: number | undefined;
};

const TableAssessment: React.FC<Props> = ({
	data,
	column,
	isLoading,
	handleSearch,
	handleCheckSameAudit,
	handlePeriodFilter,
	period,
	loadingCheck,
}) => {
	const { auditPlan, setAuditPlan } = usePerencanaan();
	return (
		<div className="postion-absolute">
			<div className="card-header d-flex align-items-center">
				<div className="col-lg-6 col-12 my-3 my-lg-0">
					<h3 className="fw-bold">Assestment List</h3>
				</div>
				<div className="col-lg-6 col-12 d-flex mb-lg-0 mb-3 justify-content-lg-end align-items-center gap-4">
					<label className="form-label-sm d-lg-block d-none">
						Search :{' '}
					</label>
					<input
						type="search"
						className="form-control form-control-sm form-control-solid w-100 w-lg-50"
						placeholder="Search.."
						onChange={(e) => handleSearch(e.target.value)}
					/>
					<Dropdown>
						<Dropdown.Toggle
							variant="primary"
							className="btn btn-sm btn-primary"
						>
							<i className="fi fi-rs-filter fs-6" />
						</Dropdown.Toggle>
						<Dropdown.Menu>
							<Card style={{ width: 400 }}>
								<Card.Header>
									<Card.Title>Filter Options</Card.Title>
								</Card.Header>
								<Card.Body>
									<label className="form-label">Period</label>
									<DatePicker
										selected={
											period ? new Date(period, 0) : null
										}
										showYearPicker
										isClearable
										dateFormat="yyyy"
										onChange={(date) => {
											handlePeriodFilter(
												date?.getFullYear()
											);
										}}
									/>
								</Card.Body>
							</Card>
						</Dropdown.Menu>
					</Dropdown>
				</div>
			</div>
			<div className="card-body py-0 px-0 ">
				<DataTable
					columns={column}
					data={data}
					customStyles={customStyles}
					progressPending={isLoading}
					progressComponent={<LoaderTable />}
					responsive={true}
					expandableRows
					expandableRowsComponent={(row: any) => (
						<ExpandedTableComponent data={row} />
					)}
					expandOnRowClicked

					// highlightOnHover
				/>
			</div>
			<div className="card-footer"></div>
			<CardSelected
				handleCheckSameAudit={handleCheckSameAudit}
				loadingCheck={loadingCheck}
			/>
		</div>
	);
};

export default TableAssessment;
