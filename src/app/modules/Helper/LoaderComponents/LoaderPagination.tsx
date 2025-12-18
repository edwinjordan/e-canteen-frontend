import React from 'react';
import './Loader.css';

const LoaderPagination = () => {
	return (
		<div className="d-flex justify-content-between align-items-center">
			<div className="skeleton w-25"></div>
			<div className="skeleton w-25"></div>
		</div>
	);
};

export default LoaderPagination;
