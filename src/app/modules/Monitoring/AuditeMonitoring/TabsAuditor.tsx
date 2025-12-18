import React from 'react';
import { Link } from 'react-router-dom';

const TabsAuditor: React.FC = () => {
	return (
		<div className="d-flex ">
			<Link
				to="/monitoring/audit-information"
				className={
					'btn btn-light h-50px rounded-bottom-0 d-flex align-items-center gap-2  '
				}
			>
				<i className="bi bi-check-circle-fill text-primary fs-5"></i>
				<span className="fs-6 fw-semibold text-primary">Unit</span>
			</Link>
			<Link
				to="/monitoring/auditor-information"
				className={
					'btn btn-light h-50px rounded-bottom-0 d-flex align-items-center gap-2 opacity-50'
				}
			>
				<i className="bi bi-list-check text-primary fs-4"></i>
				<span className="fs-6 fw-semibold text-primary">Auditor</span>
			</Link>
		</div>
	);
};

export default TabsAuditor;
