import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../../modules/Helper/LoaderComponents/LoaderTable';
import CreateForm from '../../../modules/Master/Auditee/CreateForm';
import EditForm from '../../../modules/Master/Auditee/EditForm';
import { initialValues } from '../../../modules/Master/Auditee/InitValues';
import FooterDatatable from '../../../modules/Helper/Pagination/FooterDatatable';
import ModalConfirmation from '../../../modules/Helper/Modal/ModalConfirmation';

type Props = {
	idAudite: string;
	setSubmited: (callback: (prevValue: number) => number) => void;
	comboAuditees: AuditeesType[];
	handleSearch: (event: React.ChangeEvent) => void;
	columns: TableColumn<AuditeesType>[];
	auditees: AuditeesType[];
	auditeesLoading: boolean;
	selectedInfo: any;
	page: any;
	rowsPerPage: number;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	editAudite: initialValues;
	loaderAudite: boolean;
	comboStaffs: Array<Staff>;
	refetch: any;
	handlerDelete: () => void;
	onLoadCombobox: () => void;
	sortValue: string;
	setSortValue: React.Dispatch<React.SetStateAction<string>>;
};

const customStyles = {
	headCells: {
		style: {
			fontSize: '14px',
			fontWeight: '600',
		},
	},
};

const View = ({
	idAudite,
	setSubmited,
	comboAuditees,
	handleSearch,
	columns,
	auditees,
	auditeesLoading,
	page,
	rowsPerPage,
	setRowsPerPage,
	setCurrentPage,
	editAudite,
	loaderAudite,
	comboStaffs,
	refetch,
	handlerDelete,
	onLoadCombobox,
	sortValue,
	setSortValue,
}: Props) => (
	<div className="container-fluid px-0">
		<div className="row">
			<CreateForm
				setSubmited={setSubmited}
				options={comboAuditees}
				comboStaffs={comboStaffs}
				refetch={refetch}
			/>
			<EditForm
				comboStafss={comboStaffs}
				setSubmited={setSubmited}
				idAudite={idAudite}
				options={comboAuditees}
				editAudite={editAudite}
				loaderAudite={loaderAudite}
				refetch={refetch}
			/>
			{/* Table */}
			<div className="col-12">
				<div className="card">
					<div className="card-header p-5 d-flex align-items-center justify-contetnt-end">
						<div className="col-12 col-lg-6 my-lg-0 my-5">
							<span className="fs-4 fw-bold">Auditee Data</span>
						</div>
						<div className="col-12 col-lg-6 d-lg-flex align-items-center justify-content-center justify-content-lg-end gap-5">
							<label className="form-label-sm d-none d-lg-block  my-lg-0 my-5">
								Search:
							</label>
							<input
								type="search"
								placeholder="Search.."
								onChange={(e) => handleSearch(e)}
								className="form-control form-control-sm form-control-solid w-100 w-lg-25 mb-2 mb-lg-0"
							/>
							<button
								className="btn btn-sm btn-primary w-100 w-lg-auto"
								data-bs-toggle="offcanvas"
								data-bs-target="#addAudite"
								aria-controls="offcanvasExample"
							>
								<i className="fi fi-rs-plus fs-6 pe-4" />
								Add Auditee
							</button>
						</div>
					</div>
					<div className="card-body w-100 overflow-auto p-0">
						<DataTable
							columns={columns}
							data={auditees}
							highlightOnHover
							pagination={false}
							className="min-w-800px min-h-200px"
							progressPending={auditeesLoading}
							progressComponent={<LoaderTable />}
							customStyles={customStyles}
							onSort={(column: any, sortDirection: string) => {
								console.log('column', column);
								setSortValue(
									`${column.sortField}.${sortDirection}`
								);
							}}
						/>
						<ModalConfirmation
							typeModal="delete"
							idModal="deleteModal"
							handlerDelete={handlerDelete}
						/>
					</div>
					<div className="card-footer">
						<FooterDatatable
							data={auditees}
							page={page}
							currentPage={page?.currentPage}
							lastPage={page?.lastPage}
							total={page?.total}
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

export default View;
