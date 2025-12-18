import React from 'react';
import TableReviewPreparation from './TableReviewPreparation';
import { TableColumn } from 'react-data-table-component';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';
import ModalHistory from '../../../Helper/History/ModalHistory';

type Props = {
	dataReviewAuditPreparation: ReviewAuditPreparation[];
	columns: TableColumn<ReviewAuditPreparation>[];
	handleSearch: (event: React.ChangeEvent) => void;
	page: any;
	rowsPerPage: number;
	setRowsPerPage: (rowPerPage: number) => void;
	currentPage: number;
	setCurrentPage: (currentPage: number) => void;
	isLoading: boolean;
	dataHistory: any;
	selectedRow: any;
};

const View: React.FC<Props> = ({
	columns,
	dataReviewAuditPreparation,
	page,
	rowsPerPage,
	setRowsPerPage,
	currentPage,
	setCurrentPage,
	isLoading,
	dataHistory,
	selectedRow,
	handleSearch,
}) => {
	return (
		<>
			<div className="container-fluid px-0">
				<div className="row card">
					<div className="card-header">
						<div className="col-lg-8 col-12 d-flex align-items-center my-lg-0 my-3">
							<h4>Audit List</h4>
						</div>
						<div className="col-lg-4 col-12 d-flex flex-center justify-content-end my-3">
							<input
								type="search"
								className="form-control form-control-sm form-control-solid"
								placeholder="Search..."
								onChange={(e) => handleSearch(e)}
							/>
						</div>
					</div>
					<div className="card-body p-0">
						<TableReviewPreparation
							isLoading={isLoading}
							columns={columns}
							dataReviewPreparation={dataReviewAuditPreparation}
						/>
					</div>
					<div className="card-footer">
						<FooterDatatable
							currentPage={currentPage}
							setCurrentPage={setCurrentPage}
							data={dataReviewAuditPreparation}
							lastPage={page?.lastPage}
							page={page}
							rowsPerPage={rowsPerPage}
							setRowsPerPage={setRowsPerPage}
							total={page?.total}
						/>
					</div>
				</div>
			</div>
		</>
	);
};

export default View;
