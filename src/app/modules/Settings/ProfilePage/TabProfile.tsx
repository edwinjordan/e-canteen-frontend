import React from 'react';

type Props = {
	data: EmployeesType;
};

const TabProfile: React.FC<Props> = ({ data }) => {
	return (
		<div className="card">
			<div className="card-header d-flex align-items-center">
				<h3 className="fw-bold">Detail User</h3>
			</div>
			<div className="card-body">
				<div className="row my-3 fs-6">
					<div className="col-lg-4 text-muted">Full Name</div>
					<div className="col-lg-8 fw-semibold">{data?.name}</div>
				</div>
				<div className="row my-3 fs-6">
					<div className="col-lg-4 text-muted">Email</div>
					<div className="col-lg-8 fw-semibold">
						{data?.users?.email ? data?.users?.email : '-'}
					</div>
				</div>
				<div className="row my-3 fs-6">
					<div className="col-lg-4 text-muted">NIP</div>
					<div className="col-lg-8 fw-semibold">
						{' '}
						{data?.users?.email ? data?.users?.email : '-'}
					</div>
				</div>
				<div className="row my-3 fs-6">
					<div className="col-lg-4 text-muted">Telp</div>
					<div className="col-lg-8 fw-semibold">
						{' '}
						{data?.telp ? data?.telp : '-'}
					</div>
				</div>
				<div className="row my-3 fs-6">
					<div className="col-lg-4 text-muted">Address</div>
					<div className="col-lg-8 fw-semibold">
						{data?.users?.address ? data?.users?.address : '-'}
					</div>
				</div>
			</div>
		</div>
	);
};

export default TabProfile;
