import React from 'react';
import { useNavigate } from 'react-router-dom';
import TablePlanList from '../../PlanList/List/TablePlanList';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';

type Props = {
	handlerSearch: (pencarian: string) => void;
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
}) => {
	const navigateTo = useNavigate();
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card px-0">
						<div className="card-header px-10">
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
								idItem={selectedData?.id}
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
	);
};

export default View;
