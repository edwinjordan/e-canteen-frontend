import React from 'react';

const LoaderForm: React.FC<any> = () => {
	return (
		<div className="offcanvas-body">
			<div className="container">
				<div className="row">
					<div className="col-12">
						<label htmlFor="" className="form-label">
							Finding Type Code
						</label>
						<div className="skeleton w-100 px-0 h-25px"></div>
					</div>
					<div className="col-12">
						<label htmlFor="" className="form-label">
							Finding Type Name
						</label>
						<div className="skeleton w-100 px-0 h-25px"></div>
					</div>
					<div className="col-12">
						<label htmlFor="" className="form-label">
							Finding Category
						</label>
						<div className="skeleton w-100 px-0 h-25px"></div>
					</div>
					<div className="col-12 mb-10">
						<label htmlFor="" className="form-label">
							Status
						</label>
						<div className="skeleton w-50 h-25px"></div>
					</div>
					<div className="col-lg-12 text-center">
						<div className="skeleton w-50 h-25px"></div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoaderForm;
