import React from 'react';

const GanttLoader = () => {
	return (
		<div className="card-body px-1 py-4 h-150px">
			<div className="skeleton h-25 p-0"></div>
			<div className="skeleton h-75"></div>
		</div>
	);
};

export default GanttLoader;
