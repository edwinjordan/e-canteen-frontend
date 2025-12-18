import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../Helper/LoaderComponents/LoaderTable';
import FooterDatatable from '../../Helper/Pagination/FooterDatatable';
import FormFindingType from './Form';
import { formFindingFindingTypes, initialValues } from './initValues';

type Props = {
	// page requirements
	pageTitle?: string;
	// datatable requiremenst
	searchHandler: (param: any) => void;
	loadingTable?: boolean;
	columns?: any;
	dataTable?: any;
	page?: any;
	rowsPerPage?: number;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	// form requirements
	formLoading?: boolean;
	comboFindingCategories?: any;
	initialValues?: any;
	setInitialValues: (formData: initialValues) => void;
	submitHandler: (dataForm: initialValues) => void;
};

const customStyles = {
	headRow: {
		style: {
			fontSize: '14px',
			fontWeight: '700',
		},
	},
	rows: {
		style: {
			outline: '1px solid #eee',
		},
	},
};

const View: React.FC<Props> = ({
	// page requirements
	pageTitle,
	// datatable requirements
	searchHandler,
	loadingTable,
	columns,
	dataTable,
	page,
	setRowsPerPage,
	setCurrentPage,
	// form requirements
	formLoading,
	comboFindingCategories,
	initialValues,
	setInitialValues,
	submitHandler,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header p-5 d-flex align-items-center justify-contetnt-end">
							<div className="col-12 col-lg-6 my-lg-0 my-5">
								<span className="fs-4 fw-bold">
									Findings Types List
								</span>
							</div>
							<div className="col-12 col-lg-6 d-lg-flex align-items-center justify-content-center justify-content-lg-end gap-5">
								<label className="form-label-sm d-none d-lg-block  my-lg-0 my-5">
									Search:
								</label>
								<input
									type="search"
									placeholder="Search.."
									className="form-control form-control-sm form-control-solid w-100 w-lg-25 mb-2 mb-lg-0"
									onChange={(event: any) =>
										searchHandler(event)
									}
								/>
								<button
									className="btn btn-sm btn-primary w-100 w-lg-auto"
									data-bs-toggle="offcanvas"
									data-bs-target="#formFindingTypes"
									aria-controls="offcanvasExample"
									onClick={() => {
										setInitialValues(
											formFindingFindingTypes
										);
									}}
								>
									<i className="fi fi-rs-plus fs-6 pe-4" />
									Add Findings Type
								</button>
								{/* Form Input */}
								<FormFindingType
									formTitle={pageTitle}
									formLoading={formLoading}
									initialValues={initialValues}
									comboFindingCategories={
										comboFindingCategories
									}
									submitHandler={submitHandler}
								/>
							</div>
						</div>
						<div className="card-body p-0 pb-4 overflow-auto">
							<DataTable
								customStyles={customStyles}
								data={dataTable}
								columns={columns}
								className="min-w-700px min-h-200px"
								highlightOnHover
								progressPending={loadingTable}
								progressComponent={<LoaderTable />}
							/>
						</div>
						<div className="card-footer p-5">
							<FooterDatatable
								data={dataTable}
								currentPage={page?.currentPage}
								lastPage={page?.lastPage}
								total={page?.total}
								page={page}
								rowsPerPage={page?.perPage}
								setCurrentPage={setCurrentPage}
								setRowsPerPage={setRowsPerPage}
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default View;
