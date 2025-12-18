import React, { useEffect, useState } from 'react';
import { Field, Form, Formik } from 'formik';
import { useNavigate } from 'react-router-dom';

type Props = {
	initialValues: any;
	docUrl: string;
	setDocUrl: (url: string) => void;
	setAction: (action: string) => void;
	handleSubmit: (values: any) => void;
	isChiefAudite: boolean;
	statusDoc?: string;
};

const CardUploadDocument = ({
	initialValues,
	handleSubmit,
	setDocUrl,
	setAction,
}: Props) => {
	return (
		<div className="card mt-5">
			<div className="card-body">
				<Formik
					initialValues={initialValues}
					enableReinitialize
					onSubmit={(values) => handleSubmit(values)}
				>
					{({ values, setFieldValue, resetForm }) => (
						<Form>
							<h4 className="fs-5">Upload Approval Document</h4>
							<p className="text-danger">
								*Format file (.pdf), max file (2MB)
							</p>
							<div className="d-flex align-items-center gap-4 mb-4">
								<label
									htmlFor="doc"
									className="btn btn-primary btn-sm"
									id="upload"
								>
									<Field
										type="file"
										name="docUrl"
										id="doc"
										className="d-none"
										accept="application/pdf"
										onChange={(event: any) => {
											const ext = event.target.value
												.split('.')
												.pop();

											if (ext !== 'pdf') {
												return alert(
													'You can only upload a pdf file!'
												);
											}

											const file = event.target.files[0];
											setDocUrl(
												URL.createObjectURL(file)
											);
											setFieldValue('doc', file);
											setFieldValue('docName', file.name);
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
							<div
								className="fixed-bottom bg-white px-10 py-5"
								style={{ zIndex: 50 }}
							>
								<div className="w-100 d-flex justify-content-end gap-5 ps-20 pe-10">
									<button
										type="submit"
										className="btn btn-sm btn-outline btn-outline-primary"
										onClick={() => setAction('save')}
									>
										Save Draft
									</button>
									<button
										type="submit"
										className="btn btn-sm btn-primary"
										onClick={() => setAction('submit')}
									>
										Submit
									</button>
								</div>
							</div>
						</Form>
					)}
				</Formik>
			</div>
		</div>
	);
};

const View = ({
	initialValues,
	docUrl,
	setDocUrl,
	setAction,
	handleSubmit,
	isChiefAudite,
	statusDoc,
}: Props) => {
	const navigateTo = useNavigate();
	return (
		<div className="container-fluid px-0">
			<div className="card">
				<div className="card-header d-flex align-items-center justify-content-start gap-5">
					<button
						className="btn btn-sm btn-icon btn-outline btn-outline-primary"
						type="button"
						onClick={(e) => {
							e.preventDefault();
							navigateTo('/implementation/notisi');
						}}
					>
						<i className="bi bi-chevron-left"></i>
					</button>
					<h3 className="fw-bolder w-25 mb-0">Preview Notisi</h3>
				</div>
				<div className="card-body">
					{docUrl ? (
						<iframe
							src={docUrl}
							title="pdf"
							className="w-100 h-600px"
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

			{(() => {
				if (isChiefAudite && statusDoc != 'Done') {
					return (
						<CardUploadDocument
							initialValues={initialValues}
							handleSubmit={handleSubmit}
							setDocUrl={setDocUrl}
							setAction={setAction}
							docUrl={''}
							isChiefAudite={isChiefAudite}
						/>
					);
				}
			})()}
		</div>
	);
};

export default View;
