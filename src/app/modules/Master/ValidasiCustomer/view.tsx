import React from 'react';
import DataTable from 'react-data-table-component';
import { KTCard, KTCardBody } from '../../../../_metronic/helpers';

type Props = {
	customerList: any;
	customerListLoading: boolean;
	columns: any;
	page: any;
	searchHandler: any;
	setCurrentPage: any;
};

const View = ({
	customerList,
	customerListLoading,
	columns,
	page,
	searchHandler,
	setCurrentPage,
}: Props) => {
	return (
		<>
			<KTCard>
				<div className="card-header border-0 pt-6">
					<div className="card-title">
						<div className="d-flex align-items-center position-relative my-1">
							<i className="bi bi-search fs-3 position-absolute ms-5"></i>
							<input
								type="text"
								className="form-control form-control-solid w-250px ps-13"
								placeholder="Search customer"
								onChange={searchHandler}
							/>
						</div>
					</div>
					<div className="card-toolbar">
						<div className="d-flex justify-content-end">
							<span className="badge badge-light-warning fs-6">
								Customer Pending Validation
							</span>
						</div>
					</div>
				</div>
				<KTCardBody className="py-4">
					<DataTable
						columns={columns}
						data={customerList}
						progressPending={customerListLoading}
						pagination
						paginationServer
						paginationTotalRows={page?.totalRows}
						onChangePage={(page) => setCurrentPage(page)}
						paginationPerPage={page?.perPage}
						paginationDefaultPage={page?.currentPage}
						highlightOnHover
						pointerOnHover
					/>
				</KTCardBody>
			</KTCard>
		</>
	);
};

export default View;
