import React from 'react';

const ProfileLoader = () => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="">
						<div className="bg-white rounded-top d-flex flex-row p-5 p-lg-6">
							<div className="skeleton w-100px px-0 h-100px h-lg-150px w-200px rounded-3 me-5"></div>
							<div className="w-50 h-25 my-2 h-lg-150px w-lg-50 d-flex flex-column justify-content-center gap-2">
								{/* <h3 className="fw-bold">{data.name}</h3> */}
								<div className="skeleton w-50 px-0 h-25px"></div>
								<div className="text-muted d-flex align-items-center gap-4">
									<i className="fi fi-rs-envelope align-items-center" />
									<div className="skeleton w-100 w-lg-50 p-0 h-15px"></div>
								</div>
								<div className="text-muted d-flex align-items-center gap-4">
									<i className="fi fi-rs-phone-call align-items-center" />
									<div className="skeleton w-100 w-lg-50 p-0 h-15px"></div>
								</div>
								<div className="text-muted d-flex align-items-center gap-4">
									<i className="fi fi-rs-marker" />
									<div className="skeleton w-100 w-lg-50 p-0 h-15px"></div>
								</div>
							</div>
						</div>
						<ul className="nav nav-tabs nav-line-tabs mb-5 fs-6 px-10 bg-white rounded-bottom px-5">
							{/* Tab List */}
							<li className="nav-item">
								<a
									className="nav-link disabled fw-semibold"
									data-bs-toggle="tab"
									href="#detailUser"
								>
									<i className="fi fi-ss-user pe-3" />
									<span>Detail User</span>
								</a>
							</li>
							<li className="nav-item nav-disabled">
								<a
									className="nav-link disabled fw-semibold"
									data-bs-toggle="tab"
									href="#ubahPassword"
								>
									<i className="fi fi-ss-pencil pe-3" />
									<span>Ubah Password</span>
								</a>
							</li>
						</ul>
						{/* Tab Component */}
						<div
							className="tab-content bg-transparent mt-5"
							id="myTabContent"
						>
							{/* Tab Profile */}
							<div
								className="tab-pane fade active show"
								id="detailUser"
								role="tabpanel"
							>
								<div className="card">
									<div className="card-header d-flex align-items-center">
										<h3 className="fw-bold">Detail User</h3>
									</div>
									<div className="card-body">
										<div className="row my-3 fs-6">
											<div className="col-lg-4 text-muted">
												Full Name
											</div>
											<div className="col-lg-8 fw-semibold">
												<div className="skeleton w-100 w-lg-50 p-0 h-15px"></div>
											</div>
										</div>
										<div className="row my-3 fs-6">
											<div className="col-lg-4 text-muted">
												Email
											</div>
											<div className="col-lg-8 fw-semibold">
												<div className="skeleton w-100 w-lg-50 p-0 h-15px"></div>
											</div>
										</div>
										<div className="row my-3 fs-6">
											<div className="col-lg-4 text-muted">
												NIP
											</div>
											<div className="col-lg-8 fw-semibold">
												{' '}
												<div className="skeleton w-100 w-lg-50 p-0 h-15px"></div>
											</div>
										</div>
										<div className="row my-3 fs-6">
											<div className="col-lg-4 text-muted">
												Telp
											</div>
											<div className="col-lg-8 fw-semibold">
												{' '}
												<div className="skeleton w-100 w-lg-50 p-0 h-15px"></div>
											</div>
										</div>
										<div className="row my-3 fs-6">
											<div className="col-lg-4 text-muted">
												Address
											</div>
											<div className="col-lg-8 fw-semibold">
												<div className="skeleton w-100 w-lg-50 p-0 h-15px"></div>
											</div>
										</div>
									</div>
								</div>
							</div>
							{/* Tab Ubah Password */}
							<div
								className="tab-pane fade"
								id="ubahPassword"
								role="tabpanel"
							>
								{/* <TabProfile /> */}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProfileLoader;
