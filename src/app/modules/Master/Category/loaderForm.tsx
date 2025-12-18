import React from 'react';

const LoaderForm = () => {
	return (
		<div className="modal-body">
			<div className="d-flex justify-content-center align-items-center py-10">
				<div className="spinner-border text-primary" role="status">
					<span className="visually-hidden">Loading...</span>
				</div>
			</div>
		</div>
	);
};

export default LoaderForm;
