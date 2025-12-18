import React from 'react';
import './Loader.css';

const LoaderNotification = () => {
	return (
		<>
			<div className="my-3">
				<div className="skeleton h-50px"></div>
				<div className="skeleton h-50px"></div>
				<div className="skeleton h-50px"></div>
			</div>
		</>
	);
};

export default LoaderNotification;
