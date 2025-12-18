import React from 'react';
import { Link } from 'react-router-dom';
import FormLha from './FormLha';
import { Form, Formik } from 'formik';
import { getFormattedDate } from '../../../Helper/services/utils';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import ModalHistory from '../../../Helper/History/ModalHistory';
import DetailReviewAuditPreparation from '../ModalDetailAudit';

type Props = {
	initialValues: any;
	frameLoading: boolean;
	historyLha: { data: History[] };
	historyLhaLoading: boolean;
	onFrameLoad: (event: any) => void;
	onFormChange: (event: any) => void;
	onSubmit: (values: any) => void;
};

function decodeHTML(content: string) {
	const decoded = atob(content);
	const parser = new DOMParser();
	const doc = parser.parseFromString(decoded, 'text/html');
	const textInsideTag = doc.querySelector('p')?.textContent;
	return textInsideTag;
}

const View = ({
	initialValues,
	frameLoading,
	onFrameLoad,
	onFormChange,
	onSubmit,
	historyLha,
	historyLhaLoading,
}: Props) => (
	<Formik
		initialValues={initialValues}
		enableReinitialize
		onSubmit={(values) => onSubmit(values)}
	>
		{({ values, setFieldValue }) => (
			<Form onChange={(event: any) => onFormChange(event)}>
				<>
					<div className="row">
						<div className="col-lg-4">
							<div className="card">
								<div className="card-header d-flex align-items-center">
									<span className="fs-4 fw-bold">
										Input Your Final Report
									</span>
								</div>{' '}
								<div className="card-body px-5 py-3">
									<FormLha
										formValues={values}
										setFieldValue={setFieldValue}
									/>
								</div>
							</div>
							<button
								type="button"
								className="btn btn-sm btn-outline btn-primary btn-outline-primary w-100 mt-5 py-3"
								data-bs-toggle="modal"
								data-bs-target="#detailAudit"
							>
								See Audit Details
							</button>
						</div>
						<div className="col-lg-8">
							<div className="card">
								<div className="card-header d-flex align-items-center">
									<span className="fs-4 fw-bold">
										Final Report
									</span>
								</div>
								<div className="card-body">
									{values.htmlDocument && (
										<div
											className="w-100 h-650px px-2 pb-2 d-flex flex-column"
											style={{
												background: '#191919',
											}}
										>
											<div className="px-6 py-5">
												<h3 className="text-white mb-0">
													PDF Viewer
												</h3>
											</div>
											<iframe
												onLoad={(event: any) =>
													onFrameLoad(event)
												}
												srcDoc={`
												<style>
													body {
														margin: 0;
													}

													.page {
														background-color: #fff;
														padding: 30px 15px;
													}

													pagebreak .page {
														margin-top: 10px;
													}
												</style>
												${(() => {
													const htmlDocument =
														document.createElement(
															'div'
														) as any;
													htmlDocument.innerHTML =
														atob(
															values.htmlDocument
														);

													htmlDocument
														.querySelectorAll(
															'.page'
														)
														.forEach(
															(
																element: any,
																index: number
															) => {
																if (index > 0) {
																	element
																		.querySelector(
																			':first-child'
																		)
																		.insertAdjacentHTML(
																			'beforebegin',
																			atob(
																				values.headerDocument
																			)
																		);
																}
															}
														);
													htmlDocument.querySelector(
														'#date'
													).innerText =
														getFormattedDate(
															values?.date ||
																new Date(),
															{
																noTime: true,
															}
														);
													htmlDocument.querySelector(
														'#date'
													).innerText =
														getFormattedDate(
															values?.date ||
																new Date(),
															{
																noTime: true,
															}
														);
													htmlDocument
														.querySelectorAll(
															'.auditNoLHA'
														)
														.forEach(
															(
																element: HTMLElement
															) => {
																element.innerText =
																	values?.noLha;
															}
														);
													htmlDocument
														.querySelectorAll(
															'.auditTglLHA'
														)
														.forEach(
															(element: any) => {
																element.innerText =
																	getFormattedDate(
																		values?.tgl ||
																			new Date(),
																		{
																			shortNumericDate:
																				true,
																			reverse:
																				true,
																		}
																	);
															}
														);
													htmlDocument.querySelector(
														'#auditTujuan'
													).innerText = decodeHTML(
														values?.goals
													);
													htmlDocument.querySelector(
														'#auditPendahuluan'
													).innerText = decodeHTML(
														values?.prelimenary
													);
													htmlDocument.querySelector(
														'#auditKriteria'
													).innerText = decodeHTML(
														values?.criteria
													);

													return htmlDocument.innerHTML;
												})()}
											`}
												className={`w-100 h-100 ${
													frameLoading
														? 'invisible'
														: ''
												}`}
											></iframe>
										</div>
									)}
								</div>
							</div>
						</div>
					</div>
					<div className="row my-5 bg-white p-4 rounded-3 sticky-bottom px-0">
						<div className="col-12">
							<button
								className="btn btn-sm btn-primary float-end"
								type="button"
								data-bs-toggle="modal"
								data-bs-target="#submitModal"
							>
								Submit
							</button>
							<button
								className="btn btn-sm btn-outline btn-outline-danger float-end me-5"
								type="button"
								data-bs-toggle="modal"
								data-bs-target="#discardModal"
							>
								Discard
							</button>
							<button
								type="button"
								className="btn btn-sm btn-outline btn-primary btn-outline-primary float-end me-5"
								data-bs-toggle="modal"
								data-bs-target="#history"
							>
								<span className="pt-2">
									<i className="fi fi-rs-time-past" />
									History
								</span>
							</button>
						</div>
					</div>
					<ModalConfirmation
						typeModal="submit"
						idModal="submitModal"
						menu="Final Report"
						selectedName={values?.noLha}
					/>
					<ModalConfirmation
						typeModal="discard"
						idModal="discardModal"
						menu="Final Report"
						selectedName={values?.noLha}
					/>
					<ModalHistory
						data={historyLha}
						isLoading={historyLhaLoading}
					/>
					<DetailReviewAuditPreparation />
				</>
			</Form>
		)}
	</Formik>
);

export default View;
