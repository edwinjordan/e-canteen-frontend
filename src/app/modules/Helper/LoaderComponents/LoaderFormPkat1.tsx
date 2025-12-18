import React from 'react';

const LoaderFormPkat = () => {
	return (
		<div className="card sticky-lg-top" style={{ top: '20px', zIndex: 10 }}>
			<div className="card-header d-flex align-items-center fs-4 fw-semibold">
				Audit Plans Detail
			</div>
			<div className="card-body d-flex flex-row w-100 gap-5">
				<div className="row w-100">
					<div className="col-12">
						<label className="form-label-sm pb-3 fw-semibold">
							Audit Period
						</label>
						<div className="skeleton w-100 px-0"></div>
					</div>
					<div className="col-12 mt-5">
						<label className="form-label-sm pb-3 fw-semibold">
							Audit Plan Name
						</label>
						<div className="skeleton w-100 h-100px px-0"></div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoaderFormPkat;
