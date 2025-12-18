import React from 'react';
import style from './style.module.css';
import { toAbsoluteUrl } from '../../../_metronic/helpers';
type Props = {
	headerTitle: string;
	dataValue: number | undefined;
};

const CardNoChart: React.FC<Props> = ({ headerTitle, dataValue }) => {
	return (
		<div
			className={
				`card my-4 border-1 border-secondary rounded-3 shadow ` +
				style.bg__card
			}
			style={{
				backgroundImage: `url(${toAbsoluteUrl(
					'media/illustrations/card_dashboard.svg'
				)})`,
			}}
		>
			<div className="card-header border-0 d-flex align-items-center max-h-50px py-2">
				<h6 className="fw-light">{headerTitle}</h6>
				{/* <button className="btn btn-sm btn-icon btn-active-light-primary">
					<i className="fi fi-rs-menu-dots-vertical fs-6" />
				</button> */}
			</div>
			<div className="card-body pt-0 pb-2">
				<h1 className="" style={{ fontSize: 40 }}>
					{dataValue}
				</h1>
			</div>
			<div className="card-footer py-0 border-0"></div>
		</div>
	);
};

export default CardNoChart;
