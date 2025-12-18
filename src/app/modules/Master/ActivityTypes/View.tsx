import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import CreateForm from './form';
import LoaderTable from '../../../modules/Helper/LoaderComponents/LoaderTable';
import FooterDatatable from '../../../modules/Helper/Pagination/FooterDatatable';
import ModalConfirmation from '../../../modules/Helper/Modal/ModalConfirmation';

type Props = {
	data: Array<TypeOfActivityType>;
	column: TableColumn<TypeOfActivityType>[];
	isLoader: boolean;
	setSubmited: (callback: (prevValue: number) => number) => void;
	submitHandler: (formData: TypeOfActivityType) => void;
	selected: TypeOfActivityType;
	newInitialValues: TypeOfActivityType;
	setInitialValues: (initialValues: TypeOfActivityType) => any;
	initialValues: TypeOfActivityType;
	refetch: any;
	rowsPerPage: number;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	page: any;
	currentPage: number;
	searchHandle: (el: any) => void;
	deleteHandler: () => void;
	detailTypeLoading: boolean;
	setDetailTypeLoading: (detailTypeLoading: boolean) => void;
	comboAuditTypes: any;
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
	data,
	column,
	isLoader,
	setSubmited,
	submitHandler,
	selected,
	newInitialValues,
	setInitialValues,
	initialValues,
	refetch,
	rowsPerPage,
	setRowsPerPage,
	setCurrentPage,
	page,
	currentPage,
	searchHandle,
	deleteHandler,
	setDetailTypeLoading,
	detailTypeLoading,
	comboAuditTypes,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header p-5 d-flex align-items-center justify-contetnt-end">
							<div className="col-12 col-lg-6 my-lg-0 my-5">
								<h3 className="fw-bold">Activity Types</h3>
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
										searchHandle(event)
									}
								/>
								<button
									className="btn btn-sm btn-primary w-100 w-lg-auto"
									data-bs-toggle="offcanvas"
									data-bs-target="#addTypeOfAuditee"
									aria-controls="offcanvasExample"
									onClick={() => {
										setInitialValues(newInitialValues);
										setDetailTypeLoading(false);
									}}
								>
									<i className="fi fi-rs-plus fs-6 pe-4" />
									Add Acitvity Type
								</button>
								<CreateForm
									endpoint="jenis-kegiatan"
									refetch={refetch}
									initialValues={initialValues}
									detailTypeLoading={detailTypeLoading}
									comboAuditTypes={comboAuditTypes}
									submitHandler={submitHandler}
								/>
								<ModalConfirmation
									typeModal="delete"
									idModal="deleteModal"
									handlerDelete={deleteHandler}
									selectedName={selected?.name}
								/>
							</div>
						</div>
						<div className="card-body p-0 pb-4 overflow-auto">
							<DataTable
								data={data}
								customStyles={customStyles}
								columns={column}
								highlightOnHover
								progressPending={isLoader}
								progressComponent={<LoaderTable />}
							/>
						</div>
						<div className="card-footer p-5">
							<FooterDatatable
								data={data}
								currentPage={currentPage}
								lastPage={page.lastPage}
								total={page.total}
								page={page}
								rowsPerPage={rowsPerPage}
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
