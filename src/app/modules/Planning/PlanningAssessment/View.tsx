import React from 'react';
import { Link } from 'react-router-dom';
import TableAssessment from './TableAssessment';
import { TableColumn } from 'react-data-table-component';

type Props = {
	handlerSearch: (pencarian: string) => void;
	data: PlanningAssessementType[];
	column: TableColumn<PlanningAssessementType>[];
	isLoading: boolean;
	handleCheckSameAudit: () => void;
	loadingCheck: boolean;
	handlePeriodFilter: (period?: number) => void;
	period: any | undefined;
};

const View: React.FC<Props> = ({
	handlePeriodFilter,
	handlerSearch,
	column,
	data,
	isLoading,
	handleCheckSameAudit,
	loadingCheck,
	period,
}) => (
	<div className="container-fluid px-0">
		<div className="row">
			<div className="col-12">
				<div className="d-flex ">
					<Link
						to={'/planning/assessments'}
						className={
							'btn btn-light h-50px rounded-bottom-0 d-flex align-items-center'
						}
					>
						<i className="fi fi-br-check text-primary fs-6" />
						<span className="fs-6 fw-semibold text-primary">
							All Assesment
						</span>
					</Link>
					<Link
						to="/planning/plans"
						className={
							'btn btn-light h-50px opacity-50 rounded-bottom-0 d-flex align-items-center'
						}
					>
						<i className="bi bi-list-check text-primary fs-5" />
						<span className="fs-6 fw-semibold text-primary">
							Plan List
						</span>
					</Link>
				</div>
				<div className="card rounded-start-0">
					<TableAssessment
						column={column}
						data={data}
						handleSearch={handlerSearch}
						handlePeriodFilter={handlePeriodFilter}
						period={period}
						isLoading={isLoading}
						handleCheckSameAudit={handleCheckSameAudit}
						loadingCheck={loadingCheck}
					/>
				</div>
			</div>
		</div>
	</div>
);

export default View;
