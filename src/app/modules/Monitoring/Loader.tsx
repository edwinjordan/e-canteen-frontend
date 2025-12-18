import React from 'react';
import { toAbsoluteUrl } from '../../../_metronic/helpers';

const Loader = () => {
	return (
		<div className="card-body d-flex flex-column justify-content-center align-items-center">
			<h3>Loading..</h3>
			<img
				src={toAbsoluteUrl('media/patterns/rolling.gif')}
				className="w-50px"
				alt=""
			/>
		</div>
	);
};

export default Loader;
