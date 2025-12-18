import React from 'react';
import './Loader.css';

const LoaderTable = () => {
	return (
		<div className="card-body px-2">
			<div className="skeleton"></div>
			<div className="skeleton"></div>
			<div className="skeleton"></div>
			<div className="skeleton"></div>
			<div className="skeleton"></div>
		</div>
	);
};

export default LoaderTable;
