import { toAbsoluteUrl } from '../../../../_metronic/helpers';
import React from 'react';
import dayjs from 'dayjs';

type Props = {
	type?: string;
	category: string;
	date?: string;
	time?: string;
	name?: string;
	message?: string;
	pegawai?: string;
	penyetuju?: string;
	pegawaiPp?: string;
};

const HistoryItem: React.FC<Props> = ({
	type,
	date,
	time,
	name,
	message,
	pegawai,
	penyetuju,
	category,
	pegawaiPp,
}) => {
	const getFirsChar = pegawai ? pegawai.charAt(0).toLocaleUpperCase() : '';

	const logos = (type?: string) => {
		const newType = type?.toLowerCase();
		switch (newType) {
			case 'created':
				return (
					<i
						className="fi fi-rs-add d-flex p-2 rounded-circle"
						style={{
							color: '#2A83E4',
							fontSize: '24px',
							backgroundColor: '#BAD2EE',
						}}
					/>
				);
			case 'approved':
				return (
					<i
						className="fi fi-rs-check-circle d-flex p-2 text-success rounded-circle"
						style={{ fontSize: '24px', backgroundColor: '#BCE8D3' }}
					/>
				);
			case 'rejected':
				return (
					<i
						className="fi fi-rs-circle-cross d-flex p-2 rounded-circle text-danger"
						style={{ fontSize: '24px', backgroundColor: '#ECC2BF' }}
					/>
				);
			case 'waiting':
				return (
					<i
						className="fi fi-rs-time-quarter-to d-flex p-2 rounded-circle text-warning"
						style={{ fontSize: '24px', backgroundColor: '#FEF4E6' }}
					/>
				);
			default:
				return (
					<i className="fi fi-rs-add" style={{ fontSize: '24px' }} />
				);
		}
	};

	return (
		<div className="timeline-label pb-5">
			{/* begin::Item */}
			<div className="timeline-item">
				{/* begin::Label */}
				<div className="timeline-label"></div>
				{/* end::Label */}
				{/* begin::Badge */}
				<div className="timeline-badge">
					{/* <img
						src={toAbsoluteUrl(
							`/media/logos/${type?.toLowerCase()}.svg`
						)}
						className=""
						alt="Logo"
					/> */}
					{logos(type)}
				</div>
				{/* end::Badge */}
				{/* begin::Text */}
				<div className="fw-mormal timeline-content ps-7">
					<h5 className="fw-semibold">
						{`${type} ${category || ''}: `}
						<span className="fw-bold">{name}</span>
					</h5>
					<p className="fs-8 text-muted">
						{type} in
						<span className="fw-bold">
							{' '}
							{date !== '-' && date !== ''
								? dayjs(date).format('DD MMM YYYY')
								: '-'}
						</span>
						{time !== '-' && time !== '' ? (
							<>
								{' '}
								<span className="fw-bold">{time}</span>
							</>
						) : (
							''
						)}{' '}
						by{' '}
						<span className="fw-bold">
							{pegawai ? pegawai : penyetuju}
						</span>
						{/* <small className="my-2"> */}
						{/* set pp is available */}
						{/* {pegawaiPp && (
								<img
									alt="Logo"
									title={pegawai}
									src={toAbsoluteUrl(
										'/media/avatars/300-1.jpg'
									)}
									className="w-20px rounded rounded-circle mx-2"
								/>
							)} */}
						{/* set pp is not available */}
						{/* {!pegawaiPp && (
								<div
									className="symbol symbol-circle symbol-20px mx-2"
									title={pegawai}
									style={{ top: '3px' }}
								>
									<a href="#">
										<div className="symbol-label fs-3 bg-light-danger text-danger">
											{getFirsChar}
										</div>
									</a>
								</div>
							)} */}
						{/* </small> */}
					</p>
					<p>
						{message !== null && (
							<span className="fw-semibold">Notes :</span>
						)}
						{/* <span className="fw-semibold hidden">Notes :</span>{' '} */}
						<span>
							{message === null ? (
								<span className="fst-italic visually-hidden">
									No Message
								</span>
							) : (
								message
							)}
						</span>
					</p>
				</div>
				{/* end::Text */}
			</div>
			{/* end::Item */}
		</div>
	);
};

export default HistoryItem;
