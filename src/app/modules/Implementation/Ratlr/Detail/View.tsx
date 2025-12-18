import React from 'react';
import Detail from './Detail';
import { FieldArray, Form, Formik } from 'formik';

type Props = {
	fileURL: any;
	dataRatlr: any;
	isChiefAudite: boolean;
	navigate: any;
	initialValues: any;
	submitHandler: (values: any) => void;
	updateDueDate: (values: any) => void;
	addPic: (values: any) => void;
	deletePic: (values: any) => void;
	isSubmitted: boolean;
};

const View = ({
	fileURL,
	dataRatlr,
	isChiefAudite,
	navigate,
	initialValues,
	submitHandler,
	updateDueDate,
	addPic,
	deletePic,
	isSubmitted,
}: Props) => (
	<Formik
		initialValues={initialValues}
		enableReinitialize
		onSubmit={(values: any) => submitHandler(values)}
		className="container-fluid px-0"
	>
		{({ values, setFieldValue }) => (
			<Form className="row">
				<div className="col-12">
					<div className="card mb-10">
						<div className="card-header d-flex align-items-center justify-content-start gap-5">
							<button
								className="btn btn-sm btn-icon btn-outline btn-outline-primary"
								onClick={(e) => {
									e.preventDefault();
									navigate('/implementation/ratlr');
								}}
							>
								<i className="bi bi-arrow-left fs-6" />
							</button>
							<h2 className="fs-4 mb-0">Remediation Detail</h2>
						</div>
						<div className="card-body">
							<h2 className="fs-5 mb-10">Detail Audit</h2>
							<div className="row  px-10">
								<div className="col-6">
									<h6 className="fs-7 text-muted mb-4">
										Audit Name
									</h6>
									<p className="fw-semibold">
										{dataRatlr.audit_judul}
									</p>
									<h6 className="fs-7 text-muted mb-4">
										Nomor Surat Tugas
									</h6>
									<p className="fw-semibold">
										{dataRatlr.audit_no_st}
									</p>
								</div>
								<div className="col-6">
									<div className="row h-100">
										<div className="col-6 d-flex align-items-center">
											<h6 className="fs-7 text-muted mb-4">
												{' '}
												Team Leader
												<span className="text-black ms-10 fw-semibold">
													{
														dataRatlr.audit_team_lead_name
													}
												</span>
											</h6>
										</div>
										<div className="col-6  d-flex flex-column justify-content-center">
											{dataRatlr.auditAuditorData?.map(
												(value: any, index: number) => (
													<h6
														key={value.id}
														className="fs-7 text-muted mb-4"
													>
														{' '}
														Team Member {index + 1}
														<span className="text-black ms-10 fw-semibold">
															{value.name}
														</span>
													</h6>
												)
											)}
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					{dataRatlr?.temuan?.map((temuan: any, key: number) => (
						<Detail
							key={key}
							indexTemuan={key}
							temuan={temuan}
							isChiefAudite={isChiefAudite}
							navigate={navigate}
							formValues={values}
							setFieldValue={setFieldValue}
							updateDueDate={updateDueDate}
							addPic={addPic}
							deletePic={deletePic}
							isSubmitted={isSubmitted}
						/>
					))}
					{!isChiefAudite && (
						<div className="card">
							<div className="card-header d-flex align-items-center">
								<span className="fs-4 fw-bold">
									Preview Document
								</span>
							</div>
							<div className="card-body">
								{dataRatlr?.dokumen_url ? (
									<button
										type="button"
										className="btn p-0 fs-6 d-flex gap-2 align-items-center"
										data-bs-toggle="modal"
										data-bs-target="#previewDocumentModal"
									>
										<i className="fi fi-bs-file-pdf text-danger fs-6" />
										RATLR Document.pdf
									</button>
								) : (
									<p className="mb-0 text-danger">
										Empty, Please request approval from
										Auditee
									</p>
								)}
							</div>
						</div>
					)}
				</div>
				{isChiefAudite && (
					<div className="col-12">
						<nav
							className="navbar fixed-bottom navbar-expand-lg bg-white p-5 pe-10 d-flex justify-content-end"
							style={{ zIndex: 50 }}
						>
							<button
								type="submit"
								className="btn btn-sm btn-primary"
							>
								Next
							</button>
						</nav>
					</div>
				)}
				{/* Modal */}
				{dataRatlr?.dokumen_url && (
					<div
						className="modal modal-xl fade"
						id="previewDocumentModal"
						tabIndex={-1}
						aria-labelledby="previewDocumentModalLabel"
						aria-hidden="true"
					>
						<div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
							<div className="modal-content">
								<div className="modal-header">
									<h1
										className="modal-title fs-5"
										id="previewDocumentModalLabel"
									>
										Preview Document
									</h1>
									<button
										type="button"
										className="btn-close"
										data-bs-dismiss="modal"
										aria-label="Close"
									></button>
								</div>
								<div className="modal-body">
									<iframe
										src={fileURL}
										frameBorder="0"
										className="h-500px w-100"
									></iframe>
								</div>
							</div>
						</div>
					</div>
				)}
			</Form>
		)}
	</Formik>
);

export default View;
