import React from 'react';

const Wizard2 = () => {
	return (
		<div className="container">
			<div className="card px-0">
				<div className="row w-100 px-0">
					<div className="col-lg-6 ">
						<label htmlFor="" className="form-label form-label-sm ">
							Team Leader
						</label>
						<div className="skeleton "></div>
					</div>
					<div className="col-lg-6 ">
						<label htmlFor="" className="form-label form-label-sm ">
							Team Member 1
						</label>
						<div className="skeleton "></div>
					</div>
					<div className="col-lg-6 offset-6 ">
						<label htmlFor="" className="form-label form-label-sm ">
							Team Member 2
						</label>
						<div className="skeleton "></div>
					</div>
					<div className="col-lg-6 offset-6">
						<label htmlFor="" className="form-label form-label-sm ">
							Team Member 3
						</label>
						<div className="skeleton "></div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Wizard2;
