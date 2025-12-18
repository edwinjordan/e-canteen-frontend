import React from 'react';
import dayjs from 'dayjs';

type Props = {
	index: any;
	statusName: string;
	date?: string;
	time?: string;
	penyetuju: string;
	position: string;
};

const ApproverListItem: React.FC<Props> = ({
	index,
	statusName,
	date,
	time,
	penyetuju,
	position,
}) => {
	function colorize(statusName: string) {
		switch (statusName) {
			case 'PENGAJUAN':
				return 'badge-light-warning';
			case 'SETUJU':
				return 'badge-light-success';
			case 'TOLAK':
				return 'badge-light-danger';
			default:
				return 'badge-light-warning';
		}
	}

	function toEnglish(statusName: string) {
		switch (statusName) {
			case 'PENGAJUAN':
				return 'In Process';
			case 'SETUJU':
				return 'Approve';
			case 'TOLAK':
				return 'Reject';
			default:
				return 'Draft';
		}
	}

	return (
		<div className="timeline pb-5 px-5">
			<div className="fw-normal px-10">
				<div className="d-flex justify-content-between">
					<h5 className="fw-semibold my-auto">
						{index + 1}. {penyetuju} - {position}
					</h5>
					<div>
						{/* <div
							className={`badge ${colorize(
								statusName
							)} ms-7 mb-4 px-6 py-4`}
						>
							{toEnglish(statusName)}
						</div>
						<p className="fs-8">
							At
							<span>
								{' '}
								{date !== '-' &&
								date !== '' &&
								date !== undefined
									? dayjs(date).format('DD MMM YYYY')
									: '-'}
							</span>
							{time !== '-' &&
							time !== '' &&
							time !== undefined ? (
								<>
									, <span>{time}</span>
								</>
							) : (
								''
							)}
						</p> */}
					</div>
				</div>
			</div>
		</div>
	);
};

export default ApproverListItem;
