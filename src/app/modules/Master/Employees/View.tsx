import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import CreateForm from '../../../modules/Master/Employees/CreateForm';
import EditForm from '../../../modules/Master/Employees/EditForm';
import LoaderTable from '../../Helper/LoaderComponents/LoaderTable';
import FooterDatatable from '../../Helper/Pagination/FooterDatatable';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	data: Array<EmployeesType>;
	columns: TableColumn<EmployeesType>[];
	isLoader: boolean;
	setSubmited: (callback: (prevValue: number) => number) => void;
	selected: EmployeesType;
	newInitialValues: EmployeesType;
	refetch: any;
	rowsPerPage: number;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	page: any;
	total: number;
	lastPage: number;
	currentPage: number;
	setSearch: (search: string) => void;
	dataEmployee: any;
	comboPositions: Array<Positions>;
	comboRoles: Array<Role>;
	comboAuditees: Array<AuditeesType>;
	setSortValue: (sortValue: string) => void;
	isLoadingEmployee: boolean;
	handlerDelete: () => void;
	selectPegawai: any;
};

const customStyles = {
	headCells: {
		style: {
			fontSize: '14px',
			fontWeight: '600',
		},
	},
};

const View: React.FC<Props> = ({
	data,
	columns,
	isLoader,
	setSortValue,
	selected,
	newInitialValues,
	refetch,
	rowsPerPage,
	setRowsPerPage,
	setCurrentPage,
	page,
	lastPage,
	currentPage,
	total,
	setSearch,
	comboAuditees,
	comboPositions,
	comboRoles,
	dataEmployee,
	isLoadingEmployee,
	handlerDelete,
	selectPegawai,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header p-5 d-flex align-items-center justify-contetnt-end">
							<div className="col-12 col-lg-6 my-lg-0 my-5">
								<span className="fs-4 fw-bold">Staff Data</span>
							</div>
							<div className="col-12 col-lg-6 d-lg-flex align-items-center justify-content-center justify-content-lg-end gap-5">
								<label className="form-label-sm d-none d-lg-block  my-lg-0 my-5">
									Search:
								</label>
								<input
									type="search"
									placeholder="Search.."
									className="form-control form-control-sm form-control-solid w-100 w-lg-25 mb-2 mb-lg-0"
									onChange={(e) => setSearch(e.target.value)}
								/>
								<button
									className="btn btn-sm btn-primary w-100 w-lg-auto"
									data-bs-toggle="offcanvas"
									data-bs-target="#addEmployee"
									aria-controls="offcanvasExample"
								>
									<i className="fi fi-rs-plus fs-6 pe-4" />
									Add Staff
								</button>
								<CreateForm
									menuName="Create New Employee"
									endpoint="pegawai"
									refetch={refetch}
									initialValues={newInitialValues}
									comboPositions={comboPositions}
									comboRoles={comboRoles}
									comboAuditees={comboAuditees}
								/>
							</div>
						</div>
						<div className="card-body p-0 pb-4 overflow-auto">
							<DataTable
								data={data}
								columns={columns}
								highlightOnHover
								progressPending={isLoader}
								progressComponent={<LoaderTable />}
								className="min-h-200px min-w-900px"
								customStyles={customStyles}
								sortServer
								onSort={(
									column: any,
									sortDirection: string
								) => {
									setSortValue(
										`${column.sortField}.${sortDirection}`
									);
								}}
							/>
							<ModalConfirmation
								typeModal="delete"
								handlerDelete={handlerDelete}
								idModal="deleteModal"
								selectedName="permanently this employee ?"
							/>
							<EditForm
								menuName="Edit Employee"
								selected={dataEmployee}
								refetch={refetch}
								endpoint="pegawai"
								comboAuditees={comboAuditees}
								comboPositions={comboPositions}
								comboRoles={comboRoles}
								isLoadingEmployee={isLoadingEmployee}
								previewImage={dataEmployee?.photo}
							/>
						</div>
						<div className="card-footer">
							<FooterDatatable
								data={data}
								page={page}
								currentPage={currentPage}
								lastPage={lastPage}
								total={total}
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
