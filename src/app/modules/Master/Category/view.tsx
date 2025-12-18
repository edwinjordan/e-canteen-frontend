import React from 'react';
import DataTable from 'react-data-table-component';
import { KTCard, KTCardBody } from '../../../../_metronic/helpers';
import FormComponent from './form';
// import FooterDatatable from '../../Helper/Pagination/FooterDatatable';

type Props = {
	categoryList: any;
	categoryListLoading: boolean;
	columns: any;
	page: any;
	initialValues: any;
	setInitialValues: any;
	newInitialValues: any;
	saveHandler: any;
	searchHandler: any;
	setCurrentPage: any;
	formLoading: boolean;
};

const View = ({
	categoryList,
	categoryListLoading,
	columns,
	page,
	initialValues,
	setInitialValues,
	newInitialValues,
	saveHandler,
	searchHandler,
	setCurrentPage,
	formLoading,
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
								placeholder="Search category"
								onChange={searchHandler}
							/>
						</div>
					</div>
					<div className="card-toolbar">
						<button
							type="button"
							className="btn btn-primary"
							data-bs-toggle="modal"
							data-bs-target="#kt_modal_form_category"
							onClick={() => setInitialValues(newInitialValues)}
						>
							<i className="bi bi-plus-circle fs-3"></i>
							Add Category
						</button>
					</div>
				</div>
				<KTCardBody className="py-4">
					<DataTable
						columns={columns}
						data={categoryList}
						progressPending={categoryListLoading}
						pagination
						paginationServer
						paginationTotalRows={page?.totalRows}
						onChangePage={(page) => setCurrentPage(page)}
						paginationPerPage={page?.perPage}
						paginationDefaultPage={page?.currentPage}
						highlightOnHover
						pointerOnHover
					/>
					{/* <FooterDatatable page={page} /> */}
				</KTCardBody>
			</KTCard>

			<FormComponent
				initialValues={initialValues}
				saveHandler={saveHandler}
				setInitialValues={setInitialValues}
				newInitialValues={newInitialValues}
				formLoading={formLoading}
			/>
		</>
	);
};

export default View;
