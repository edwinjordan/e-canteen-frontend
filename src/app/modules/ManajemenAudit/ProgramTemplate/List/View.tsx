import React from 'react';
import { TableColumn } from 'react-data-table-component';
import { Link } from 'react-router-dom';
import TableAuditTemplate from './TableAuditTemplate';
import { KTSVG } from '../../../../../_metronic/helpers';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';

type Props = {
	handleSearch: (event: React.ChangeEvent) => void;
	page: any;
	rowsPerPage: number;
	setPage: (rowsPerPage: number) => void;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	currentPage: number;
	programs: any;
	columns: TableColumn<AuditTemplateListType>[];
	programsLoading: boolean;
	selectedInfo?: AuditTemplateListType;
	onDeleteProgram: any;
};

const View: React.FC<Props> = ({
	handleSearch,
	page,
	setPage,
	rowsPerPage,
	setRowsPerPage,
	currentPage,
	setCurrentPage,
	programs,
	columns,
	programsLoading,
	selectedInfo,
	onDeleteProgram,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="card">
				<div className="card-header">
					<div className="col-lg-4 col-12 d-flex align-items-center">
						<h3 className="fw-bolder py-5">
							Program Template List
						</h3>
					</div>
					<div className="col-lg-8 col-12  d-flex align-items-center justify-content-lg-end gap-3 ">
						<label
							htmlFor="search"
							className="form-label-sm d-none d-lg-block my-2"
						>
							Search :{' '}
						</label>
						<input
							id="search"
							type="search"
							placeholder="Search.."
							className="form-control form-control-sm form-control-solid w-100 w-lg-25"
							onChange={(e) => handleSearch(e)}
						/>
						<Link
							to="./add"
							className="btn btn-sm btn-primary d-none d-lg-block w-30"
						>
							<i className="fi fi-rs-plus fs-6 me-2" />
							Add Program Template
						</Link>
					</div>
					<div className="d-lg-none w-100 my-3">
						<Link
							to="/audit-management/audit-khusus/add"
							className="btn btn-sm btn-primary w-100"
						>
							<i className="fi fi-rs-plus fs-6 me-2" />
							Add Program Template
						</Link>
					</div>
				</div>
				<TableAuditTemplate
					programs={programs}
					columns={columns}
					programsLoading={programsLoading}
				/>

				<ModalConfirmation
					typeModal="delete"
					handlerDelete={() => onDeleteProgram()}
					selectedName={selectedInfo?.judul}
					idModal="deleteModal"
					menu="Audit Program"
				/>
				<div className="card-footer d-flex align-items-center py-5">
					<FooterDatatable
						currentPage={currentPage}
						data={programs?.data}
						page={page}
						lastPage={page?.lastPage}
						rowsPerPage={rowsPerPage}
						setCurrentPage={setCurrentPage}
						setRowsPerPage={setRowsPerPage}
						total={page?.total}
					/>
				</div>
			</div>
		</div>
	);
};

export default View;
