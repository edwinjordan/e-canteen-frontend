import React, { useState, useRef, useEffect } from 'react';
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from 'formik';
import { getBaseUrl } from '../../Helper/services/utils';
import axios from 'axios';
import LoaderFormMaster from '../../Helper/LoaderComponents/LoaderFormMaster';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';
import { headersMultipart } from '../Auditee/InitValues';
import { ValidationEmployee } from './InitValues';

type Props = {
	comboAuditees: Array<AuditeesType>;
	comboPositions: Array<Positions>;
	comboRoles: Array<Role>;
	selected: any;
	refetch: any;
	endpoint: string;
	submitHandler?: ((
		values: any,
		formikHelpers: FormikHelpers<any>
	) => void | Promise<any>) &
		void;
	menuName?: string;
	isLoadingEmployee: boolean;
	previewImage: any;
};

const EditForm: React.FC<Props> = ({
	selected,
	endpoint,
	menuName,
	refetch,
	comboAuditees,
	comboPositions,
	comboRoles,
	isLoadingEmployee,
	previewImage,
}) => {
	const [viewImage, setPreviewImage] = useState<any>(previewImage);
	const [image, setImage] = useState<any>();
	const [saveImage, setSaveImage] = useState(null);
	// const formik = useFormikContext(); // Access the Formik context
	const formRef = useRef<HTMLFormElement>();
	// const offcanvasRef = useRef<HTMLElement>();
	const [success, setSuccess] = useState(false);

	function handleUploudChange(e: any) {
		const uploaded = e.target.files[0];
		setPreviewImage(URL.createObjectURL(uploaded));
		// console.log(uploaded.name);
		return setImage(uploaded);
	}
	const [show, setShow] = useState<boolean>(false);

	const [isFormSubmitted, setIsFormSubmitted] = useState(false);

	const prevImg = viewImage !== undefined ? viewImage : previewImage;

	useEffect(() => {
		setPreviewImage(previewImage);
	}, [selected]);
	return (
		<div
			className="offcanvas offcanvas-end"
			tabIndex={-1}
			style={{ zIndex: 1800 }}
			id="editEmployee"
			aria-labelledby="offcanvasExampleLabel"
			// type={offcanvasRef}
		>
			<div className="offcanvas-header">
				<h5 className="offcanvas-title" id="offcanvasExampleLabel">
					Edit Staff
				</h5>
				<button
					type="button"
					className="btn-close text-reset"
					data-bs-dismiss="offcanvas"
					aria-label="Close"
				></button>
			</div>
			{isLoadingEmployee ? (
				<LoaderFormMaster />
			) : (
				<div className="offcanvas-body">
					<Formik
						initialValues={(({ photo, ...o }) => o)(selected)}
						enableReinitialize={true}
						validationSchema={ValidationEmployee}
						onSubmit={async (values) => {
							const formData = new FormData();
							// if (!formData.has('jk'))
							formData.append('name', values.name);
							formData.append('telp', values.telp);
							formData.append('username', values.username);
							formData.append('auditeId', values.auditeId);
							formData.append('positionsId', values.positionsId);
							formData.append('password', values.password);
							formData.append('photo', image);
							formData.append('jk', values.jk);
							// if (!formData.has('isaktif'))
							formData.append('isaktif', values.isaktif);
							// if (!formData.has('isauditor'))
							formData.append('isauditor', values.isauditor);
							formData.append('roleId', values.roleId);
							// console.log(values);
							await axios({
								method: 'POST',
								url: `${getBaseUrl()}/${endpoint}/${
									values?.id
								}`,
								headers: headersMultipart,
								data: formData,
							}).then((res) => {
								// setPreviewImage(res.data);
								if (res?.data?.success) {
									alertAfterAction(
										'Employees',
										res?.data?.message,
										res?.data?.success
									);
									refetch();
									setSuccess(true);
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
						{({ values, setFieldValue }) => (
							<Form>
								<div className="container">
									<div className="row">
										<div className="col-12 h-80px">
											<label
												htmlFor="name"
												className="form-label"
											>
												Auditee / Unit
											</label>
											<Field
												name="name"
												className="form-control form-control-sm bg-light border-0"
												placeholder="Insert Employee Name"
												autoComplete="off"
											/>
											<ErrorMessage name="kode">
												{() => (
													<span className="text-danger text-end">
														*Required !
													</span>
												)}
											</ErrorMessage>
										</div>

										<div className="col-12 h-80px">
											<label
												htmlFor="auditeId"
												className="form-label"
											>
												Select Auditee / Unit
											</label>
											<Field
												name="auditeId"
												className="form-select form-select-sm bg-light border-0"
												placeholder="Insert Employee Name"
												autoComplete="off"
												as="select"
											>
												<option value="">
													Select Staff
												</option>
												{comboAuditees?.map(
													(audite: AuditeesType) => (
														<option
															key={audite.id}
															value={audite.id}
														>
															{audite.name}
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

										<div className="col-12 h-80px">
											<label
												htmlFor="telp"
												className="form-label"
											>
												Telp
											</label>
											<Field
												name="telp"
												className="form-control form-control-sm bg-light border-0"
												placeholder="Insert Employee Phone"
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
													<p className="text-danger text-start">
														{err}
													</p>
												)}
											</ErrorMessage>
										</div>

										<div className="col-12 h-80px">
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
												autoComplete="off"
											/>
											<ErrorMessage name="username">
												{(err) => (
													<p className="text-danger text-start">
														{err}
													</p>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-80px">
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
														show
															? 'text'
															: 'password'
													}
													autoComplete="off"
												/>
												<i
													className="fi fi-ss-eye fs-6 pe-2 cursor-pointer"
													style={{
														transform: `translateY(-120%)`,
														float: 'right',
													}}
													onClick={() => {
														if (show) {
															setShow(false);
														} else {
															setShow(true);
														}
													}}
												/>
											</div>
											<ErrorMessage name="password">
												{(err) => (
													<p className="text-danger text-start">
														{err}
													</p>
												)}
											</ErrorMessage>
										</div>
										<div className="col-12 h-175px">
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
													src={prevImg}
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
												onChange={handleUploudChange}
												accept="image/*"
											/>
											<ErrorMessage name="picture">
												{(err) => (
													<p className="text-danger text-start">
														{err}
													</p>
												)}
											</ErrorMessage>
										</div>
										<div className="col-6 h-80px">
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
													value={values?.jk}
													checked={
														values?.jk === 'P'
															? true
															: false
													}
													onChange={() => {
														if (
															values?.jk === 'P'
														) {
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
												{values?.jk === 'P' ? (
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
													value={values?.isauditor}
													checked={
														Number(
															values?.isauditor
														) === 1
															? true
															: false
													}
													onChange={() => {
														if (
															Number(
																values?.isauditor
															) === 0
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
												{Number(values?.isauditor) ===
												0 ? (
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

										<div className="col-6 h-80px">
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
													name="isaktif"
													checked={
														Number(
															values?.isaktif
														) === 1
															? true
															: false
													}
													value={values?.isaktif}
													onChange={() => {
														if (
															values?.isaktif ===
															0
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
												{Number(values?.isaktif) ===
												0 ? (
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
												{() => (
													<span className="text-danger text-end">
														*Required !
													</span>
												)}
											</ErrorMessage>
										</div>

										<div className="col-lg-12 text-center">
											<button
												className="btn btn-sm btn-primary d-inline w-150px"
												data-bs-toggle="modal"
												data-bs-target="#editSubmitEmployees"
												type="button"
											>
												Submit
											</button>

											<ModalConfirmation
												idModal="editSubmitEmployees"
												typeModal="submit"
												menu="Edit Staff"
												selectedName={values?.name}
											/>
										</div>
									</div>
								</div>
							</Form>
						)}
					</Formik>
				</div>
			)}
		</div>
	);
};

export default EditForm;
