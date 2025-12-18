import React from 'react';
import { Link } from 'react-router-dom';
import FormFilter1 from '../../../Helper/LoaderComponents/FormFilter1';
import FormSearchUnit from './FormSearchUnit';
import TableAssesment from './TableAssesment';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';

type Props = {
	units: any;
	unitAudite: any;
	setCurrentPage: any;
	currentPage: number;
	setRowsPerPage: any;
	rowsPerPage: number;
	page: any;
	data: any;
	isLoading: boolean;
	isFormLoading: boolean;
	columns: any;
	selectedDelete: any;
	handlerDelete: any;
};

const View = ({
	units,
	unitAudite,
	setCurrentPage,
	currentPage,
	setRowsPerPage,
	rowsPerPage,
	page,
	data,
	isLoading,
	isFormLoading,
	columns,
	selectedDelete,
	handlerDelete,
}: Props) => {
	return (
		<div className="container-fluid">
			<div className="row mb-5">
				<div className="card p-0">
					<div className="card-header d-flex align-items-center">
						<h3>Search Risk Assessment</h3>
					</div>
					<div className="card-body pt-5">
						{isFormLoading ? (
							<FormFilter1 />
						) : (
							<FormSearchUnit units={units} />
						)}
					</div>
				</div>
			</div>
			<div className="row">
				<div className="card p-0">
					<div className="card-header d-flex justify-content-between align-items-center">
						<h3>Risk Assessment List</h3>
						<div className="px-4 d-flex justify-content-end align-items-center gap-4">
							<Link
								to={'./add'}
								className="btn btn-sm btn-primary"
							>
								<i className="fi fi-rs-plus me-2 fs-6" />
								New Assessment
							</Link>
						</div>
					</div>
					<TableAssesment
						data={data?.data}
						isLoading={isLoading}
						columns={columns}
					/>
					<ModalConfirmation
						typeModal="delete"
						handlerDelete={handlerDelete}
						selectedName={selectedDelete?.auditeName}
						menu="Risk Assessment"
						idModal="deleteModal"
					/>
					<div className="card-footer">
						{!data?.data ? (
							<></>
						) : (
							<FooterDatatable
								currentPage={currentPage}
								page={page}
								lastPage={page?.lastPage}
								rowsPerPage={rowsPerPage}
								setCurrentPage={setCurrentPage}
								setRowsPerPage={setRowsPerPage}
								total={page?.total}
								data={data}
							/>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default View;
