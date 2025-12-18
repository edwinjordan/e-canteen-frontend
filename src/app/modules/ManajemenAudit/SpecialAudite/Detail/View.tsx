import React, { useState } from 'react';
import LoaderFormDetail from '../../../Helper/LoaderComponents/LoaderFormDetail';
import dayjs from 'dayjs';
import { formatter } from '../../../Helper/services/utils';
import { useNavigate } from 'react-router-dom';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import { Base64 } from 'js-base64';
import { isEncoded } from '../../../Helper/CkEditor/CheckIsEncode';
import '../../../Dashboard/style.module.css';

type Props = {
	specialLoader: boolean;
	special: any;
	approveHandler: (id: string) => void;
	rejectHandler: (id: string) => void;
};

const View = ({
	special,
	specialLoader,
	approveHandler,
	rejectHandler,
}: Props) => {
	const navigateTo = useNavigate();

	if (specialLoader) return <LoaderFormDetail menuName="Special Audit" />;

	// menghitung total budget
	const sum = special?.data?.budget?.reduce(
		(accumulator: number, budget: any) => {
			return accumulator + Number(budget.biaya);
		},
		0
	);

	return (
		<>
			<div className="container-fluid px-0">
				<div className="card">
					<div className="card-header d-flex align-items-center justify-content-start gap-4 px-5">
						<button
							className="btn btn-sm btn-icon btn-outline btn-outline-primary"
							type="button"
							onClick={() => navigateTo(-1)}
						>
							<i className="bi bi-chevron-left"></i>
						</button>
						<h3>{special?.data?.judul}</h3>
					</div>
					<div className="card-body px-0 pt-0 border border-top-0">
						<div className="container-fluid">
							<div className="row border border-top-0 border-bottom-0">
								<div className="col-12">
									<div className="row text-center">
										<div className="border border-left-0 border-right-0 col-lg-3 py-7">
											<h5 className="text-muted">
												Period
											</h5>
											<h5 className="text-primary">
												{special?.data?.tahun}
											</h5>
										</div>
										<div className="border border-right-0 col-lg-3 py-7">
											<h5 className="text-muted">
												Audit Start - End Period
											</h5>
											<h5 className="text-primary">
												{dayjs(
													special?.data?.start
												).format('DD/MM/YYYY')}{' '}
												-{' '}
												{dayjs(
													special?.data?.end
												).format('DD/MM/YYYY')}
											</h5>
										</div>
										<div className="border border-right-0 col-lg-3 py-7">
											<h5 className="text-muted">
												Duration
											</h5>
											<h5 className="text-primary">
												{special?.data?.duration} Days
											</h5>
										</div>
										<div className="border border-right-0 col-lg-3 py-7">
											<h5 className="text-muted">
												Status
											</h5>
											<h5 className="text-primary">
												{special?.data?.statusName}
											</h5>
										</div>
									</div>
								</div>
							</div>
						</div>
						<h5 className="p-5 border border-top-0 border-left-0 border-right-0">
							Audit Details
						</h5>
						<div className="px-10 my-5">
							<div>
								<div className="col-lg-8 d-flex flex-column pt-3 offset-0">
									<p className="w-50 fw-semibold text-muted">
										Audit Plan Name
									</p>
									<p className="w-50 fw-bold">
										{special?.data?.judul}
									</p>
								</div>
							</div>
							<div>
								<div className="col-lg-8 d-flex flex-column pt-3 offset-0">
									<p className="w-50 fw-semibold text-muted">
										Inspection Scope
									</p>
									<div
										dangerouslySetInnerHTML={
											isEncoded(`${special.data.lingkup}`)
												? { __html: Base64.decode(`${special.data.lingkup}`) }
												: { __html: `${special.data.lingkup}` }
										}
									></div>
								</div>
							</div>
						</div>
						<h5 className="p-5 border border-top-0 border-left-0 border-right-0">
							Team & Authority
						</h5>
						<div className="row px-10 my-5">
							<div className="col-4">
								<div className="col-lg-8 d-flex align-items-center pt-3 offset-0">
									<p className="w-50 fw-semibold text-muted">
										Team Leader :
									</p>
									<p className="w-50 fw-bold">
										{special?.data?.teamLeadName}
									</p>
								</div>
							</div>
							<div className="col-8">
								{special?.data?.auditor
									?.sort(
										(
											firstAuditor: any,
											secondAuditor: any
										) =>
											Number(firstAuditor.sort) -
											Number(secondAuditor.sort)
									)
									?.map((item: any, index: number) => {
										if (index === 0) return null;
										else {
											return (
												<div
													key={index}
													className={
														item.auditorSort >= 2
															? `col-lg-4 d-flex align-items-center pt-3 offset-4`
															: `col-lg-4 d-flex align-items-center pt-3 offset-0`
													}
												>
													<p
														className={`w-50 fw-semibold text-muted`}
													>
														Team Member {index}
													</p>
													<p
														className={`w-50 fw-bold `}
													>
														{item?.pegawaiName}
													</p>
												</div>
											);
										}
									})}
							</div>
						</div>
						<h5 className="p-5 border border-left-0 border-right-0">
							Budgeting
						</h5>
						<div className="row">
							<div className="col-12">
								<table className="table table-row-bordered mb-0">
									<thead>
										<tr className="text-center fs-5 fw-bold text-muted h-45px">
											<th className="w-50px ps-10">
												No.
											</th>
											<th className="w-auto">Rincian</th>
											<th className="w-auto">
												Keterangan
											</th>
											<th>Biaya</th>
										</tr>
									</thead>
									<tbody>
										{special?.data?.budget?.map(
											(item: any, num: number) => {
												return (
													<tr
														key={num}
														className="text-center fw-semibold h-45px"
													>
														<td className="text-center ps-10">
															{num + 1}
														</td>
														<td>{item.rincian}</td>
														<td>
															{item.keterangan}
														</td>
														<td className="text-end pe-10">
															{formatter.format(
																item.biaya
															)}
														</td>
													</tr>
												);
											}
										)}
										<tr className="h-45px fs-4 fw-bold text-end">
											<td colSpan={3}>Total</td>
											<td className="pe-10">
												{formatter.format(sum)}
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
						<h5 className="p-5 border border-top-0 border-left-0 border-right-0">
							Notes
						</h5>
						<div className="row px-10 pt-5">
							<div className="col-12">
								<div className="fw-semibold">
									{special?.data?.keterangan}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
			<nav
				className={`navbar fixed-bottom navbar-expand-lg bg-white ${!special?.data?.isReview ? 'd-none' : ''
					}`}
			>
				<div className="container ">
					<div className="row w-100">
						<div className="col-12 d-flex justify-content-end align-items-center gap-3">
							<button
								className="btn btn-sm btn-outline btn-outline-danger min-w-100px"
								data-bs-toggle="modal"
								data-bs-target="#rejectModal"
							>
								Reject
							</button>
							<button
								className="btn btn-sm btn-primary min-w-100px"
								data-bs-toggle="modal"
								data-bs-target="#approveModal"
							>
								Approve
							</button>
						</div>
					</div>
				</div>
			</nav>
			<ModalConfirmation
				typeModal="approve"
				handlerApprove={approveHandler}
				idModal="approveModal"
				selectedName={special?.data?.judul}
				menu={'Audit Khusus'}
			/>
			<ModalConfirmation
				typeModal="reject"
				handlerReject={rejectHandler}
				idModal="rejectModal"
				selectedName={special?.data?.judul}
				menu={'Audit Khusus'}
				textArea={true}
			/>
		</>
	);
};

export default View;

function approveSuccess() {
	throw new Error('Function not implemented.');
}
