import React from 'react';

const Wizard1 = () => {
	return (
		<div className="container">
			<div className="card px-0">
				<div className="row w-100 px-0">
					<div className="col-lg-6 ">
						<label htmlFor="" className="form-label form-label-sm ">
							Audit Start Period
						</label>
						<div className="skeleton "></div>
					</div>
					<div className="col-lg-6 ">
						<label htmlFor="" className="form-label form-label-sm ">
							Audit End Period
						</label>
						<div className="skeleton "></div>
					</div>
					<div className="col-lg-8 ">
						<label htmlFor="" className="form-label form-label-sm ">
							Nomor Surat Tugas
						</label>
						<div className="skeleton "></div>
					</div>
					<div className="col-lg-4 ">
						<label htmlFor="" className="form-label form-label-sm ">
							Upload Surat Tugas
						</label>
						<div className="skeleton "></div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Wizard1;
