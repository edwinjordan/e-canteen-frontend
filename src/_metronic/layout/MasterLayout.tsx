import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { HeaderWrapper } from './components/header';
// import { RightToolbar } from '../partials/layout/RightToolbar'
import { ScrollTop } from './components/scroll-top';
import { Content } from './components/content';
import { FooterWrapper } from './components/footer';
import { Sidebar } from './components/sidebar';
import {
	// DrawerMessenger,
	// ActivityDrawer,
	// InviteUsers,
	// UpgradePlan,
	ThemeModeProvider,
} from '../partials';
import { PageDataProvider } from './core';
import { reInitMenu, toAbsoluteUrl } from '../helpers';
import { ToolbarWrapper } from './components/toolbar';

const MasterLayout = () => {
	const location = useLocation();
	useEffect(() => {
		reInitMenu();
	}, [location.key]);

	return (
		<PageDataProvider>
			<ThemeModeProvider>
				<div
					className="d-flex flex-column flex-root app-root"
					id="kt_app_root"
				>
					<div
						className="app-page flex-column flex-column-fluid"
						id="kt_app_page"
					>
						<div
							className="app-wrapper flex-column flex-row-fluid"
							id="kt_app_wrapper"
						>
							<Sidebar />
							<div
								className="h-325px"
								style={{
									zIndex: -30,
									backgroundImage: `url(${toAbsoluteUrl(
										'media/logos/bg-header.svg'
									)})`,
									backgroundPosition: 'center',
									backgroundSize: 'cover',
									backgroundRepeat: 'no-repeat',
								}}
							></div>
							<div
								className="app-main flex-column "
								id="kt_app_main"
								style={{ marginTop: -300 }}
							>
								<div className="w-100 pt-5 pb-0 d-flex justify-content-between px-5">
									<ToolbarWrapper />
									<HeaderWrapper />
								</div>
								<div
									className="d-flex flex-column px-5"
									style={{ minHeight: '90vh' }}
								>
									<Content>
										<Outlet />
									</Content>
								</div>
								<FooterWrapper />
							</div>
						</div>
					</div>
				</div>

				{/* begin:: Drawers */}
				{/* <ActivityDrawer /> */}
				{/* <RightToolbar />
        <DrawerMessenger /> */}
				{/* end:: Drawers */}

				{/* begin:: Modals */}
				{/* <InviteUsers /> */}
				{/* <UpgradePlan /> */}
				{/* end:: Modals */}
				<ScrollTop />
			</ThemeModeProvider>
		</PageDataProvider>
	);
};

export { MasterLayout };
