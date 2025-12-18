import React from 'react';

const LoaderForm: React.FC<any> = () => {
	return (
		<div className="container">
			<div className="row">
				<div className="col-12 h-80px">
					<label htmlFor="kode" className="form-label">
						Code
					</label>
					<div className="skeleton w-100 px-0 h-20px"></div>
				</div>
				<div className="col-12 h-80px">
					<label htmlFor="name" className="form-label">
						Type of Activity
					</label>
					<div className="skeleton w-100 px-0 h-20px"></div>
				</div>
				<div className="col-12 h-80px">
					<label htmlFor="detailTipe" className="form-label">
						Audit Types
					</label>
					<div className="skeleton w-100 px-0 h-20px"></div>
				</div>
				<div className="col-12 h-80px">
					<label htmlFor="name" className="form-label">
						Status
					</label>
					<div className="form-check w-100 d-flex flex-row gap-10 px-0">
						<div className="skeleton w-100 h-20px"></div>
						<div className="skeleton w-100 h-20px"></div>
					</div>
				</div>
				<div className="col-lg-12 text-center">
					<div className="skeleton w-50 h-25px"></div>
				</div>
			</div>
		</div>
	);
};

export default LoaderForm;
