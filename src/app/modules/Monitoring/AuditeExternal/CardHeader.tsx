import React from 'react';
import { useNavigate } from 'react-router-dom';

type Props = {
	menu?: string;
};

const CardHeader: React.FC<Props> = ({ menu }) => {
	const navigateTo = useNavigate();
	return (
		<div className="card-header d-flex justify-content-start align-items-center gap-4">
			<button
				className="btn btn-sm btn-icon btn-outline btn-outline-primary"
				onClick={() => navigateTo(-1)}
				type="button"
			>
				<i className="bi bi-chevron-left"></i>
			</button>
			<span className="fs-4 fw-bold">{menu}</span>
		</div>
	);
};

export default CardHeader;
