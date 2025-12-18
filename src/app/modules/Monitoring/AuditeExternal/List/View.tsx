import React from 'react';
import TableList from '../../../Monitoring/AuditeExternal/TableList';
import { Link } from 'react-router-dom';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';
import { Card, Dropdown } from 'react-bootstrap';
import FormSearchUnit from './FormSearchUnit';

type Props = {
	units: any;
	columns: Array<any>;
	data: Array<AuditExternalDataList>;
	isLoading: boolean;
	currentPage: number;
	setCurrentPage: any;
	rowsPerPage: number;
	setRowsPerPage: any;
	page: any;
};

const View: React.FC<Props> = ({
	units,
	columns,
	data,
	isLoading,
	currentPage,
	setCurrentPage,
	rowsPerPage,
	setRowsPerPage,
	page,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header d-flex align-items-center">
							<span className="w-lg-25 w-100 fs-4 fw-bold">
								External Audit
							</span>
							<div className=" w-lg-50 w-100 d-flex align-items-center justify-content-end gap-3">
								<label className="form-label-sm">
									Search Name :{' '}
								</label>
								<input
									type="search"
									className="form-control form-control-sm form-control-solid w-lg-250px"
									placeholder="Search..."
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
									to="./add"
									className="btn btn-sm btn-primary "
								>
									<i className="fi fi-rs-plus mb-1 fs-6" />
									Add Audit
								</Link>
							</div>
						</div>
						<div className="card-body p-0 pb-5 overflow-auto">
							<TableList
								data={data}
								columns={columns}
								isLoading={isLoading}
							/>
						</div>
						<div className="card-footer">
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
				</div>
			</div>
		</div>
	);
};

export default View;
