import React from 'react';
import { ErrorMessage, Field } from 'formik';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
	handleDiscard: () => void;
	errors: any;
	touched: any;
	values?: any;
	setFieldValue?: any
};

const AuditDetails: React.FC<Props> = ({
	handleDiscard,
	errors,
	touched,
	values,
	setFieldValue
}: Props) => {
	return (
		<>
			<div className="card">
				<div className="card-header border-bottom border-2 d-flex justify-content-between align-items-center">
					<div className="d-flex flex-row align-items-center">
						<i
							className="fi fi-rs-clipboard-list fs-6 pt-1 me-2"
							style={{ color: '#133C69' }}
						/>
						<h3 className="mt-2 pl-4">Program Detail</h3>
					</div>
				</div>
				<div className="card-body">
					<div className="row">
						<div className="col-12 mb-5">
							<label
								htmlFor="judul"
								className="form-label form-label-sm fw-bold"
							>
								Program Name
							</label>
							<Field
								name="judul"
								className={`form-control form-control-sm form-control-solid ${
									errors.judul && touched.judul
										? 'is-invalid'
										: ''
								}`}
								placeholder="Insert Template Audit Name"
								autoComplete="off"
							/>
							{errors.judul && touched.judul ? (
								<div className="invalid-feedback">
									{errors.judul}
								</div>
							) : null}
						</div>
						<div className="col-12 mb-5">
							<label
								htmlFor="tujuan"
								className="form-label form-label-sm fw-bold"
							>
								Audit Goals
							</label>
							{/* <Field
								name="tujuan"
								rows="5"
								as="textarea"
								className={`form-control form-control-sm form-control-solid ${
									errors.tujuan && touched.tujuan
										? 'is-invalid'
										: ''
								}`}
								placeholder="Insert Audit Goals"
							/>
							{errors.tujuan && touched.tujuan ? (
								<div className="invalid-feedback">
									{errors.tujuan}
								</div>
							) : null} */}
							<CkEditor setFieldValue={setFieldValue} fieldName={`tujuan`} value={values.tujuan} />
							<p className="text-danger">
								<ErrorMessage name="tujuan" />
							</p>
						</div>
						<div className="col-lg-6">
							<label
								htmlFor="pendahuluan"
								className="form-label form-label-sm fw-bold"
							>
								Preliminary
							</label>
							{/* <Field
								name="pendahuluan"
								rows="5"
								placeholder="Preliminary"
								as="textarea"
								className={`form-control form-control-sm form-control-solid ${
									errors.pendahuluan && touched.pendahuluan
										? 'is-invalid'
										: ''
								}`}
							/> */}
							{/* {errors.pendahuluan && touched.pendahuluan ? (
								<div className="invalid-feedback">
									{errors.pendahuluan}
								</div>
							) : null} */}
							<CkEditor setFieldValue={setFieldValue} fieldName={`pendahuluan`} value={values.pendahuluan} />
							<p className="text-danger">
								<ErrorMessage name="pendahuluan" />
                        	</p>
						</div>
						<div className="col-lg-6">
							<label
								htmlFor="kriteria"
								className="form-label form-label-sm fw-bold"
							>
								Criteria
							</label>
							{/* <Field
								name="kriteria"
								rows="5"
								placeholder="Criteria"
								as="textarea"
								className={`form-control form-control-sm form-control-solid ${
									errors.kriteria && touched.kriteria
										? 'is-invalid'
										: ''
								}`}
							/> */}
							{/* {errors.kriteria && touched.kriteria ? (
								<div className="invalid-feedback">
									{errors.kriteria}
								</div>
							) : null} */}
							<CkEditor setFieldValue={setFieldValue} fieldName={`kriteria`} value={values.kriteria} />
							<p className="text-danger">
								<ErrorMessage name="kriteria" />
							</p>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default AuditDetails;
