import React from 'react';

interface Props {
	headerTitle?: string;
}

const LoaderCardComponent: React.FC<Props> = ({ headerTitle }) => {
	return (
		<div className="card">
			<div className="card-header border-bottom border-2 d-flex justify-content-between align-items-center">
				<div className="d-flex flex-row align-items-center gap-3">
					<i
						className="fi fi-rs-clipboard-list fs-2 pr-5"
						style={{ color: '#133C69' }}
					/>
					<h3 className="mt-2 pl-4">{headerTitle}</h3>
				</div>
			</div>
			<div className="card-body row">
				<div className="col-lg-12 my-3">
					<div className="skeleton w-100px px-0 h-15px"></div>
					<div className="skeleton w-100 px-0"></div>
				</div>
				<div className="col-lg-12 my-3">
					<div className="skeleton w-100px px-0 h-15px"></div>
					<div className="skeleton w-100 px-0 h-150px"></div>
				</div>
				<div className="col-lg-6 my-3">
					<div className="skeleton w-100px px-0 h-15px"></div>
					<div className="skeleton w-100 h-150px"></div>
				</div>
				<div className="col-lg-6 my-3">
					<div className="skeleton w-100px px-0 h-15px"></div>
					<div className="skeleton w-100 h-150px"></div>
				</div>
			</div>
		</div>
	);
};

export default LoaderCardComponent;
