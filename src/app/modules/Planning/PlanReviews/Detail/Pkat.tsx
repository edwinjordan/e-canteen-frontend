import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import DetailAudit from './DetailAudit';
import LoaderFormPkat2 from '../../../Helper/LoaderComponents/LoaderFormPkat2';
import {
	headersDefault,
	getBaseUrl,
	formatter,
} from '../../../Helper/services/utils';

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
