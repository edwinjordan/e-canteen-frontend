import React, { useRef, useState } from 'react';
import axios from 'axios';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { getBaseUrl, headersMultipart } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';
import { ValidationEmployee } from './InitValues';

type Props = {
	initialValues: any;
	selected?: any;
	submitHandler?: any;
	menuName?: string;
	refetch: any;
	endpoint: string;
	comboPositions: Array<Positions>;
	comboRoles: Array<Role>;
	comboAuditees: Array<AuditeesType>;
};
const CreateForm: React.FC<Props> = ({
	initialValues,
	endpoint,
	comboPositions,
	comboRoles,
	comboAuditees,
	refetch,
}) => {
	const [previewImage, setPreviewImage] = useState(
		'/media/avatars/150-3.jpg'
	);
	const [image, setImage] = useState<any>();
	const [saveImage, setSaveImage] = useState(null);
	const formRef = useRef<HTMLFormElement>();
	const offcanvasRef = useRef<HTMLElement>();

	function handleUploudChange(e: any) {
		const uploaded = e.target.files[0];
		setPreviewImage(URL.createObjectURL(uploaded));
		// console.log(uploaded.name);
		return setImage(uploaded);

		// setFieldValue('photo', uploaded.name);
		//24/7/23 change
	}
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="addEmployee"
			aria-labelledby="offcanvasExampleLabel"
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					Add Staff
				</h5>
				<button
					type="button"
					className="btn-close text-reset"
					data-bs-dismiss="offcanvas"
					aria-label="Close"
				></button>
			</div>
			<div className="offcanvas-body">
				<Formik
					initialValues={initialValues}
					validationSchema={ValidationEmployee}
					onSubmit={async (values, { resetForm }) => {
						const formData = new FormData();
						formData.append('name', values.name);
						formData.append('telp', values.telp);
						formData.append('username', values.username);
						formData.append('password', values.password);
						formData.append('auditeId', values.auditeId);
						formData.append('positionsId', values.positionsId);
						formData.append('photo', image);
						// if (!formData.has('jk'))
						formData.append('jk', values.jk);
						// if (!formData.has('isaktif'))
						formData.append('isaktif', values.isaktif);
						// if (!formData.has('isauditor'))
						formData.append('isauditor', values.isauditor);
						formData.append('roleId', values.roleId);
						// console.log(values);
						await axios({
							method: 'POST',
							url: `${getBaseUrl()}/${endpoint}/ `,
							headers: headersMultipart,
							data: formData,
						}).then((res) => {
							if (res?.data?.success) {
								alertAfterAction(
									'Employees',
									res?.data?.message,
									res?.data?.success
								);
								refetch();
								resetForm();
							} else {
								alertAfterAction(
									'Employees',
									res?.data?.message,
									res?.data?.success
								);
							}
						});
					}}
				>
					{({
						values,
						setFieldValue,
						isValid,
						setFieldTouched,
						validateForm,
					}) => {
						// Touch all fields to display error if exist
						const touchAllFields = () => {
							const fields = [
								'name',
								'jk',
								'telp',
								'isaktif',
								'isauditor',
								'auditeId',
								'positionsId',
								'username',
								'password',
							];
							fields.forEach((field) => {
								setFieldTouched(field);
							});
						};

						const handleClickBtnSubmit = () => {
							touchAllFields();
							// Validate all fields to display error if exist
							validateForm(values).then((err) => {
								if (Object.keys(err).length === 0) {
									return null;
								} else {
									alertAfterAction(
										'Add Employee',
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
										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="name"
												className="form-label"
											>
												Name
											</label>
											<Field
												name="name"
												className="form-control form-control-sm bg-light border-0"
												placeholder="Insert Staff Name"
												autoComplete="off"
											/>
											<ErrorMessage name="name">
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</div>

										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="auditeId"
												className="form-label"
											>
												Auditee / Unit
											</label>
											<Field
												name="auditeId"
												className="form-select form-select-sm bg-light border-0"
												placeholder="Insert Employee Name"
												autoComplete="off"
												as="select"
											>
												<option value="">
													Select Auditee / Unit
												</option>
												{comboAuditees?.map(
													(auditee: AuditeesType) => (
														<option
															key={auditee.id}
															value={auditee.id}
														>
															{auditee.name}
														</option>
													)
												)}
											</Field>
											<ErrorMessage name="auditeId">
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="positionsId"
												className="form-label"
											>
												Positions
											</label>
											<Field
												name="positionsId"
												className="form-select form-select-sm bg-light border-0"
												placeholder=" positionsId"
												autoComplete="off"
												as="select"
											>
												<option value="">
													Select Positions
												</option>
												{comboPositions?.map(
													(positions: Positions) => (
														<option
															key={positions.id}
															value={positions.id}
														>
															{positions.name}
														</option>
													)
												)}
											</Field>
											<ErrorMessage name="positionsId">
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</div>

										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="telp"
												className="form-label"
											>
												Telp
											</label>
											<Field
												name="telp"
												as="input"
												type="number"
												className="form-control form-control-sm bg-light border-0"
												placeholder="Insert Staff Phone"
												autoComplete="off"
												onChange={(e: any) => {
													e.preventDefault();
													const { value } = e.target;
													const regex =
														/^\+?[0-9\s]+$/;
													if (
														regex.test(
															value.toString()
														)
													) {
														setFieldValue(
															'telp',
															value
														);
													}
												}}
												onKeyDown={(e: any) => {
													const { value } = e.target;
													if (
														(e.key ===
															'Backspace' ||
															e.key ===
																'Delete') &&
														value.length === 1
													) {
														e.preventDefault(); // Prevent default behavior of the Backspace key
														setFieldValue(
															'telp',
															''
														); // Remove all characters
													}
												}}
											/>
											<ErrorMessage name="telp">
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</div>

										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="username"
												className="form-label"
											>
												Username
											</label>
											<Field
												name="username"
												className="form-control form-control-sm bg-light border-0"
												placeholder="Insert Username"
												as="input"
												autoComplete="off"
											/>
											<ErrorMessage name="username">
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="password"
												className="form-label"
											>
												Password
											</label>
											<div className="position-relative">
												<Field
													name="password"
													className="form-control form-control-sm bg-light border-0"
													placeholder="Insert Password"
													type={
														values.show
															? 'text'
															: 'password'
													}
												/>
												<i
													className="fi fi-ss-eye fs-4 pe-2"
													style={{
														transform: `translateY(-120%)`,
														float: 'right',
													}}
													onClick={() => {
														if (
															values.show == true
														) {
															setFieldValue(
																'show',
																false
															);
														} else {
															setFieldValue(
																'show',
																true
															);
														}
													}}
												/>
											</div>
											<ErrorMessage name="password">
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-175px mb-3">
											<label
												htmlFor="photo"
												className="form-label"
											>
												Picture
											</label>
											<div className="mb-3">
												<img
													id="photo"
													className="img rounded-4"
													src={previewImage}
													alt="picture"
													style={{
														maxWidth: '100px',
														maxHeight: '100px',
													}}
												/>
											</div>
											<Field
												name="photo"
												className="form-control form-control-sm bg-light border-0"
												type="file"
												placeholder="Insert File"
												onChange={(e: any) =>
													handleUploudChange(e)
												}
												accept="image/*"
											/>
											<ErrorMessage name="photo">
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</div>
										<div className="col-6 h-80px mb-3">
											<label
												htmlFor="jk"
												className="form-label form-label-sm w-100"
											>
												Gender
											</label>
											<label className="form-check form-switch form-check-custom form-check-solid me-10">
												<input
													className="form-check-input"
													type="checkbox"
													role="switch"
													name={`jk`}
													value={values.jk}
													onChange={() => {
														if (values.jk === 'P') {
															setFieldValue(
																`jk`,
																'L'
															);
														} else {
															setFieldValue(
																`jk`,
																'P'
															);
														}
													}}
												/>
												{values.jk === 'P' ? (
													<span className="badge badge-light-danger badge-sm ms-3">
														Female
													</span>
												) : (
													<span className="badge badge-light-primary badge-sm ms-3">
														Male
													</span>
												)}
											</label>
											<ErrorMessage name="jk">
												{() => (
													<span className="text-danger text-end">
														*Required !
													</span>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-80px mb-3">
											<label
												htmlFor="roleId"
												className="form-label"
											>
												Roles
											</label>
											<Field
												name="roleId"
												className="form-select form-select-sm bg-light border-0"
												placeholder=" roleId"
												autoComplete="off"
												as="select"
											>
												<option value="">
													Select Roles
												</option>
												{comboRoles?.map(
													(role: Role) => (
														<option
															key={role.id}
															value={role.id}
														>
															{role.name}
														</option>
													)
												)}
											</Field>
											<ErrorMessage name="roleId">
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</div>

										<div className="col-6 mb-3">
											<label
												htmlFor="isauditor"
												className="form-label form-label-sm w-100"
											>
												Auditor
											</label>
											<label className="form-check form-switch form-check-custom form-check-solid me-10">
												<input
													className="form-check-input"
													type="checkbox"
													role="switch"
													name={`isauditor`}
													value={values.isauditor}
													onChange={() => {
														if (
															values.isauditor ===
															0
														) {
															setFieldValue(
																`isauditor`,
																1
															);
														} else {
															setFieldValue(
																`isauditor`,
																0
															);
														}
													}}
												/>
												{values.isauditor === 0 ? (
													<span className="badge badge-light-danger badge-sm ms-3">
														Non Auditor
													</span>
												) : (
													<span className="badge badge-light-success badge-sm ms-3">
														Auditor
													</span>
												)}
											</label>
										</div>

										<div className="col-6 h-80px mb-3">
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
														if (
															values.isaktif === 0
														) {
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
											<ErrorMessage name="isaktif">
												{(err) => (
													<span className="text-danger text-end">
														{err}
													</span>
												)}
											</ErrorMessage>
										</div>

										<div className="col-12 text-center">
											<button
												className="btn btn-sm btn-primary d-inline w-150px"
												data-bs-toggle={
													isValid ? 'modal' : null
												}
												data-bs-target={
													isValid
														? '#submitModal'
														: null
												}
												type="button"
												onClick={handleClickBtnSubmit}
											>
												Save
											</button>
										</div>
									</div>
								</div>
								<ModalConfirmation
									typeModal="submit"
									idModal="submitModal"
									menu="Saving Staf"
								/>
							</Form>
						);
					}}
				</Formik>
			</div>
		</div>
	);
};

export default CreateForm;
