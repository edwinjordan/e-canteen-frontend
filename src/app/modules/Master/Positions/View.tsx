import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../Helper/LoaderComponents/LoaderTable';
import CreateForm from '../Positions/CreateForm';
import EditForm from '../Positions/EditForm';
import { initialValues } from '../Positions/InitValues';
import FooterDatatable from '../../Helper/Pagination/FooterDatatable';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	idPositions: string;
	setSubmited: (callback: (prevValue: number) => number) => void;
	comboPositions: Positions[];
	handleSearch: (event: React.ChangeEvent) => void;
	columns: TableColumn<Positions>[];
	positions: Positions[];
	positionsLoading: boolean;
	selectedInfo: any;
	page: any;
	rowsPerPage: number;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	editpositions: initialValues;
	loaderpositions: boolean;
	// comboStaffs: Array<Staff>;
	refetch: any;
	handlerDelete: () => void;
	onLoadCombobox: () => void;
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
	idPositions,
	setSubmited,
	comboPositions,
	handleSearch,
	columns,
	positions,
	positionsLoading,
	page,
	rowsPerPage,
	setRowsPerPage,
	setCurrentPage,
	editpositions,
	loaderpositions,
	// comboStaffs,
	refetch,
	handlerDelete,
	onLoadCombobox,
}: Props) => (
	<div className="container-fluid px-0">
		<div className="row">
			<CreateForm
				setSubmited={setSubmited}
				comboPositions={comboPositions}
				// comboStaffs={comboStaffs}
				refetch={refetch}
			/>
			<EditForm
				comboPositions={comboPositions}
				// comboStafss={comboStaffs}
				setSubmited={setSubmited}
				idPositions={idPositions}
				options={comboPositions}
				editPositions={editpositions}
				loaderPositions={loaderpositions}
				refetch={refetch}
			/>
			{/* Table */}
			<div className="col-12">
				<div className="card">
					<div className="card-header p-5 d-flex align-items-center justify-contetnt-end">
						<div className="col-12 col-lg-6 my-lg-0 my-5">
							<span className="fs-4 fw-bold">Positions Data</span>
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
								data-bs-target="#addPosition"
								aria-controls="offcanvasExample"
							>
								<i className="fi fi-rs-plus fs-6 pe-4" />
								Add Position
							</button>
						</div>
					</div>
					<div className="card-body w-100 overflow-auto p-0">
						<DataTable
							columns={columns}
							data={positions}
							highlightOnHover
							pagination={false}
							className="min-w-800px min-h-200px"
							progressPending={positionsLoading}
							progressComponent={<LoaderTable />}
							customStyles={customStyles}
						/>
						<ModalConfirmation
							typeModal="delete"
							idModal="deleteModal"
							handlerDelete={handlerDelete}
						/>
					</div>
					<div className="card-footer">
						<FooterDatatable
							data={positions}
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
