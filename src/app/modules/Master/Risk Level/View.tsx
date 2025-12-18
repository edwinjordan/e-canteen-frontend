import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import CreateForm from './Form';
import LoaderTable from '../../../modules/Helper/LoaderComponents/LoaderTable';
import FooterDatatable from '../../../modules/Helper/Pagination/FooterDatatable';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	data: Array<LevelResikoGropShowAll>;
	column: TableColumn<LevelResikoGropShowAll>[];
	isLoader: boolean;
	setSubmited: (callback: (prevValue: number) => number) => void;
	selected: LevelResikoType;
	defaultInitialValues: any;
	setNewInitialValues: any;
	newInitialValues: LevelResikoType;
	refetch: any;
	rowsPerPage: number;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	currentPage: number;
	submitHandler: (data: any, endpoint: string) => Promise<void>;
	page: any;
	initialData: any;
	updateHandler: (data: any, id: string) => Promise<void>;
	deleteHandler: () => Promise<void>;
	searchHandler: (search: string) => void;
};

const View: React.FC<Props> = ({
	data,
	column,
	isLoader,
	selected,
	defaultInitialValues,
	setNewInitialValues,
	newInitialValues,
	refetch,
	rowsPerPage,
	setRowsPerPage,
	setCurrentPage,
	currentPage,
	page,
	submitHandler,
	initialData,
	deleteHandler,
	updateHandler,
	searchHandler,
}) => {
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

	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header p-5 d-flex align-items-center justify-contetnt-end">
							<div className="col-12 col-lg-6 my-lg-0 my-5">
								<h3 className="fw-bold">Risk Level</h3>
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
									data-bs-target="#addRiskLevelGroup"
									aria-controls="offcanvasExample"
									onClick={() =>
										setNewInitialValues(
											defaultInitialValues
										)
									}
								>
									<i className="fi fi-rs-plus fs-6 pe-4" />
									Add Risk Level
								</button>
								<CreateForm
									initialValues={newInitialValues}
									endpoint="level-resiko-grup"
									submitHandler={submitHandler}
									updateHandler={updateHandler}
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
								className="min-h-200px min-w-700px"
							/>
						</div>
						<div className="card-footer p-3">
							<FooterDatatable
								data={data}
								lastPage={page?.lastPage}
								currentPage={currentPage}
								total={page?.total}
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
