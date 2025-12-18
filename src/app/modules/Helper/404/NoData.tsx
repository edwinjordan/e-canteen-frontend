import React from 'react';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';
type Props = {
	message?: string;
};

function NoData({ message }: Props) {
	return (
		<div className="container">
			<div className="row">
				<div className="col-lg-12 h-400px d-flex flex-column align-items-center justify-content-center">
					<h3 className="text-center">
						{message ?? 'No Data, Select another unit'}
					</h3>
					<img
						src={toAbsoluteUrl(
							'/media/illustrations/sigma-1/17.png'
						)}
						className="w-25 me-10"
						alt="no data"
					/>
				</div>
			</div>
		</div>
	);
}

export default NoData;
