import React from 'react';
import FilterForm from './FilterForm';
import TableAuditPreapartion from './TableAuditPreapartion';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';
import ModalHistory from '../../../Helper/History/ModalHistory';
import LoaderPagination from '../../../Helper/LoaderComponents/LoaderPagination';
import { useLocation, useNavigate } from 'react-router-dom';

type Props = {
	allStatus: any;
	handlerFilter: any;
	tahunPkat: any;
	yearNow: number;
	columns: any;
	data: any;
	isLoading: boolean;
	initialValues: any;
	selectedData?: any;
	historiesData?: any;
	currentPage?: any;
	page?: any;
	setCurrentPage?: any;
	rowsPerPage?: any;
	setRowsPerPage?: any;
};

const View: React.FC<Props> = ({
	allStatus,
	columns,
	data,
	handlerFilter,
	isLoading,
	tahunPkat,
	yearNow,
	initialValues,
	selectedData,
	historiesData,
	currentPage,
	page,
	setCurrentPage,
	rowsPerPage,
	setRowsPerPage,
}) => {
	return (
		<>
			<div className="row mb-10">
				<div className="col-12">
					<div className="card">
						<div className="card-header d-flex align-items-center px-5">
							<h3 className="fw-bolder">Search Audit</h3>
						</div>
						<div className="card-body">
							<FilterForm
								allStatus={allStatus}
								handlerFilter={handlerFilter}
								tahunPkat={tahunPkat}
								yearNow={yearNow}
								initialValues={initialValues}
							/>
						</div>
					</div>
				</div>
			</div>
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header d-flex align-items-center justify-content-between px-5">
							<h3 className="fw-bolder">Audit List</h3>
						</div>
						<div className="card-body p-0 min-h-200px">
							<TableAuditPreapartion
								columns={columns}
								data={data}
								isLoading={isLoading}
							/>
						</div>
						<div className="card-footer p-5">
							{isLoading ? (
								<LoaderPagination />
							) : (
								<FooterDatatable
									currentPage={currentPage}
									data={data}
									lastPage={page?.lastPage}
									page={page}
									rowsPerPage={rowsPerPage}
									setCurrentPage={setCurrentPage}
									setRowsPerPage={setRowsPerPage}
									total={page?.total}
								/>
							)}
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default View;
