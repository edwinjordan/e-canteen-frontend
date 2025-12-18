import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import CreateForm from '../../../modules/Master/FindingsRating/CreateForm';
import EditForm from '../../../modules/Master/FindingsRating/EditForm';
import LoaderTable from '../../../modules/Helper/LoaderComponents/LoaderTable';
import FooterDatatable from '../../../modules/Helper/Pagination/FooterDatatable';
import ModalConfirmation from '../../../modules/Helper/Modal/ModalConfirmation';

type Props = {
	data: Array<FindingRatingType>;
	column: TableColumn<FindingRatingType>[];
	isLoader: boolean;
	setSubmited: (callback: (prevValue: number) => number) => void;
	selected: FindingRatingType;
	newInitialValues: FindingRatingType;
	refetch: any;
	rowsPerPage: number;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	page: any;
	currentPage: number;
	handlerDelete: () => void;
};

const View: React.FC<Props> = ({
	data,
	column,
	isLoader,
	setSubmited,
	selected,
	newInitialValues,
	refetch,
	rowsPerPage,
	setRowsPerPage,
	setCurrentPage,
	page,
	currentPage,
	handlerDelete,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header p-5 d-flex align-items-center justify-contetnt-end">
							<div className="col-12 col-lg-6 my-lg-0 my-5">
								<span className="fs-4 fw-bold">
									Findings Rate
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
								/>
								<button
									className="btn btn-sm btn-primary w-100 w-lg-auto"
									data-bs-toggle="offcanvas"
									data-bs-target="#addTypeOfAuditee"
									aria-controls="offcanvasExample"
								>
									<i className="fi fi-rs-plus fs-6 pe-4" />
									Add Findings Rate
								</button>
								<CreateForm
									menuName="Create Activity Type"
									endpoint="rating-temuan"
									refetch={refetch}
									initialValues={newInitialValues}
								/>
								<EditForm
									menuName="Edit Finding Rating"
									selected={selected}
									refetch={refetch}
									endpoint="rating-temuan"
								/>
								<ModalConfirmation
									typeModal="delete"
									idModal="deleteModal"
									handlerDelete={handlerDelete}
									selectedName={selected?.name}
								/>
							</div>
						</div>
						<div className="card-body p-0 pb-4 overflow-auto">
							<DataTable
								data={data}
								columns={column}
								highlightOnHover
								progressPending={isLoader}
								progressComponent={<LoaderTable />}
								className="min-h-200px min-w-700px"
							/>
						</div>
						<div className="card-footer">
							<FooterDatatable
								data={data}
								page={page}
								rowsPerPage={rowsPerPage}
								currentPage={currentPage}
								lastPage={page.lastPage}
								setCurrentPage={setCurrentPage}
								setRowsPerPage={setRowsPerPage}
								total={page.total}
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default View;
