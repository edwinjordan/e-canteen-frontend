import React from 'react';

const FormSidbar1 = () => {
	return (
		<div className="container">
			<div className="card px-0">
				<div className="row w-100 px-0">
					<div className="col-lg-12 px-0 mb-5">
						<label htmlFor="" className="form-label-sm ps-0 pb-5">
							Code
						</label>
						<div className="skeleton ps-0"></div>
					</div>
					<div className="col-lg-12 px-0 mb-5">
						<label htmlFor="" className="form-label-sm ps-0 pb-5">
							Audite Name
						</label>
						<div className="skeleton ps-0"></div>
					</div>
					<div className="col-lg-12 px-0 mb-5">
						<label htmlFor="" className="form-label-sm ps-0 pb-5">
							Parent Name
						</label>
						<div className="skeleton ps-0"></div>
					</div>
					<label htmlFor="" className="form-label-sm ps-0 pb-5">
						Status
					</label>
					<div className="col-lg-6 px-0 mb-5">
						<div className="skeleton ps-0 w-100"></div>
					</div>
					<div className="col-lg-6 px-0 mb-10">
						<div className="skeleton ps-0 w-100"></div>
					</div>
					<div className="col-lg-12 pe-0 d-flex justify-content-center">
						<div className="skeleton d-block w-120px"></div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default FormSidbar1;
