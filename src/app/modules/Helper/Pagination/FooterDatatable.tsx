import React from 'react';
import LoaderPagination from '../LoaderComponents/LoaderPagination';

type Props = {
	data: any;
	page: any;
	rowsPerPage: number;
	currentPage: number;
	lastPage: number;
	total: number;
	setRowsPerPage: (rowPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
};

const FooterDatatable: React.FC<Props> = ({
	data,
	page,
	rowsPerPage,
	currentPage,
	setCurrentPage,
	setRowsPerPage,
	lastPage,
	total,
}) => {
	if (!data) return <LoaderPagination />;
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-lg-6 d-lg-flex align-items-center d-none">
					<p className="d-block">
						<span className="text-muted">Showing</span>
						<span className="text-dark mx-1">
							{data?.data ? data?.data.length : data.length}
						</span>
						<span className="text-muted">data out of</span>
						<span className="text-dark mx-1">{page?.total}</span>
					</p>
				</div>
				<div className="col-lg-4 col-md-6 d-flex gap-3 align-items-center justify-content-lg-end justify-content-center my-2">
					<span className="text-muted">Show</span>
					<select
						className="form-select form-select-solid form-select-sm w-100px text-dark"
						value={rowsPerPage}
						onChange={(e) => setRowsPerPage(Number(e.target.value))}
					>
						<option value="10" className="py-2 h-50px ">
							10
						</option>
						<option value="25" className="py-2 h-50px ">
							25
						</option>
						<option value="50" className="py-2 h-50px ">
							50
						</option>
					</select>
					<span className="text-muted">Data / Page</span>
				</div>
				<div className="col-lg-2 col-md-6 d-flex gap-3 align-items-center justify-content-lg-end justify-content-center my-2">
					<button
						className="btn btn-sm btn-light"
						type="button"
						onClick={(e: any) => {
							e.preventDefault();
							setCurrentPage(currentPage - 1);
						}}
						disabled={Number(currentPage) === 1}
					>
						<i className="bi bi-arrow-left-short fs-1"></i>
					</button>
					<p className="d-lg-none">
						Showing <span>{data?.length}</span> data out of{' '}
						<span>{page?.total}</span>
					</p>
					<button
						className="btn btn-sm btn-light"
						type="button"
						onClick={(e: any) => {
							e.preventDefault();
							setCurrentPage(currentPage + 1);
						}}
						disabled={currentPage === lastPage}
					>
						<i className="bi bi-arrow-right-short fs-1"></i>
					</button>
				</div>
			</div>
		</div>
	);
};

export default FooterDatatable;
