import React from 'react';
import { useNavigate } from 'react-router-dom';
import Pkat from './Pkat';
import { Gantt } from 'gantt-task-react';
import 'gantt-task-react/dist/index.css';
import GanttLoader2 from '../../../Helper/LoaderComponents/GanttLoader2';
import dayjs from 'dayjs';
import LoaderTable2 from '../../../Helper/LoaderComponents/LoaderTable2';
import NavbarApprove from '../../../Helper/Navbar/NavbarApprove';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import ModalApproverList from '../../../Helper/ApproverList/ModalApproverList';
import { Task } from 'gantt-task-react/dist/types/public-types';
import ModalHistory from '../../../Helper/History/ModalHistory';

type Props = {
	data: any;
	isLoading: boolean;
	gantt: any;
	table: any;
	handleRejectAuditPlan: any;
	handleAcceptAuditPlan: any;
	dataHistory: { data: History[] };
	historyLoading: boolean;
	getHistory: () => void;
	approvalPkat: { data: Approver[] };
	approvalPkatLoading: boolean;
	approvalPkatRefetch: () => void;
};

const View: React.FC<Props> = ({
	data,
	isLoading,
	gantt,
	table,
	handleAcceptAuditPlan,
	handleRejectAuditPlan,
	dataHistory,
	historyLoading,
	getHistory,
	approvalPkat,
	approvalPkatLoading,
	approvalPkatRefetch,
}) => {
	const navigateTo = useNavigate();

	const StandardTooltipContent: React.FC<{
		task: Task;
		fontSize: string;
		fontFamily: string;
	}> = ({ task, fontSize, fontFamily }) => {
		const tooltipDefaultContainer = {
			fontSize,
			fontFamily,
			background: '#fff',
			padding: '2px 12px 2px 12px',
			transform: 'translateY(1rem)',
			maxWidth: '20rem',
			borderRadius: '10px',
			boxShadow:
				'0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23)',
		};
		const tooltipDefaultContainerParagraph = {
			fontSize: '12px',
			marginBottom: '6px',
			color: '#666',
		};

		const bussinessCalcDay = (startDate: Date, endDate: Date): number => {
			let count = 0;
			const currentDate = new Date(startDate);

			while (currentDate <= endDate) {
				const dayOfWeek = currentDate.getDay();
				if (dayOfWeek !== 6 && dayOfWeek !== 0) {
					count++;
				}
				currentDate.setDate(currentDate.getDate() + 1);
			}

			return count;
		};

		return (
			<div style={tooltipDefaultContainer}>
				<b style={{ fontSize: fontSize + 3 }}>{`${
					task.name
				}: ${task.start.getDate()}/${
					task.start.getMonth() + 1
				}/${task.start.getFullYear()} - ${task.end.getDate()}/${
					task.end.getMonth() + 1
				}/${task.end.getFullYear()}`}</b>
				{task.end.getTime() - task.start.getTime() !== 0 && (
					<p
						style={tooltipDefaultContainerParagraph}
					>{`Duration: ${bussinessCalcDay(
						task.start,
						task.end
					)} day(s)`}</p>
				)}
			</div>
		);
	};

	return (
		<div className="w-100 px-0">
			<div className="card">
				<div className="card-header d-flex align-items-center justify-content-start gap-4">
					<button
						className="btn btn-sm btn-icon btn-outline btn-outline-primary"
						onClick={() => navigateTo(-1)}
					>
						<i className="bi bi-chevron-left fs-6" />
					</button>
					<h3 className="fw-bold">{data?.nama}</h3>
				</div>

				<div className="card-body p-0 d-flex">
					<div className="w-50 w-lg-75 overflow-auto">
						<table style={{ width: '1500px' }}>
							<thead>
								<tr className="text-center border border-1 fw-bold h-50px">
									<td className="w-300px">Audit</td>
									<td>Type of Activity</td>
									<td>Audit Type</td>
									<td>Duration</td>
									<td>Start Date</td>
									<td>End Date</td>
									<td>Report Date</td>
									<td>Information</td>
								</tr>
							</thead>
							<tbody>
								{isLoading && gantt.length === 0 ? (
									<LoaderTable2 />
								) : (
									table?.map((item: any, key: React.Key) => {
										return (
											<tr
												key={key}
												className="border border-1 h-50px"
											>
												<td className="ps-5">
													{item.judul}
												</td>
												<td className="text-center">
													{item.jenisKegiatanName}
												</td>
												<td className="text-center">
													{item.tipeName}
												</td>
												<td className="text-center">
													{item.duration}
												</td>
												<td className="text-center">
													{dayjs(item.start).format(
														'DD/MM/YYYY'
													)}
												</td>
												<td className="text-center">
													{dayjs(item.end).format(
														'DD/MM/YYYY'
													)}
												</td>
												<td className="text-center">
													{dayjs(item.end).format(
														'DD/MM/YYYY'
													)}
												</td>
												<td>{item.keterangan}</td>
											</tr>
										);
									})
								)}
							</tbody>
						</table>
					</div>
					<div className="w-50 w-lg-25 overflow-auto">
						{isLoading && gantt.length === 0 ? (
							<GanttLoader2 />
						) : gantt.length === 0 ? (
							<></>
						) : (
							<Gantt
								tasks={gantt}
								listCellWidth={''}
								TooltipContent={StandardTooltipContent}
							/>
						)}
					</div>
				</div>
			</div>
			<div className="container-fluid">
				<Pkat data={data} isLoading={isLoading && gantt.length === 0} />
			</div>
			{(!isLoading && data?.statusName === 'SELESAI') ||
			data?.statusName === 'DITOLAK' ||
			data?.statusName === 'DISETUJUI' ||
			data?.statusName === 'DRAFT' ? (
				<div className="position-sticky bottom-0 d-flex justify-content-end gap-5 py-3 bg-white">
					<button
						type="button"
						className="btn btn-sm btn-outline btn-primary btn-outline-primary"
						onClick={() => approvalPkatRefetch()}
						data-bs-toggle="modal"
						data-bs-target="#approver"
					>
						<i className="fi fi-rs-time-past fs-6 me-2" />
						Approver List
					</button>
					<button
						type="button"
						className="btn btn-sm btn-outline btn-primary btn-outline-primary"
						onClick={() => getHistory()}
						data-bs-toggle="modal"
						data-bs-target="#history"
					>
						<i className="fi fi-rs-time-past fs-6 me-2" />
						History
					</button>
				</div>
			) : (
				<>
					<NavbarApprove
						discardButton={false}
						approvalRefetch={approvalPkatRefetch}
					/>
					<ModalConfirmation
						handlerApprove={handleAcceptAuditPlan}
						idModal="approveAuditExternal"
						typeModal="approve"
					/>
					<ModalConfirmation
						handlerReject={handleRejectAuditPlan}
						textArea
						idModal="rejectAuditExternal"
						typeModal="reject"
					/>
				</>
			)}
			<ModalApproverList
				data={approvalPkat}
				isLoading={approvalPkatLoading}
			/>
			<ModalHistory data={dataHistory} isLoading={historyLoading} />
		</div>
	);
};

export default View;
