import { FC, useEffect, useState } from 'react';
import LoaderNotification from '../../../../../app/modules/Helper/LoaderComponents/LoaderNotification';
import { useNotification } from './useNotification';

const calculateUnreadNotifications = (data: any) => {
	if (data && data.pages) {
		return data.pages.reduce((acc: number, page: any) => {
			return (
				acc + (page.data?.filter((item: any) => !item.read)?.length || 0)
			);
		}, 0);
	}
	return 0;
};

const useInfiniteScroll = (
	containerId: string,
	fetchNextPageData: () => any,
	hasNextPage: boolean | undefined
) => {
	useEffect(() => {
		let fetching = false;

		const onScroll = async (event: Event) => {
			const target = event.target as HTMLElement;
			const { scrollTop, scrollHeight, clientHeight } = target;
			if (!fetching && scrollHeight - scrollTop <= clientHeight * 1.5) {
				fetching = true;
				if (hasNextPage) {
					await fetchNextPageData();
					fetching = false;
				}
			}
		};

		const container = document.getElementById(containerId);
		if (container) {
			container.addEventListener('scroll', onScroll);
		}

		return () => {
			if (container) {
				container.removeEventListener('scroll', onScroll);
			}
		};
	}, [containerId, fetchNextPageData, hasNextPage]);
};

const HeaderNotificationsMenu: FC = () => {
	/*
		lazy load scroll using plugin inifinite query by useQuery
		reference: https://www.youtube.com/watch?v=Hcuk3KbLAKo&t=982s
		github ref: https://github.com/redhwannacef/youtube-tutorials/blob/main/infinite-scroll-tutorial/src/App.jsx
	*/
	const [totalUnreadNotification, setTotalUnreadNotification] = useState<
		number | null
	>(null);

	const {
		notificationApiData,
		fetchNextPageNotification,
		hasNextPageNotification,
		isLoadingNotification,
	} = useNotification();

	useEffect(() => {
		if (notificationApiData) {
			setTotalUnreadNotification(
				calculateUnreadNotifications(notificationApiData)
			);
		}
	}, [notificationApiData]);

	useInfiniteScroll(
		'allNotif',
		fetchNextPageNotification,
		hasNextPageNotification
	);

	const scrollToTop = () => {
		// eslint-disable-next-line @typescript-eslint/no-non-null-assertion
		const notifContainer = document.getElementById('allNotif')!;
		notifContainer.scrollTo({
			top: 0,
			behavior: 'smooth',
		});
	};

	return (
		<div
			className="menu menu-sub menu-sub-dropdown menu-column w-350px w-lg-375px"
			data-kt-menu="true"
		>
			<>
				<div className="d-flex flex-column rounded-top">
					<h3 className="text-black fs-3 fw-bold px-9 mt-10 mb-6">
						Notifications{' '}
					</h3>
				</div>

				<div className="tab-content">
					<div
						className="tab-pane fade show active"
						id="kt_topbar_notifications_1"
						role="tabpanel"
						data-kt-menu="true"
					>
						<div
							className="scroll-y mh-325px menu-item"
							id="allNotif"
						>
							{isLoadingNotification ? (
								<LoaderNotification />
							) : (
								<>
									{notificationApiData?.pages?.map(
										(item: any) => {
											return item?.data?.map(
												(alert: any, index: number) => {
													return (
														<div key={alert.id || index} className="d-flex flex-stack py-4 border-bottom border-gray-300 border-bottom-dashed">
															<div className="d-flex align-items-center">
																<div className="symbol symbol-35px me-4">
																	<span className="symbol-label bg-light-primary">
																		<i className="bi bi-bell-fill fs-2 text-primary"></i>
																	</span>
																</div>
																<div className="mb-0 me-2">
																	<a href="#" className="fs-6 text-gray-800 text-hover-primary fw-bolder">
																		{alert.title}
																	</a>
																	<div className="text-gray-400 fs-7">
																		{alert.body}
																	</div>
																</div>
															</div>
														</div>
													);
												}
											);
										}
									)}
									{hasNextPageNotification ? (
										<div className="text-center text-muted min-h-75px">
											<div className="">
												<i className="bi bi-arrow-down pe-3"></i>
												<span>Scroll Down</span>
											</div>
											<div
												className="h-30px bg-secondary"
												style={{
													borderTopLeftRadius: '100%',
													borderTopRightRadius:
														'100%',
												}}
											></div>
										</div>
									) : (
										<button
											type="button"
											className="text-center text-success w-100 bg-light-success bg-hover-light-info min-h-75px border-0"
											onClick={() => scrollToTop()}
										>
											<p>
												You are already on last
												notifications{' '}
											</p>
											<i className="bi bi-arrow-up-circle-fill fs-3 text-success fw-bold"></i>
										</button>
									)}
								</>
							)}
						</div>

						<div className="py-3 text-center border-top">
							<button
								className="btn btn-color-gray-600 btn-active-color-primary"
								disabled={!hasNextPageNotification}
								onClick={() =>
									fetchNextPageNotification()
								}
							>
								{/* View More */}
							</button>
						</div>
					</div>
				</div>
			</>
		</div>
	);
};

export { HeaderNotificationsMenu };
