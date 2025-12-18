import React from 'react';
import GanttLoader from '../../Helper/LoaderComponents/GanttLoader';
import { Gantt } from 'gantt-task-react';
import 'gantt-task-react/dist/index.css';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';

type Props = {
	expanderHandler: (task: any) => void;
	dataGantt: any;
	ganttLoading: boolean;
};

const GanttAudit: React.FC<Props> = ({
	dataGantt,
	expanderHandler,
	ganttLoading,
}) => {
	return (
		<div className="card rounded-3 p-0">
			{ganttLoading ? (
				<GanttLoader />
			) : (
				<div className="card-body">
					{dataGantt.length !== 0 ? (
						<Gantt
							onExpanderClick={expanderHandler}
							barBackgroundColor="#3D93F5"
							tasks={dataGantt}
						/>
					) : (
						<div className="d-flex flex-center">
							<img
								src={toAbsoluteUrl(
									'/media/illustrations/sigma-1/15.png'
								)}
								className="w-25"
								alt=""
							/>
							<h1 className="text-center fw-bolder">No Data</h1>
						</div>
					)}
				</div>
			)}
		</div>
	);
};

export default GanttAudit;
