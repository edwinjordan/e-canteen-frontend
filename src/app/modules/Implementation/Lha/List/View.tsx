import React from 'react';
import { TableColumn } from 'react-data-table-component';
import LhaDataTableAuthor from './LhaDataTableAuthor';
import { Link } from 'react-router-dom';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';

type Props = {
	tableDatas?: Array<LhaList>;
	handleSearch: (event: React.ChangeEvent) => void;
	columns: TableColumn<LhaList>[];
	isChiefAudite: boolean;
	page: { lastPage: number; total: number };
	rowsPerPage: number;
	setRowsPerPage: (rowPerPage: number) => void;
	currentPage: number;
	setCurrentPage: (currentPage: number) => void;
};

const View: React.FC<Props> = ({
	tableDatas,
	columns,
	isChiefAudite,
	handleSearch,
	page,
	rowsPerPage,
	setRowsPerPage,
	currentPage,
	setCurrentPage,
}) => (
	<div className="container-fluid px-0">
		<div className="row">
			<div className="col-12">
				<div className="card">
					<div className="card-header d-flex align-items-center justify-content-between">
						<div className="col-12 col-lg-6 my-lg-0 my-5">
							<span className="fs-4 fw-bold">Final Report</span>
						</div>
						<div className="col-12 col-lg-6 d-lg-flex align-items-center justify-content-center justify-content-lg-end gap-5">
							<label className="form-label-sm d-none d-lg-block  my-lg-0 my-5">
								Search:
							</label>
							<input
								type="search"
								placeholder="Search.."
								onChange={(e) => handleSearch(e)}
								className="form-control form-control-sm form-control-solid w-100 w-lg-25 mb-2 mb-lg-0"
							/>
							<Link
								to="./add"
								className="btn btn-primary btn-sm w-100 w-lg-auto"
							>
								<i
									className="fi fi-rs-plus"
									style={{
										width: '14px',
										paddingRight: '1.5rem',
									}}
								/>{' '}
								Generate New
							</Link>
						</div>
					</div>
					<LhaDataTableAuthor data={tableDatas} columns={columns} />
					<div className="card-footer d-flex justify-content-between align-items-center py-3">
						<FooterDatatable
							currentPage={currentPage}
							data={tableDatas}
							lastPage={page?.lastPage}
							page={page}
							rowsPerPage={rowsPerPage}
							setCurrentPage={setCurrentPage}
							setRowsPerPage={setRowsPerPage}
							total={page?.total}
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
);

export default View;
