import axios from 'axios';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import React from 'react';
import FormSidbar1 from '../../Helper/LoaderComponents/FormSidbar1';
import { headersMultipart } from '../../Helper/services/utils';
import { initialValues, url, ValidationAudite } from './InitValues';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

type Props = {
	options: AuditeesType[];
	idAudite: string;
	setSubmited: (callback: (prevValue: number) => number) => void;
	editAudite: initialValues;
	loaderAudite: boolean;
	comboStafss: Array<Staff>;
	refetch: any;
};

const EditForm: React.FC<Props> = ({
	options,
	idAudite,
	editAudite,
	loaderAudite,
	comboStafss,
	refetch,
}) => {
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="editAudite"
			aria-labelledby="editAuditeLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="editAuditeLabel">
					Edit Auditee
				</h5>
				<button
					type="button"
					className="btn-close text-reset"
					data-bs-dismiss="offcanvas"
					aria-label="Close"
				></button>
			</div>
			<div className="offcanvas-body">
				{loaderAudite ? (
					<FormSidbar1 />
				) : (
					<Formik
						initialValues={{
							name: editAudite?.name,
							parent: editAudite?.parent || '',
							kode: editAudite?.kode,
							isaktif: editAudite?.isaktif,
							kepalaAudite: editAudite?.kepalaAudite || '',
						}}
						validateOnMount
						validationSchema={ValidationAudite}
						enableReinitialize={true}
						onSubmit={async (values, { resetForm }) => {
							const formData = new FormData();
							formData.append('name', values.name);
							formData.append('parent', values.parent);
							formData.append('kode', values.kode);
							formData.append('isaktif', values.isaktif);
							formData.append(
								'kepalaAudite',
								values.kepalaAudite
							);

							await axios({
								method: 'POST',
								url: `${url}/audite/${idAudite}`,
								headers: headersMultipart,
								data: formData,
							}).then((res) => {
								if (res?.data?.success) {
									refetch();
									alertAfterAction(
										'Add Auditee',
										res?.data?.message,
										true
									);
									// close slider after action
									document
										.getElementById('editAudite')
										?.classList.remove('show');
									document
										.querySelector('.offcanvas-backdrop')
										?.classList.remove('show');
								} else {
									alertAfterAction(
										'Add Auditee',
										res?.data?.message,
										true
									);
								}
							});
						}}
					>
						{({ isValid, validateForm, setFieldTouched }) => {
							const touchedAllFields = () => {
								const fields = [
									'name',
									'parent',
									'kode',
									'isaktif',
									'kepalaAudite',
								];

								fields.forEach((field) => {
									setFieldTouched(field);
								});
							};

							const handleSubmitButtonEdit = () => {
								touchedAllFields();

								validateForm().then((err) => {
									if (Object.keys(err).length === 0) {
										return null;
									} else {
										alertAfterAction(
											'Add Auditee',
											'Please fill all form',
											false
										);
										return;
									}
								});
							};

							return (
								<Form>
									<div className="container">
										<div className="row">
											<div className="col-12 h-80px">
												<label
													htmlFor="kode"
													className="form-label"
												>
													Code
												</label>
												<Field
													name="kode"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert Code"
													autoComplete="off"
												/>
												<ErrorMessage name="kode">
													{() => (
														<span className="text-danger">
															*Required !
														</span>
													)}
												</ErrorMessage>
											</div>
											<div className="col-12 h-80px">
												<label
													htmlFor="name"
													className="form-label"
												>
													Auditee Name
												</label>
												<Field
													name="name"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert Audite Name"
													autoComplete="off"
												/>
												<ErrorMessage name="kode">
													{() => (
														<span className="text-danger">
															*Required !
														</span>
													)}
												</ErrorMessage>
											</div>
											<div className="col-12 h-80px">
												<label
													htmlFor="kepalaAudites"
													className="form-label"
												>
													Supervisor Auditee
												</label>
												<Field
													name="kepalaAudite"
													as="select"
													className="form-control form-control-sm bg-light border-0"
												>
													<option value="">
														None
													</option>
													{comboStafss?.map(
														(staf: Staff) => {
															return (
																<option
																	value={
																		staf.id
																	}
																	key={
																		staf.id
																	}
																>
																	{staf.name}
																</option>
															);
														}
													)}
												</Field>
												<ErrorMessage name="kepalaAudite">
													{() => (
														<span className="text-danger">
															*Required !
														</span>
													)}
												</ErrorMessage>
											</div>
											<div className="col-12 h-80px">
												<label
													htmlFor="parent"
													className="form-label"
												>
													Parent Name
												</label>
												<Field
													name="parent"
													as="select"
													className="form-control form-control-sm bg-light border-0"
												>
													<option value="">
														None
													</option>
													{options?.map(
														(
															item: AuditeesType
														) => {
															return (
																<option
																	value={
																		item.id
																	}
																	key={
																		item.id
																	}
																	className={
																		idAudite ===
																		item.id
																			? 'd-none'
																			: ''
																	}
																>
																	{item.name}
																</option>
															);
														}
													)}
												</Field>
											</div>
											<div className="col-12 h-80px">
												<label
													htmlFor="name"
													className="form-label"
												>
													Status
												</label>
												<div className="form-chec w-100 d-flex gap-10">
													<label
														htmlFor=""
														className="form-check-label"
													>
														<Field
															name="isaktif"
															type="radio"
															value="0"
															className="form-check-input ps-5"
														/>
														<span className="ps-3">
															Non Active
														</span>
													</label>
													<label
														htmlFor=""
														className="form-check-label"
													>
														<Field
															name="isaktif"
															type="radio"
															value="1"
															className="form-check-input ps-5"
														/>
														<span className="ps-3">
															Active
														</span>
													</label>
												</div>
												<ErrorMessage name="kode">
													{() => (
														<span className="text-danger">
															*Required !
														</span>
													)}
												</ErrorMessage>
											</div>
											<div className="col-lg-12 text-center">
												<button
													className="btn btn-sm btn-primary d-inline px-10"
													data-bs-toggle={
														isValid ? 'modal' : null
													}
													data-bs-target={
														isValid
															? '#editModal'
															: null
													}
													type="button"
													onClick={
														handleSubmitButtonEdit
													}
												>
													Save
												</button>
											</div>
										</div>

										{isValid ? (
											<ModalConfirmation
												idModal="editModal"
												menu="Edit Auditee"
												typeModal="submit"
											/>
										) : (
											<></>
										)}
									</div>
								</Form>
							);
						}}
					</Formik>
				)}
			</div>
		</div>
	);
};

export default EditForm;
