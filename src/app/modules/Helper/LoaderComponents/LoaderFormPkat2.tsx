import React from 'react';
import { Tab, TabList, TabPanel, Tabs } from 'react-tabs';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';

function TabLoader() {
	return (
		<Tabs className="pt-5">
			<TabList className="p-0">
				<Tab
					className="d-inline px-10 py-5 bg rounded-top bg-light opacity-50
                 fw-semibold fs-5 cursor-pointer"
					selectedClassName="bg-white opacity-100"
				>
					Loading...
				</Tab>
			</TabList>
			<TabPanel
				className="bg-white ps-0 ms-0"
				style={{
					borderTopRightRadius: '10px',
					borderBottomLeftRadius: '10x',
					borderBottomRightRadius: '10px',
				}}
			>
				<Tabs>
					<div className="row w-100">
						<div className="col-lg-2">
							<TabList className="d-flex flex-column w-100 p-0 bg-white">
								<Tab
									className="w-100 h-75px border rounded-0 border-1 d-flex px-3 opacity-50
                                             gap-3 fs-6 fw-semibold align-items-center justify-content-between cursor-default"
									selectedClassName="bg-light opacity-100"
								>
									<div className="skeleton w-100 px-0"></div>
								</Tab>
								<button
									className="w-100 btn border rounded-0 border-1 px-0"
									type="button"
								>
									<i className="bi bi-plus-circle-fill text-success fs-6" />
									New Audit
								</button>
							</TabList>
						</div>
						<div className="col-lg-10 p-5 ps-0">
							<TabPanel></TabPanel>
							<div className="container">
								<div className="row">
									<div className="col-12">
										<p className="fs-5 fw-semibold">
											<img
												src={toAbsoluteUrl(
													'/media/logos/monitoring.svg'
												)}
												className="pe-5"
												alt=""
											/>
											Data Audit
										</p>
									</div>
									<div className="col-lg-6">
										<label
											htmlFor=""
											className="form-label-sm fw-semibold my-3"
										>
											Type of Activity
										</label>
										<div className="skeleton w-100 px-0"></div>
									</div>
									<div className="col-lg-6">
										<label
											htmlFor=""
											className="form-label-sm fw-semibold my-3"
										>
											Audit Type
										</label>
										<div className="skeleton w-100 px-0"></div>
									</div>
									<div className="col-lg-4">
										<label
											htmlFor=""
											className="form-label-sm fw-semibold my-3"
										>
											Start
										</label>
										<div className="skeleton w-100 px-0"></div>
									</div>
									<div className="col-lg-4">
										<label
											htmlFor=""
											className="form-label-sm fw-semibold my-3"
										>
											Duration
										</label>
										<div className="skeleton w-100 px-0"></div>
									</div>
									<div className="col-lg-4">
										<label
											htmlFor=""
											className="form-label-sm fw-semibold my-3"
										>
											End
										</label>
										<div className="skeleton w-100 px-0"></div>
									</div>
									<div className="col-12">
										<label
											htmlFor=""
											className="form-label-sm fw-semibold my-3"
										>
											Audit Plan Name
										</label>
										<div className="skeleton w-100 px-0"></div>
									</div>
									<div className="col-12">
										<label
											htmlFor=""
											className="form-label-sm fw-semibold my-3"
										>
											Inspection Scope
										</label>
										<div className="skeleton w-100 px-0"></div>
									</div>
									<div className="col-12 overflow-auto">
										<div className="my-5 fw-semibold fs-6">
											<i className="fi fi-ss-user text-dark pe-5 fs-6" />
											Team & Authority
										</div>
										<div className="row">
											<div
												className={`mb-10 col-lg-6 col-sm-12`}
											>
												<label className="form-label"></label>
											</div>
										</div>
									</div>
								</div>
								<div className="mb-10">
									<button
										type="button"
										className="btn btn-sm btn-secondary w-50 float-end"
									>
										<i className="bi bi-plus-circle-fill text-success fs-6" />
										<span>Add New Member</span>
									</button>
								</div>
							</div>
						</div>
						<div className="col-12 overflow-auto">
							<div className="my-5 fw-semibold fs-6">
								Budgeting Details
							</div>
							<table className="w-100 table border border-1">
								<thead>
									<tr
										key={'heading'}
										className="text-center fw-bold fs-6"
									>
										<td className="border border-1 w-50px">
											No.
										</td>
										<td className="border border-1">
											Detail
										</td>
										<td className="border border-1">
											Information
										</td>
										<td className="border border-1">
											Expense
										</td>
									</tr>
								</thead>
								<tbody>
									<tr className="border border-1">
										<td className="text-center align-middle">
											<div className="skeleton w-100 px-0"></div>
										</td>
										<td>
											<div className="skeleton w-100 px-0"></div>
										</td>
										<td>
											<div className="skeleton w-100 px-0"></div>
										</td>
										<td>
											<div className="d-flex align-items-center gap-3">
												<span>Rp. </span>
											</div>
										</td>
										<td className="p-0 text-center align-middle px-1">
											<i className="bi bi-dash-square-fill text-danger fs-6 cursor-pointer" />
										</td>
									</tr>
									<tr>
										<td colSpan={5}>
											<i className="bi bi-plus-circle-fill text-success fs-6" />
											<span className="fs-6 fw-bold ps-3">
												{' '}
												Add New Data
											</span>
										</td>
									</tr>
									<tr className="border border-1 align-middle">
										<td colSpan={3}>
											<p className="text-end pe-10 fs-3 fw-bold">
												Total
											</p>
										</td>
										<td colSpan={4}>
											<p className="fs-3 fw-bold"></p>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<div className="col-12">
							<div className="fs-6 fw-semibold mt-3">
								<i className="fi fi-ss-note text-dark pe-5 fs-6 " />
								Keterangan
							</div>
							<label
								htmlFor=""
								className="form-label-sm fw-semibold my-3"
							>
								Notes
							</label>
							<div className="skeleton w-100 px-0"></div>
						</div>
					</div>
				</Tabs>
			</TabPanel>
		</Tabs>
	);
}

export default TabLoader;
