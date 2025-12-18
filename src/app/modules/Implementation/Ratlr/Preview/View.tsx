import React from 'react';
import { Field, Form, Formik } from 'formik';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';

type Props = {
	id: string;
	initialValues: any;
	docUrl: string;
	setDocUrl: (url: string) => void;
	navigate: (url: any) => void;
	handleSubmit: (values: any) => void;
	isSubmitted: boolean;
};

const View = ({
	id,
	initialValues,
	docUrl,
	setDocUrl,
	navigate,
	handleSubmit,
	isSubmitted,
}: Props) => (
	<div className="container-fluid px-0">
		<div className="card">
			<div className="card-header d-flex align-items-center">
				<h3 className="fw-bolder w-25 mb-0">Preview Remediation</h3>
			</div>
			<div className="card-body">
				{docUrl ? (
					<iframe
						src={docUrl}
						title="pdf"
						className="w-100 h-500px"
					/>
				) : (
					<div className="h-500px">
						<p>Empty Document</p>
						<a href="#upload" className="text-primary fw-bold">
							Please upload the document below!
						</a>
					</div>
				)}
			</div>
		</div>
		<div className="card mt-5">
			<div className="card-body">
				<Formik
					initialValues={initialValues}
					enableReinitialize
					onSubmit={(values) => handleSubmit(values)}
				>
					{({ values, setFieldValue, resetForm }) => (
						<Form>
							<>
								{!isSubmitted && (
									<>
										<h4 className="fs-5">
											Upload Approval Document
										</h4>
										<p className="text-danger">
											*Format file (.pdf), max file (2MB)
										</p>
										<div className="d-flex align-items-center gap-4 mb-4">
											<label
												htmlFor="doc"
												className={`btn btn-primary btn-sm ${
													isSubmitted
														? 'disabled'
														: ''
												}`}
												id="upload"
											>
												<Field
													type="file"
													name="docUrl"
													id="doc"
													className="d-none"
													accept="application/pdf"
													onChange={(event: any) => {
														const ext =
															event.target.value
																.split('.')
																.pop();

														if (ext !== 'pdf') {
															return alert(
																'You can only upload a pdf file!'
															);
														}

														const file =
															event.target
																.files[0];
														setDocUrl(
															URL.createObjectURL(
																file
															)
														);
														setFieldValue(
															'doc',
															file
														);
														setFieldValue(
															'docName',
															file.name
														);
													}}
												/>
												Choose File
											</label>
											<span className="text-gray-600 fs-6">
												{values.docName
													? values.docName
													: 'No File Uploaded'}
											</span>
										</div>
										<p className="text-danger mb-0 fs-5 fw-bold">
											Make Sure You Already Have Approved
										</p>
									</>
								)}
								<div
									className="fixed-bottom bg-white px-10 py-5"
									style={{ zIndex: 50 }}
								>
									<div className="w-100 d-flex justify-content-end gap-5 ps-20 pe-10">
										<button
											type="button"
											className="btn btn-sm btn-outline btn-outline-primary"
											onClick={() =>
												navigate(
													`/implementation/ratlr/${id}/`
												)
											}
										>
											Previous
										</button>
										{!isSubmitted && (
											<button
												type="button"
												className="btn btn-sm btn-primary"
												data-bs-toggle="modal"
												data-bs-target="#submitModal"
												disabled={isSubmitted}
											>
												Submit
											</button>
										)}
									</div>
								</div>
								<ModalConfirmation
									idModal="discardModal"
									typeModal="discard"
									menu="Preview Remediation"
								/>
								<ModalConfirmation
									idModal="submitModal"
									typeModal="submit"
									menu="Preview Remediation"
								/>
							</>
						</Form>
					)}
				</Formik>
			</div>
		</div>
	</div>
);

export default View;
