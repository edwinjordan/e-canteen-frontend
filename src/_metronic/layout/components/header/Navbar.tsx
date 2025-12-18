import clsx from 'clsx';
import { useAuth } from '../../../../app/modules/auth';
import { AlertModel, toAbsoluteUrl } from '../../../helpers';
import {
	HeaderNotificationsMenu,
	HeaderUserMenu,
	// ThemeModeSwitcher,
} from '../../../partials';
import { useNotification } from '../../../partials/layout/header-menus/Notification/useNotification';
import { useEffect, useState } from 'react';
import notificationApi from '../../../../app/modules/Helper/services/api/notificationApi';

const itemClass = 'ms-1 ms-lg-3';
const btnClass =
	'btn btn-icon btn-custom btn-icon-muted btn-active-light btn-active-color-primary w-35px h-35px w-md-40px h-md-40px';
const userAvatarClass = 'symbol-35px symbol-md-40px';

const Navbar = () => {
	const { currentUser } = useAuth();
	const [unreadCount, setUnreadCount] = useState<number>(0);

	const {
		refetchNotification,
		isFetchedNotification,
	} = useNotification();

	const fetchUnreadCount = async () => {
		if (currentUser?.data?.user_id) {
			try {
				const response = await notificationApi.getUnreadCount();
				setUnreadCount(response?.data?.unread_count || 0);
			} catch (error) {
				console.error('Error fetching unread count:', error);
			}
		}
	};

	useEffect(() => {
		fetchUnreadCount();
		// Refresh count every 30 seconds
		const interval = setInterval(fetchUnreadCount, 30000);
		return () => clearInterval(interval);
	}, [currentUser]);

	const openNotification = () => {
		// if (isFetchedNotification) return;
		refetchNotification();
		fetchUnreadCount(); // Refresh count when opening notifications
	};

	return (
		<div
			className="app-navbar flex-shrink-0 border border-0"
			style={{ border: 'none' }}
		>
			{/*
				<div className={clsx('app-navbar-item', itemClass)}>
					<div id='kt_activities_toggle' className={btnClass}>
					<KTSVG path='/media/icons/duotune/general/gen032.svg' className={btnIconClass} />
					</div>
				</div>
			*/}

			<div className={clsx('app-navbar-item ', itemClass)}>
				<div
					data-kt-menu-trigger="{default: 'click'}"
					data-kt-menu-attach="parent"
					data-kt-menu-placement="bottom-end"
					data-bs-toggle="collapse"
					className={
						{ btnClass } +
						' rounded-circle d-flex align-items-center justify-content-center cursor-pointer me-4 position-relative'
					}
					onClick={openNotification}
				>
					<div
						className="rounded-circle bg-primary d-flex align-items-center justify-content-center"
						style={{ width: 40, aspectRatio: '1/1' }}
					>
						<i
							className="fi fi-rs-bell text-white d-flex"
							style={{ fontSize: '16px' }}
						/>
					</div>
					{unreadCount > 0 && (
						<span
							className="badge badge-circle badge-danger position-absolute"
							style={{
								top: '-2px',
								right: '-2px',
								minWidth: '20px',
								height: '20px',
								fontSize: '10px',
								display: 'flex',
								alignItems: 'center',
								justifyContent: 'center',
								padding: '0 6px'
							}}
						>
							{unreadCount > 99 ? '99+' : unreadCount}
						</span>
					)}
				</div>
				<HeaderNotificationsMenu />
			</div>

			<div className={clsx('app-navbar-item', itemClass)}>
				{/* <ThemeModeSwitcher
					toggleBtnClass={clsx('btn-primary btn-custom')}
				/> */}
			</div>

			<div className={clsx('app-navbar-item', itemClass)}>
				<div
					className={clsx('cursor-pointer symbol', userAvatarClass)}
					data-kt-menu-trigger="{default: 'click'}"
					data-kt-menu-attach="parent"
					data-kt-menu-placement="bottom-end"
				>
					<span className="fs-5 fw-bolder text-white d-none d-lg-inline pe-6">
						{currentUser?.data.user_name}
					</span>
					<img
						alt="Logo"
						src={toAbsoluteUrl('media/avatars/blank.png')}
					/>
				</div>
				<HeaderUserMenu />
			</div>
		</div>
	);
};

export { Navbar };
