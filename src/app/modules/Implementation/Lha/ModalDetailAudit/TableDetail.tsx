import dayjs from 'dayjs';
import React from 'react';

type Props = {
	data: AuditReal;
};

const TableDetail: React.FC<Props> = ({ data }) => {
	return (
		<div className="row px-3 d-flex justify-content-center">
			<div className="col-lg-2 d-flex flex-column flex-center border border-1 border-right-0 border-top-0 h-100px">
				<h5 className="text-muted">Audit Type</h5>
				<h5 className="text-info">{data?.tipeAuditName}</h5>
			</div>
			<div className="col-lg-3 d-flex flex-column flex-center border border-1 border-right-0 border-top-0 h-100px">
				<h5 className="text-muted">Auditee</h5>
				<h5 className="text-info">{data?.auditeName}</h5>
			</div>
			<div className="col-lg-3 d-flex flex-column flex-center border border-1 border-right-0 border-top-0 h-100px">
				<h5 className="text-muted">Audit Period</h5>
				<h5 className={'text-info'}>
					{dayjs(data?.start).format('DD/MM/YYYY')} -{' '}
					{dayjs(data?.end).format('DD/MM/YYYY')}
				</h5>
			</div>
			<div className="col-lg-1 d-flex flex-column flex-center border border-1 border-top-0 h-100px">
				<h5 className="text-muted">Duration</h5>
				<h5 className={'text-info'}>{data?.duration}</h5>
			</div>
			<div className="col-lg-3 d-flex flex-column flex-center border border-1 border-top-0 h-100px">
				<h5 className="text-muted">No. SP</h5>
				<h5 className={'text-info'}>{data?.noSt}</h5>
			</div>
		</div>

	);
};

export default TableDetail;
