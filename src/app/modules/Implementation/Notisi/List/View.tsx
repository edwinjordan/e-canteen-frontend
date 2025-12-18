import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';

type Props = {
	dataNotisi: any;
	handleSearch: (event: React.ChangeEvent) => void;
	columns: TableColumn<NotisiTable>[];
	page: { lastPage: number; total: number };
	rowsPerPage: number;
	setRowsPerPage: (rowPerPage: number) => void;
	currentPage: number;
	setCurrentPage: (currentPage: number) => void;
};

const View = ({
	dataNotisi,
	columns,
	handleSearch,
	page,
	rowsPerPage,
	setRowsPerPage,
	currentPage,
	setCurrentPage,
}: Props) => (
	<div className="container-fluid px-0">
		<div className="row">
			<div className="col-12">
				<div className="card">
					<div className="card-header d-flex align-items-center justify-content-between">
						<span className="fs-4 fw-bold my-5 my-0">
							Input Notisi
						</span>
						<div className="w-100 w-lg-25 d-flex flex-center gap-3">
							<label
								htmlFor=""
								className="form-label form-label-sm d-none d-lg-block"
							>
								Search :
							</label>
							<input
								type="search"
								onChange={(e) => handleSearch(e)}
								className="form-control form-control-sm form-control-solid w-lg-75 w-100"
								placeholder="Search..."
							/>
						</div>
					</div>
					<div className="card-body p-0">
						<DataTable
							data={dataNotisi}
							columns={columns}
							className="min-h-200px"
						/>
					</div>
					<div className="card-footer d-flex justify-content-between align-items-center py-3">
						<FooterDatatable
							currentPage={currentPage}
							data={dataNotisi}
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
