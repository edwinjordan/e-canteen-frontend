import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../Helper/LoaderComponents/LoaderTable';
import FooterDatatable from '../../Helper/Pagination/FooterDatatable';
import CreateForm from './CreateForm';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	handleSearch: (pencarian: any) => void;
	data: Array<AccessPermissionType>;
	column: TableColumn<AccessPermissionType>[];
	customStyles: any;
	isLoader: boolean;
	setSubmited: (callback: (prevValue: number) => number) => void;
	selected: AccessPermissionType;
	newInitialValues: AccessPermissionType;
	onAdd: (resetForm: any) => void;
	refetch: any;
	rowsPerPage: number;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	page: any;
	currentPage: number;
	submitHandler: (dataForm: any, id?: string) => Promise<void>;
	handlerDelete: (id?: string) => void;
	selectingParent: any;
	checked: any;
	setChecked: any;
	expanded: any;
	setExpanded: any;
	loadMenuList: any;
	closeCanvas: any;
	toSnake: (str: string) => void;
};

const View: React.FC<Props> = ({
	handleSearch,
	data,
	column,
	customStyles,
	isLoader,
	setSubmited,
	selected,
	onAdd,
	newInitialValues,
	refetch,
	rowsPerPage,
	setRowsPerPage,
	setCurrentPage,
	currentPage,
	page,
	submitHandler,
	handlerDelete,
	selectingParent,
	checked,
	setChecked,
	expanded,
	setExpanded,
	loadMenuList,
	closeCanvas,
	toSnake,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header p-5 d-flex align-items-center justify-contetnt-end">
							<div className="col-12 col-lg-6 my-lg-0 my-5">
								<span className="fs-4 fw-bold">
									Access Permission
								</span>
							</div>
							<div className="col-12 col-lg-6 d-lg-flex align-items-center justify-content-center justify-content-lg-end gap-5">
								<label className="form-label-sm d-none d-lg-block  my-lg-0 my-5">
									Search Name:
								</label>
								<input
									type="search"
									placeholder="Search.."
									className="form-control form-control-sm form-control-solid w-100 w-lg-25 mb-2 mb-lg-0"
									onChange={handleSearch}
								/>
								<button
									className="btn btn-sm btn-primary w-100 w-lg-auto"
									data-bs-toggle="offcanvas"
									data-bs-target="#formAccessPermission"
									aria-controls="offcanvasExample"
									onClick={onAdd}
								>
									<i className="bi bi-plus-lg fw-bolder"></i>
									Add Group
								</button>
							</div>
						</div>
						<div className="card-body p-0 pb-4 overflow-auto">
							<CreateForm
								initialValues={newInitialValues}
								submitHandler={submitHandler}
								selectingParent={selectingParent}
								checked={checked}
								setChecked={setChecked}
								expanded={expanded}
								setExpanded={setExpanded}
								loadMenuList={loadMenuList}
								closeCanvas={closeCanvas}
								toSnake={toSnake}
							/>
							<DataTable
								columns={column}
								data={data}
								customStyles={customStyles}
								highlightOnHover
								progressPending={isLoader}
								progressComponent={<LoaderTable />}
								className="min-h-200px min-w-700px"
								fixedHeader
							/>
							<ModalConfirmation
								typeModal="delete"
								idModal="deleteModal"
								handlerDelete={handlerDelete}
								selectedName={selected.name}
							/>
						</div>
						<div className="card-footer">
							<FooterDatatable
								data={data}
								lastPage={page?.lastPage}
								total={page?.total}
								page={page}
								currentPage={currentPage}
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
