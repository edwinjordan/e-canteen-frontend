import React, { useEffect, useState } from 'react';
import DetailAudit from './DetailAudit';
import LoaderFormPkat2 from '../../../Helper/LoaderComponents/LoaderFormPkat2';

type Props = {
	data: any;
	isLoading: boolean;
};

const Pkat: React.FC<Props> = ({ data, isLoading }) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12 px-0">
					{isLoading ? (
						<LoaderFormPkat2 />
					) : (
						<DetailAudit values={data} />
					)}
				</div>
			</div>
		</div>
	);
};

export default Pkat;
