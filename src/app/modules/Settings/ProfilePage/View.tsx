import React from 'react';
import TabProfile from './TabProfile';
import ProfileImage from './ProfileImage';
import ProfileLoader from '../../Helper/LoaderComponents/ProfileLoader';

type Props = {
	data: EmployeesType;
	isLoading: boolean;
};

const View: React.FC<Props> = ({ data, isLoading }) => {
	if (isLoading) return <ProfileLoader />;
	else
		return (
			<div className="container-fluid px-0">
				<div className="row">
					<div className="col-12">
						<div className="">
							<div className="bg-white rounded-top d-flex flex-row p-5 p-lg-6">
								<ProfileImage urlPhotoProfile={data?.photo} />
								<div className="w-50 h-25 my-2 h-lg-150px w-lg-50 d-flex flex-column justify-content-center gap-2">
									<h3 className="fw-bold">{data?.name}</h3>
									<div className="text-muted d-flex align-items-center gap-4">
										<i className="bi bi-envelope align-items-center"></i>
										<span>
											{data?.users?.email
												? data?.users?.email
												: '-'}
										</span>
									</div>
									<div className="text-muted d-flex align-items-center gap-4">
										<i className="bi bi-telephone align-items-center"></i>
										<span>{data?.telp}</span>
									</div>
									<div className="text-muted d-flex align-items-center gap-4">
										<i className="bi bi-geo-alt-fill"></i>
										<span>
											{data?.users?.address
												? data?.users?.address
												: '-'}
										</span>
									</div>
								</div>
							</div>
							<ul className="nav nav-tabs nav-line-tabs mb-5 fs-6 px-10 bg-white rounded-bottom px-5">
								{/* Tab List */}
								<li className="nav-item">
									<a
										className="nav-link text-active-primary fw-semibold active"
										data-bs-toggle="tab"
										href="#detailUser"
									>
										<i className="bi bi-person-fill pe-3"></i>
										<span>Detail User</span>
									</a>
								</li>
								<li className="nav-item">
									<a
										className="nav-link text-active-primary fw-semibold"
										data-bs-toggle="tab"
										href="#ubahPassword"
									>
										<i className="bi bi-pencil-fill pe-3"></i>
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
									<TabProfile data={data} />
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

export default View;
