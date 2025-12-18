import React from 'react';
import {
	AlertModel,
	// KTSVG,
	toAbsoluteUrl,
} from '../../../../_metronic/helpers';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';

import dayjs from 'dayjs';

type Props = {
	alert: AlertModel;
	index: number;
};

const ItemNotifikasi = ({ alert, index }: Props) => {
	const navigate = useNavigate();

	const getFirsChar = alert.by
		? alert.by.name.charAt(0).toLocaleUpperCase()
		: '';

	const elipsisText = (text: string, length: number) => {
		if (text.length > length) {
			return { text: `${text.slice(0, length)}...`, isElipsis: true };
		} else {
			return {
				text,
				isElipsis: false,
			};
		}
	};

	const addParrentUrl = (url: string): string => {
		switch (url) {
			case 'dashboard':
				return '/dashboard';
			case 'auditees':
			case 'employees':
			case 'risk-criteria':
			case 'level-resiko':
			case 'type-audite':
			case 'activity-type':
			case 'finding-categories':
			case 'findings-type':
			case 'findings-rate':
			case 'status-rekomendasi':
				return `/master/${url}`;
			case 'risk-assessments':
			case 'assessments':
			case 'plans':
			case 'plan-reviews':
			case 'planning-report':
				return `/planning/${url}`;
			case 'audit-management':
			case 'audit-khusus':
			case 'audit-preparation':
				return `/audit-management/${url}/view`;
			case 'review-preparation':
				return `/audit-management/${url}`;
			case 'kka':
			case 'notisi':
			case 'ratlr':
			case 'lha':
				return `/implementation/${url}`;
			case 'audit-information':
			case 'audit-external':
			case 'monitoring-rekomendasi':
				return `/monitoring/${url}`;
			case 'approval/preparation':
			case 'access-permission':
				return `settings/${url}`;
			default:
				return url;
		}
	};

	const url = getBaseUrl();

	const isCatatanShow = (menu: string, type: any): boolean => {
		switch (menu) {
			case 'plans':
			case 'planning':
			case 'plan-reviews':
			case 'planning-report':
				if (type == 3) return true;
				break;
			case 'audit-khusus':
				if (type == 3) return true;
				break;
			case 'audit-preparation':
				if (type == 3) return true;
				break;
			case 'kka':
				if (type == 3) return true;
				break;
			case 'notisi':
				if (type == 3) return true;
				break;
			case 'ratlr':
				if (type == 3) return true;
				break;
			case 'lha':
				if (type == 3) return true;
				break;
			case 'audit-eksternal':
				if (type == 3) return true;
				break;
			case 'tindak-lanjut':
				if (type == 3) return true;
				break;
		}
		return false;
	};
	const notifRead = async (id: string) => {
		const response = await axios({
			method: 'POST',
			url: `${url}/notif/read/${id}`,
			headers: headersDefault,
		});

		if (response.data.success) {
			navigate(`${addParrentUrl(alert.menu)}/${alert.contentId}`);
		}
	};

	return (
		<>
			<div
				// data-bs-toggle="collapse"
				className={`d-flex flex-stack min-h-75px menu-link ${
					alert.read
						? 'bg-white bg-hover-secondary'
						: 'bg-light-primary bg-hover-light'
				}`}
			>
				<div
					// jangan sampai Link mempunyai child Link juga
					// jika ingin menavigate parrent gunakan function onClick dan gunakan hook useHistory / useNavigate
					// to={`${alert.menu}/${alert.id}`}
					className="w-100 d-flex gap-5 p-5"
					onClick={() => notifRead(alert.id)}
				>
					{/* {alert.icon ? (
						<img
							src={toAbsoluteUrl(
								`/media/logos/${alert?.icon?.toLowerCase()}.svg`
							)}
							className="w-35px h-35px"
							alt="Logo"
							style={{ aspectRatio: '1/1', borderRadius: '100%' }}
						/>
					) : ( */}
					<i
						className="bi bi-exclamation-circle-fill"
						style={{ fontSize: '35px' }}
					/>
					{/* )} */}

					<div className="mb-0 me-2">
						<Link
							to={`${addParrentUrl(alert.menu)}/${
								alert.contentId
							}`}
							className="fs-7 fw-bold text-black text-hover-primary"
							data-bs-toggle="tooltip"
							data-bs-placement="right"
							title={
								elipsisText(alert.title, 40).isElipsis
									? alert.title
									: ''
							}
						>
							{elipsisText(alert.title, 40).text}
						</Link>
						<div className="fs-8 text-muted my-1">
							<span>
								{dayjs(alert.time).format('DD MMM YYYY HH:mm')}
							</span>
							,
							<span className="ms-1">
								by{' '}
								<span className="fw-semibold me-3">
									{alert.by.name}
								</span>
							</span>
							{/* {alert.by.pic && (
								<img
									alt="Logo"
									title={alert.by.name}
									src={toAbsoluteUrl(
										'/media/avatars/300-1.jpg'
									)}
									className="w-20px h-20px rounded rounded-circle mx-2"
								/>
							)} */}
							{/* set pp is not available */}
							{/* {!alert.by.pic && (
								<div
									className="symbol symbol-circle symbol-20px mx-2"
									title={alert.by.name}
								>
									<a href="#">
										<div className="symbol-label fs-3 bg-light-danger text-danger">
											{getFirsChar}
										</div>
									</a>
								</div>
							)} */}
						</div>
						<div
							className={
								alert.file?.length !== 0
									? 'd-flex my-3 gap-4'
									: 'd-none'
							}
						>
							{alert?.file?.map((item: any, key: React.Key) => (
								<Link
									to={item.url}
									key={key}
									className="text-dark text-hover-primary"
								>
									<i className="fi fi-bs-file-pdf text-danger me-2" />
									<span>{item.name}</span>
								</Link>
							))}
						</div>
						{isCatatanShow(alert.menu, alert.type) && (
							<div className="text-gray-400 fs-8">
								<span className="fw-semibold me-3">
									Catatan:
								</span>
								<span>&quot;</span>
								<span>{alert.description}</span>
								<span>&quot;</span>
							</div>
						)}
					</div>
				</div>
			</div>
		</>
	);
};

export default ItemNotifikasi;
