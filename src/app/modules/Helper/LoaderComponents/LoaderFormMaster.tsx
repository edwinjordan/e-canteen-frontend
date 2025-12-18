import React from 'react';

type Props = {
	menuName?: string;
};
const LoaderFormDetail: React.FC<Props> = ({ menuName }) => {
	return (
		<div className="container-fluid mt-10">
			<div className="row">
				<div className="col-12 my-5">
					<div className="skeleton w-50 px-0 h-20px"></div>
					<div className="skeleton w-100 px-0 h-20px"></div>
				</div>
				<div className="col-12 my-5">
					<div className="skeleton w-50 px-0 h-20px"></div>
					<div className="skeleton w-100 px-0 h-20px"></div>
				</div>
				<div className="col-12 my-5">
					<div className="skeleton w-50 px-0 h-20px"></div>
					<div className="d-flex">
						<div className="skeleton w-50 px-0 h-20px"></div>
						<div className="skeleton w-50 px-0 h-20px"></div>
					</div>
				</div>
				<div className="col-12 my-5">
					<div className="skeleton w-50 px-0 h-20px"></div>
					<div className="skeleton w-100 px-0 h-20px"></div>
				</div>
				<div className="col-12 my-5 d-flex flex-center">
					<div className="skeleton w-50 px-0 h-20px"></div>
				</div>
			</div>
		</div>
	);
};

export default LoaderFormDetail;
