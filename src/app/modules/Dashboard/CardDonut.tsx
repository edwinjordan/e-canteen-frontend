import React from 'react';
// eslint-disable-next-line import/default
import Chart from 'react-apexcharts';
import { IChartState } from './useDashboard';
import { getDefaultOptionsForDonutChart } from './useDashboard';

type Props = {
	dataValues: IChartState;
	headerTitle: string;
	date: string;
};

const CardDonut: React.FC<Props> = ({ dataValues, headerTitle, date }) => {
	return (
		<div className="card mb-5 shadow">
			<div className="card-header d-flex flex-column justify-content-center border-0 pt-5">
				<h3 className="fw-bolder fs-3">{headerTitle}</h3>
				<h6 className="text-muted fw-semibold">{date}</h6>
			</div>
			<div className="card-body d-flex flex-center">
				<Chart
					type="donut"
					height={400}
					width={400}
					options={getDefaultOptionsForDonutChart(
						dataValues.categories
					)}
					series={dataValues.series}
				/>
			</div>
		</div>
	);
};

export default CardDonut;
