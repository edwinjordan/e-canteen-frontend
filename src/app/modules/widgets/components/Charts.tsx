import React, { FC } from 'react';
import {
	ChartsWidget1,
	RecentOrdersCharts,
	ChartsWidget3,
	ChartsWidget4,
	ChartsWidget5,
	ChartsWidget6,
	RecentUsersCharts,
	ChartsWidget8,
} from '../../../../_metronic/partials/widgets';

const Charts: FC = () => {
	return (
		<>
			{/* begin::Row */}
			<div className="row g-5 g-xl-8">
				<div className="col-xl-6">
					<ChartsWidget1 className="card-xl-stretch mb-xl-8" />
				</div>
				<div className="col-xl-6">
					<RecentOrdersCharts className="card-xl-stretch mb-5 mb-xl-8" />
				</div>
			</div>
			{/* end::Row */}

			{/* begin::Row */}
			<div className="row g-5 g-xl-8">
				<div className="col-xl-6">
					<ChartsWidget3 className="card-xl-stretch mb-xl-8" />
				</div>
				<div className="col-xl-6">
					<ChartsWidget4 className="card-xl-stretch mb-5 mb-xl-8" />
				</div>
			</div>
			{/* end::Row */}

			{/* begin::Row */}
			<div className="row g-5 g-xl-8">
				<div className="col-xl-6">
					<ChartsWidget5 className="card-xl-stretch mb-xl-8" />
				</div>
				<div className="col-xl-6">
					<ChartsWidget6 className="card-xl-stretch mb-5 mb-xl-8" />
				</div>
			</div>
			{/* end::Row */}

			{/* begin::Row */}
			<div className="row g-5 g-xl-8">
				<div className="col-xl-6">
					<RecentUsersCharts className="card-xl-stretch mb-xl-8" />
				</div>
				<div className="col-xl-6">
					<ChartsWidget8 className="card-xl-stretch mb-5 mb-xl-8" />
				</div>
			</div>
			{/* end::Row */}
		</>
	);
};

export { Charts };
