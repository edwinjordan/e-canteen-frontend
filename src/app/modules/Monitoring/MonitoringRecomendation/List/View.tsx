import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';
import TableMonitoringRecomendation from './TableMonitoringRecomendation';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';

type Props = {
	search: string;
	rowsPerPage: number;
	currentPage: number;
	setCurrentPage: any;
	setRowsPerPage: any;
	page: any;
	data?: FindingRec[];
	roles?: string;
	isLoading: boolean;
	getStatusStyles: (
		statusName: string
	) =>
		| 'warning'
		| 'primary'
		| 'info'
		| 'success'
		| 'danger'
		| 'dark'
		| undefined;
};
const View: React.FC<Props> = ({
	search,
	rowsPerPage,
	currentPage,
	setCurrentPage,
	setRowsPerPage,
	isLoading,
	page,
	data,
	roles,
	getStatusStyles,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header d-flex align-items-center">
							<div className="col-xl-3 col-12">
								<span className="fs-4 fw-bold text-nowrap">
									Daftar Realization Recommendation
								</span>
							</div>
							<div className="col-lg-9 col-12 d-flex flex-column flex-lg-row align-items-center justify-content-lg-end gap-3 ">
								<label
									htmlFor="search"
									className="form-label-sm fw-semibold d-none d-lg-block"
								>
									Search :{' '}
								</label>
								<input
									type="search"
									placeholder="Search..."
									className="form-control form-control-sm form-control-solid w-100 w-lg-25"
									onChange={(e) =>
										console.log(e.target.value)
									}
								/>
							</div>
						</div>
						<div className="card-body p-0">
							{isLoading ? (
								<LoaderTable />
							) : (
								<TableMonitoringRecomendation
									data={data}
									roles={roles}
									getStatusStyles={getStatusStyles}
									isLoading={isLoading}
									rowsPerPage={rowsPerPage}
									currentPage={currentPage}
								/>
							)}
						</div>
						<div className="card-footer">
							{data && (
								<FooterDatatable
									currentPage={currentPage}
									data={data}
									lastPage={page?.lastPage}
									rowsPerPage={rowsPerPage}
									setCurrentPage={setCurrentPage}
									setRowsPerPage={setRowsPerPage}
									page={page}
									total={page?.total}
								/>
							)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default View;
