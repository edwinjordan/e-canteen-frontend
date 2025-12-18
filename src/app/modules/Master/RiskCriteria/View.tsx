import React, { Dispatch, SetStateAction } from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../../modules/Helper/LoaderComponents/LoaderTable';
import EditForm from './Form';
import FooterDatatable from '../../../modules/Helper/Pagination/FooterDatatable';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	dataForm: any;
	loaderForm: boolean;
	riskCriteriaRefetch: () => void;
	setSubmitted: (callback: (prevValue: number) => number) => void;
	handleSearch: (event: React.ChangeEvent) => void;
	columns: TableColumn<TableRiskCriteriaType>[];
	riskCriteria: any;
	riskCriteriaLoading: boolean;
	selectedInfo: any;
	rowsPerPage: number;
	setRowsPerPage: (rowsPerPage: number) => void;
	setCurrentPage: (currentPage: number) => void;
	currentPage: number;
	page: any;
	handlerDelete: () => void;
	setParamTotal: (arr: any) => void;
	setTotalWeight: (num: any) => void;
	handleCount?: (paramsTotal: any) => void;
	totalWeight: number;
	submitHandler: (values: any, resetForm: any) => void;
	setIdCriteriaRisk: Dispatch<SetStateAction<string>>;
	setSortValue: Dispatch<SetStateAction<string>>;
	isEdit: boolean;
	setIsEdit: Dispatch<SetStateAction<boolean>>;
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
	dataForm,
	loaderForm,
	riskCriteriaRefetch,
	setSubmitted,
	handleSearch,
	columns,
	riskCriteria,
	riskCriteriaLoading,
	selectedInfo,
	rowsPerPage,
	setRowsPerPage,
	setCurrentPage,
	currentPage,
	page,
	handlerDelete,
	setParamTotal,
	totalWeight,
	setTotalWeight,
	submitHandler,
	setIdCriteriaRisk,
	setSortValue,
	isEdit,
	setIsEdit,
}: Props) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				{/* <CreateForm
					refetch={riskCriteriaRefetch}
					setParamTotal={setParamTotal}
					totalWeight={totalWeight}
				/> */}
				<EditForm
					isEdit={isEdit}
					setSubmitted={setSubmitted}
					dataForm={dataForm}
					totalWeight={totalWeight}
					loaderForm={loaderForm}
					setParamTotal={setParamTotal}
					submitHandler={submitHandler}
				/>
				<div className="col-lg-12 mb-10">
					<div className="card">
						<div className="card-header p-5 d-flex align-items-center justify-contetnt-end">
							<div className="col-12 col-lg-6 my-lg-0 my-5">
								<span className="fs-4 fw-bold">
									Risk Criteria
								</span>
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
									data-bs-target="#editAudite"
									aria-controls="offcanvasExample"
									onClick={() => {
										setIsEdit(false);
										setIdCriteriaRisk('');
									}}
								>
									<i className="fi fi-rs-plus fs-6 pe-4" />
									Add Risk Criteria
								</button>
							</div>
						</div>
						<div className="card-body overflow-auto p-0">
							<DataTable
								columns={columns}
								data={riskCriteria}
								highlightOnHover
								className="min-w-700px min-h-200px"
								pagination={false}
								progressPending={riskCriteriaLoading}
								progressComponent={<LoaderTable />}
								customStyles={customStyles}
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
								idModal="deleteModal"
								typeModal="delete"
								handlerDelete={handlerDelete}
								selectedName={selectedInfo?.name}
							/>
						</div>
						<div className="card-footer">
							<FooterDatatable
								data={riskCriteria}
								page={page}
								total={page?.total}
								lastPage={page?.lastPage}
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
