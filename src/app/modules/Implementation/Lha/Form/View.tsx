import React from 'react';
import LhaDataTable from './LhaDataTable';
import { TableColumn } from 'react-data-table-component';
import { Form, Formik } from 'formik';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';

type Props = {
	initialValues: any;
	data: Array<LhaAdd>;
	columns: TableColumn<LhaAdd>[];
	navigate: (url: any) => void;
	disableAllGenerate: boolean;
	changeHandler: (event: any, values: any) => void;
	submitHandler: (values: any) => void;
	toSelect: () => void;
	selectedRow: any;
};

const View: React.FC<Props> = ({
	initialValues,
	data,
	columns,
	navigate,
	disableAllGenerate,
	changeHandler,
	submitHandler,
	toSelect,
	selectedRow,
}) => (
	<Formik
		initialValues={initialValues}
		enableReinitialize
		onSubmit={(values: any) => submitHandler(values)}
	>
		{({ values, setFieldValue }) => (
			<Form onChange={(event: any) => changeHandler(event, values)}>
				<div className="card">
					<div className="card-header d-flex align-items-center justify-content-between">
						<span className="fs-4 fw-bold">
							<button
								onClick={() => navigate(-1)}
								type="button"
								className="btn btn-outline btn-outline-primary btn-icon btn-sm me-5"
							>
								<i className="bi bi-arrow-left"></i>
							</button>
							Final Report{' '}
						</span>
						<div className="w-25 d-flex flex-center gap-3">
							<label
								htmlFor=""
								className="form-label form-label-sm pt-2"
							>
								Search :
							</label>
							<input
								type="search"
								name=""
								id=""
								className="form-control form-control-sm form-control-solid w-75"
								placeholder="Search..."
							/>
						</div>
					</div>
					<LhaDataTable data={data} columns={columns} />
					<ModalConfirmation
						idModal="generateModal"
						selectedName={selectedRow?.judul}
						menu="Final Report"
						handlerGenerate={toSelect}
						typeModal="generate"
					/>
				</div>
				<div
					className="fixed-bottom bg-white px-10 py-5"
					style={{ zIndex: 50 }}
				>
					<div className="w-100 d-flex justify-content-end ps-20 pe-10">
						<button
							type={disableAllGenerate ? 'button' : 'submit'}
							className="btn btn-sm btn-primary"
							disabled={disableAllGenerate}
						>
							Generate Checked Task
						</button>
					</div>
				</div>
			</Form>
		)}
	</Formik>
);

export default View;
