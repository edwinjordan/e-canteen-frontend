import { ErrorMessage, Field, FieldArray, Form, Formik } from 'formik';
import React from 'react';
import AccessList from './AccessList';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	initialValues: any;
	submitHandler: any;
	selectingParent: any;
	checked: any;
	setChecked: any;
	expanded: any;
	setExpanded: any;
	loadMenuList: any;
	closeCanvas: any;
	toSnake: any;
};

const CreateForm: React.FC<Props> = ({
	closeCanvas,
	initialValues,
	submitHandler,
	selectingParent,
	checked,
	setChecked,
	expanded,
	setExpanded,
	loadMenuList,
	toSnake,
}) => {
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="formAccessPermission"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					Create Access Permission
				</h5>
				<button
					type="button"
					className="btn-close text-reset"
					data-bs-dismiss="offcanvas"
					ref={closeCanvas}
					aria-label="Close"
				></button>
			</div>
			<div className="offcanvas-body pb-0 position-relative">
				<Formik
					initialValues={initialValues}
					enableReinitialize={true}
					// validationSchema={ValidationAudite}
					onSubmit={(values, { resetForm }) =>
						submitHandler(values, resetForm)
					}
				>
					{({ values, setFieldValue }) => (
						<Form>
							<div className="container">
								<div className="row">
									{/* <div className="col-12 h-80px">
										<label
											htmlFor="code"
											className="form-label"
										>
											Code Name
										</label>
										
										<ErrorMessage name="code">
											{() => (
												<span className="text-danger text-end">
													*Required !
												</span>
											)}
										</ErrorMessage>
									</div> */}
									<div className="col-12 h-80px">
										<label
											htmlFor="name"
											className="form-label"
										>
											Group Name
										</label>
										<Field
											name="name"
											className="form-control form-control-sm bg-light border-0"
											placeholder="Insert Group Name"
											autoComplete="off"
										/>
										<p className="text-muted mt-1 fs-8">
											<span className="pe-2 ">
												Code :
											</span>
											{toSnake(values.name)}
										</p>
										<ErrorMessage name="name">
											{() => (
												<p className="text-danger text-end">
													*Required !
												</p>
											)}
										</ErrorMessage>
									</div>
									{/* <div className="col-12 col-lg-5 mb-5">
										<label
											htmlFor="isaktif"
											className="form-label form-label-sm w-100"
										>
											Status
										</label>
										<label className="form-check form-switch form-check-custom form-check-solid me-10">
											<input
												className="form-check-input"
												type="checkbox"
												role="switch"
												name={`isaktif`}
												value={values.isaktif}
												onChange={() => {
													if (values.isaktif === 0) {
														setFieldValue(
															`isaktif`,
															1
														);
													} else {
														setFieldValue(
															`isaktif`,
															0
														);
													}
												}}
											/>
											{values.isaktif === 0 ? (
												<span className="badge badge-light-danger badge-sm ms-3">
													Inactive
												</span>
											) : (
												<span className="badge badge-light-success badge-sm ms-3">
													Active
												</span>
											)}
										</label>
									</div> */}
									<div className="col-lg-12 my-4">
										<label
											htmlFor=""
											className="form-label form-label-sm"
										>
											Access List
										</label>
										<FieldArray name="lists">
											{() => (
												<AccessList
													values={values}
													checked={values}
													setChecked={setFieldValue}
													expanded={expanded}
													setExpanded={setExpanded}
													loadMenuList={loadMenuList}
												/>
											)}
										</FieldArray>
									</div>
								</div>
							</div>
							<div
								className="position-sticky bg-white pt-4 w-100 h-150px text-center"
								style={{ bottom: 0 }}
							>
								<button
									className="btn btn-sm btn-primary d-inline w-150px "
									data-bs-toggle="modal"
									data-bs-target="#submitModal"
									type="button"
									onClick={() =>
										setFieldValue(
											'code',
											toSnake(values.name)
										)
									}
								>
									Save
								</button>
							</div>

							<ModalConfirmation
								idModal="submitModal"
								menu="Create Group Access"
								typeModal="submit"
							/>
						</Form>
					)}
				</Formik>
			</div>
		</div>
	);
};

export default CreateForm;
