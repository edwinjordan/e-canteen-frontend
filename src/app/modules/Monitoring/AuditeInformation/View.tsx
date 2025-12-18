import React from 'react';
import FormUnit from '../../Monitoring/FormMonitoring';
import GanttAudit from './GanttAudit';
import TabsUnit from './TabsUnit';

type Option = {
	value: string | number;
	label: string | number;
  };

type Props = {
	dataGantt: any;
	handlerSubmit: (values: any) => void;
	status: Option[];
	units: AuditeesType[];
	optionsUnit: Option[];
	initValues: any;
	years: Option[];
	validationFilter: any;
	ganttLoading: boolean;
	handleExpanderClick: (task: any) => void;
};

const View: React.FC<Props> = ({
	dataGantt,
	handlerSubmit,
	initValues,
	status,
	units,
	optionsUnit,
	years,
	validationFilter,
	ganttLoading,
	handleExpanderClick,
}) => {
	return (
		<div className="container-fluid px-0">
			<div className="row mb-10">
				<div className="col-12">
					<TabsUnit />
					<div className="card rounded-start-0 h-200px">
						<div className="card-header d-flex align-items-center">
							<h3>Audit Planning Detail</h3>
						</div>
						<FormUnit
							initValues={initValues}
							statuses={status}
							validationFilter={validationFilter}
							units={units}
							optionsUnit={optionsUnit}
							years={years}
							handlerSubmit={handlerSubmit}
						/>
					</div>
				</div>
			</div>
			<GanttAudit
				dataGantt={dataGantt}
				ganttLoading={ganttLoading}
				expanderHandler={handleExpanderClick}
			/>
		</div>
	);
};

export default View;
