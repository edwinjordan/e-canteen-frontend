import React from 'react';
import { Link } from 'react-router-dom';
import DataTable, { TableColumn } from 'react-data-table-component';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import FormSearchUnit from './FormSearchUnit';
import { Card, Dropdown } from 'react-bootstrap';

type Props = {
	units: any;
	handleSearch: (pencarian: string) => void;
	handlerDelete: any;
	columns: TableColumn<SpecialAudite>[];
	selected: SpecialAudite;
	data: SpecialAudite[];
	isLoading: boolean;
	page: any;
	currentPage: number;
	rowsPerPage: number;
	setCurrentPage: any;
	setRowsPerPage: any;
	customStyles: any;
	setSortValue: React.Dispatch<React.SetStateAction<string>>;
};
const View: React.FC<Props> = ({
	units,
	handleSearch,
	handlerDelete,
	columns,
	data,
	selected,
	isLoading,
	currentPage,
	page,
	rowsPerPage,
	setCurrentPage,
	setRowsPerPage,
	customStyles,
	setSortValue,
}) => {
	return (
		<div className="card px-0">
			<div className="card-header">
				<div className="col-lg-2 col-12 d-flex align-items-center">
					<h3 className="fw-bolder my-5 my-lg-0">
						Special Audit List
					</h3>
				</div>
				<div className="col-lg-10 col-12 d-flex flex-column flex-lg-row align-items-center justify-content-lg-end gap-3 ">
					<label
						htmlFor="search"
						className="form-label-sm fw-semibold d-none d-lg-block"
					>
						Search :{' '}
					</label>
					<input
						type="search"
						placeholder="Search..."
						className="form-control form-control-sm form-control-solid w-100 w-lg-25"
						onChange={(e) => handleSearch(e.target.value)}
					/>

					<Dropdown>
						<Dropdown.Toggle
							variant="primary"
							className="btn btn-sm btn-primary"
						>
							<i className="fi fi-rs-filter fs-6" />
						</Dropdown.Toggle>

						<Dropdown.Menu>
							<Card style={{ width: 400 }}>
								<Card.Header>
									<Card.Title>Filter Options</Card.Title>
								</Card.Header>
								<Card.Body>
									<FormSearchUnit units={units} />
								</Card.Body>
							</Card>
						</Dropdown.Menu>
					</Dropdown>

					<Link
						to={`./add`}
						className="btn btn-sm btn-primary d-block w-100 w-lg-200px"
					>
						<i className="fi fi-rs-plus fs-6 pe-4" />
						Add New
					</Link>
				</div>
			</div>
			<div className="card-body p-0 overflow-auto">
				<ModalConfirmation
					typeModal="delete"
					idItem={selected?.id}
					idModal="deleteModal"
					handlerDelete={handlerDelete}
					menu="Special Audite"
					selectedName={selected?.auditeName}
				/>
				<DataTable
					className="min-h-200px min-w-1000px"
					columns={columns}
					data={data}
					customStyles={customStyles}
					progressPending={isLoading}
					responsive
					progressComponent={<LoaderTable />}
					highlightOnHover={true}
					onSort={(column, sortDirection) => {
						setSortValue(`${column.sortField}.${sortDirection}`);
					}}
				/>
			</div>
			<div className="card-footer p-5">
				<FooterDatatable
					currentPage={currentPage}
					data={data}
					lastPage={page?.lastPage}
					page={page}
					rowsPerPage={rowsPerPage}
					setCurrentPage={setCurrentPage}
					setRowsPerPage={setRowsPerPage}
					total={page?.total}
				/>
			</div>
		</div>
	);
};

export default View;
