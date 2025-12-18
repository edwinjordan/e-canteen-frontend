import React from 'react';

const LoaderRiskAssessmentList = () => (
	<>
		<div className="row">
			<div className="col-lg-4 min-h-100px">
				<label
					htmlFor="year"
					className="form-label form-label-sm text-primary"
				>
					Unit
				</label>
				<div className="skeleton"></div>
			</div>
			<div className="col-lg-4">
				<label
					htmlFor="tahun"
					className="form-label form-label-sm text-primary"
				>
					Period
				</label>
				<div className="skeleton"></div>
			</div>
			<div className="col-lg-4 d-flex flex-column justify-content-center gap-5">
				<label htmlFor="" className="form-label text-primary">
					Previous Audit : <span className="text-dark"></span>
				</label>
				<label htmlFor="" className="form-label text-primary">
					Next Audit : <span className="text-dark"></span>
				</label>
			</div>
			<div className="col-lg-12 my-5 overflow-auto mt-10 px-0 mx-0"></div>
		</div>
		<div className="col-lg-12 mb-5">
			<div className="skeleton"></div>
			<div className="skeleton w-25 ms-auto"></div>
		</div>
	</>
);

export default LoaderRiskAssessmentList;
