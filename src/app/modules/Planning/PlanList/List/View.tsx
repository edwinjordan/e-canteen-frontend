import React from 'react';
import { useNavigate } from 'react-router-dom';
import TablePlanList from './TablePlanList';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';
import { Card, Dropdown } from 'react-bootstrap';
import DatePicker from 'react-datepicker';

type Props = {
	handlerSearch: (pencarian: string) => void;
	// handlerDelete: any;
	page: any;
	currentPage: number;
	setCurrentPage: any;
	setRowsPerPage: any;
	rowsPerPage: number;
	data: Array<PkatType>;
	columns: any;
	isLoading: boolean;
	selectedData: PkatType | undefined;
	handlerDelete: (id: string) => Promise<void>;
	period: number | undefined;
	handlePeriodFilter: (period: number | undefined) => void;
};

const View: React.FC<Props> = ({
	handlerSearch,
	columns,
	data,
	isLoading,
	selectedData,
	handlerDelete,
	currentPage,
	page,
	rowsPerPage,
	setCurrentPage,
	setRowsPerPage,
	period,
	handlePeriodFilter,
}) => {
	const navigateTo = useNavigate();
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="d-flex ">
						<button
							type="button"
							onClick={() => navigateTo('/planning/assessments')}
							className={
								'btn btn-light h-50px d-flex align-items-center opacity-50 rounded-bottom-0'
							}
						>
							<i className="bi bi-check-circle-fill text-primary fs-5"></i>
							<span className="fs-6 fw-semibold text-primary">
								All Assesment
							</span>
						</button>
						<button
							type="button"
							onClick={() => navigateTo('/planning/plans')}
							className={
								'btn btn-light h-50px d-flex align-items-center rounded-bottom-0 '
							}
						>
							<i className="bi bi-list-check text-primary fs-5"></i>
							<span className="fs-6 fw-semibold text-primary">
								Plan List
							</span>
						</button>
					</div>
					<div className="col-12">
						<div className="card rounded-start-0 px-0">
							<div className="card-header px-5">
								<div className="col-lg-6 col-12 d-flex justify-content-between align-items-center my-3 my-lg-0">
									<h3 className="fw-bold">Audit Plan List</h3>
								</div>
								<div className="col-lg-6 col-12 d-flex justify-content-lg-end align-items-center gap-4">
									<label className="form-label-sm d-none d-lg-block">
										Search :{' '}
									</label>
									<input
										type="search"
										className="form-control form-control-sm form-control-solid w-100 w-lg-50"
										placeholder="Search.."
										onChange={(e: any) =>
											handlerSearch(e.target.value)
										}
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
													<Card.Title>
														Filter Options
													</Card.Title>
												</Card.Header>
												<Card.Body>
													<label className="form-label">
														Period
													</label>
													<DatePicker
														selected={
															period
																? new Date(
																		period,
																		0
																  )
																: null
														}
														showYearPicker
														isClearable
														dateFormat="yyyy"
														onChange={(date) => {
															handlePeriodFilter(
																date?.getFullYear()
															);
														}}
													/>
												</Card.Body>
											</Card>
										</Dropdown.Menu>
									</Dropdown>
								</div>
							</div>
							<div className="card-body p-0 overflow-auto">
								<TablePlanList
									columns={columns}
									data={data}
									isLoading={isLoading}
								/>
								<ModalConfirmation
									typeModal="delete"
									handlerDelete={handlerDelete}
									selectedName={selectedData?.nama}
									idModal="modalDelete"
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
		</div>
	);
};

export default View;
