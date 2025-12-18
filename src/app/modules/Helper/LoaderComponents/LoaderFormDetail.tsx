import React from 'react';

type Props = {
	menuName?: string;
};
const LoaderFormDetail: React.FC<Props> = ({ menuName }) => {
	return (
		<div className="container-fluid">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header d-flex align-items-center">
							<span className="fs-4 fw-bold">{menuName}</span>
						</div>
						<div className="card-body px-3 py-0">
							<div className="row ">
								<div className="col-lg-3 col-md-6 col-sm-12 border border-1 h-100px d-flex flex-column flex-center h-125px">
									<div className="skeleton w-50 px-0 h-20px"></div>
									<div className="skeleton w-100 px-0"></div>
								</div>
								<div className="col-lg-3 col-md-6 col-sm-12 border border-1 h-100px d-flex flex-column flex-center h-125px">
									<div className="skeleton w-50 px-0 h-20px"></div>
									<div className="skeleton w-100 px-0"></div>
								</div>
								<div className="col-lg-3 col-md-6 col-sm-12 border border-1 h-100px d-flex flex-column flex-center h-125px">
									<div className="skeleton w-50 px-0 h-20px"></div>
									<div className="skeleton w-100 px-0"></div>
								</div>
								<div className="col-lg-3 col-md-6 col-sm-12 border border-1 h-100px d-flex flex-column flex-center h-125px">
									<div className="skeleton w-50 px-0 h-20px"></div>
									<div className="skeleton w-100 px-0"></div>
								</div>
							</div>
							<div className="card-body">
								<div className="row">
									<div className="col-12">
										<div className="skeleton w-25 px-0"></div>
										<div className="separator my-3 border border-1"></div>
									</div>
									<div className="col-lg-4">
										<div className="skeleton w-100 px-0"></div>
									</div>
									<div className="col-lg-4">
										<div className="skeleton w-100 px-0"></div>
										<div className="skeleton w-100 px-0"></div>
										<div className="skeleton w-100 px-0"></div>
									</div>
									<div className="col-lg-4">
										<div className="skeleton w-100 px-0"></div>
										<div className="skeleton w-100 px-0"></div>
										<div className="skeleton w-100 px-0"></div>
									</div>
								</div>
							</div>
							<div className="card-body">
								<div className="row">
									<div className="col-12 s">
										<div className="skeleton w-25 px-0"></div>
										<div className="separator my-3 border border-1"></div>
									</div>
									<div className="col-12">
										<div className="skeleton w-100 px-0"></div>
										<div className="skeleton w-100 px-0"></div>
										<div className="skeleton w-100 px-0"></div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoaderFormDetail;
