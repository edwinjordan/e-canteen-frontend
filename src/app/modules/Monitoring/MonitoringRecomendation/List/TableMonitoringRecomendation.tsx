import React, { useContext } from 'react';
import style from './tablemonitorin.module.css';
import { Link } from 'react-router-dom';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';
import { Base64 } from 'js-base64';
import CkEditor from '../../../Helper/CkEditor/CkEditor';
import { isEncoded } from '../../../Helper/CkEditor/CheckIsEncode';

type Props = {
	data?: FindingRec[];
	roles?: string;
	isLoading: boolean;
	getStatusStyles: (
		statusName: string
	) =>
		| 'warning'
		| 'primary'
		| 'info'
		| 'success'
		| 'danger'
		| 'dark'
		| undefined;
	rowsPerPage: number;
	currentPage: number;
};

const TableMonitoringRecomendation: React.FC<Props> = ({
	data,
	roles,
	getStatusStyles,
	isLoading,
	rowsPerPage,
	currentPage,
}) => {
	if (isLoading) return <LoaderTable />;
	return (
		<table className="table w-100">
			<thead>
				<tr className="border border-1">
					<td className="fw-semibold w-50px text-center px-2">No.</td>
					<td className="fw-semibold">
						<span className="d-flex gap-3 align-items-center">
							<span>Recomendation</span>
							<span className="d-flex flex-column text-secondary">
								<i
									onClick={() => console.log('Sort Asc')}
									className={
										'bi bi-caret-up-fill bg-active-primary cursor-pointer p-0 fs-6' +
										style.asc
									}
								/>
								<i
									onClick={() => console.log('Sort Dsc')}
									className={
										'bi bi-caret-down-fill bg-active-primary cursor-pointer p-0 fs-6' +
										style.dsc
									}
								/>
							</span>
						</span>
					</td>
					<td className="fw-semibold">
						<span className="d-flex gap-3 align-items-center">
							<span>Corrective Action</span>
							<span className="d-flex flex-column text-secondary">
								<i
									onClick={() => console.log('Sort Asc')}
									className={
										'bi bi-caret-up-fill bg-active-primary cursor-pointer p-0 fs-6' +
										style.asc
									}
								/>
								<i
									onClick={() => console.log('Sort Dsc')}
									className={
										'bi bi-caret-down-fill bg-active-primary cursor-pointer p-0 fs-6' +
										style.dsc
									}
								/>
							</span>
						</span>
					</td>
					<td className="fw-semibold">
						<span className="d-flex gap-3 align-items-center">
							<span>Status</span>
							<span className="d-flex flex-column text-secondary">
								<i
									onClick={() => console.log('Sort Asc')}
									className={
										'bi bi-caret-up-fill bg-active-primary cursor-pointer p-0 fs-6' +
										style.asc
									}
								/>
								<i
									onClick={() => console.log('Sort Dsc')}
									className={
										'bi bi-caret-down-fill bg-active-primary cursor-pointer p-0 fs-6' +
										style.dsc
									}
								/>
							</span>
						</span>
					</td>
					<td className="fw-semibold px-2">Action</td>
				</tr>
			</thead>
			<tbody>
				{data?.length ? (
					data?.map((temuan, indexTemuan: number) => (
						<React.Fragment key={indexTemuan}>
							<tr key={temuan.id} className="bg-light-primary">
								<td colSpan={5} className="ps-5 ps-lg-10">
									<span className="fw-semibold">
										{temuan.title}
									</span>
								</td>
							</tr>
							{data[indexTemuan].recommendations !== null ||
							data[indexTemuan].recommendations?.length !== 0 ? (
								data[indexTemuan]?.recommendations?.map(
									(
										itemRecomendation,
										indexRecomendation: number
									) => (
										<tr
											key={itemRecomendation.id}
											className="border border-1"
										>
											<td className="text-center px-2 py-12">
												{rowsPerPage === 5 ? (
													<span className="fw-bold">
														{indexTemuan +
															1 +
															(currentPage - 1) *
																rowsPerPage}
													</span>
												) : (
													<span className="fw-bold">
														{indexTemuan + 1}
													</span>
												)}
											</td>
											<td>
												<span className="d-block">
													<CkEditor
														value={
															itemRecomendation.description
														}
														isDisable
														fitContent
													/>
												</span>
												<small className="d-block text-muted">
													PIC:{' '}
													<span>
														{itemRecomendation.pics}
													</span>
												</small>
												<small className="text-muted d-block">
													Due Date:
													<span className="text-danger ps-2">
														{
															itemRecomendation.dueDate
														}
													</span>
													{itemRecomendation.isOverdue ? (
														<span className="text-danger ps-2">
															(Overdue)
														</span>
													) : (
														''
													)}
												</small>
											</td>
											<td>
												{!itemRecomendation.evidence ? (
													<div>
														<i className="text-muted">
															No data
														</i>
													</div>
												) : (
													<div
														dangerouslySetInnerHTML={{
															__html: !itemRecomendation.evidence
																? 'No data'
																: itemRecomendation
																		.evidence
																		.length >
																  100
																? isEncoded(
																		itemRecomendation.evidence
																  )
																	? Base64.decode(
																			itemRecomendation.evidence.slice(
																				0,
																				100
																			)
																	  ) + '...'
																	: itemRecomendation.evidence.slice(
																			0,
																			100
																	  ) + '...'
																: isEncoded(
																		itemRecomendation.evidence
																  )
																? Base64.decode(
																		itemRecomendation.evidence
																  )
																: itemRecomendation.evidence,
														}}
													></div>
												)}
												{/* <CkEditor value={itemRecomendation.evidence} isDisable fitContent /> */}
												<span className="d-flex gap-4 mt-4">
													{itemRecomendation.fileEvidences?.map(
														(
															file: FileEvidence,
															key: React.Key
														) => (
															<a
																key={key}
																href={file?.url}
																target="_blank"
																rel="noopener noreferrer"
																className="bg-light border border-1 rounded-pill p-2"
															>
																<i className="fi fi-bs-file-pdf fs-6 text-danger me-3" />
																{file?.fileName}
															</a>
														)
													)}
												</span>
											</td>
											<td className="text-center align-middle">
												<span
													className={`py-3 px-4 badge badge-light-${getStatusStyles(
														itemRecomendation.statusName
													)}`}
												>
													{
														itemRecomendation?.statusName
													}
												</span>
											</td>
											{roles === 'author' ? (
												<td className="text-center align-middle">
													{itemRecomendation.statusName ===
													'Close' ? (
														<Link
															to={`./${itemRecomendation.id}/${temuan.scope}`}
														>
															<i className="fi fi-ss-eye fs-6 text-primary" />
														</Link>
													) : (
														<Link
															to={`./edit/${itemRecomendation.id}/${temuan.scope}`}
														>
															<i className="fi fi-rs-edit fs-6 text-primary" />
														</Link>
													)}
												</td>
											) : (
												<td className="text-center align-middle">
													<Link
														to={`./${itemRecomendation.id}/${temuan.scope}`}
														type="button"
													>
														<i className="fi fi-ss-eye fs-6 text-primary" />
													</Link>
												</td>
											)}
										</tr>
									)
								)
							) : (
								<tr>
									<td colSpan={5}></td>
								</tr>
							)}
						</React.Fragment>
					))
				) : (
					<tr>
						<td colSpan={5} className="text-center">
							There are no records to display
						</td>
					</tr>
				)}
			</tbody>
		</table>
	);
};

export default TableMonitoringRecomendation;
