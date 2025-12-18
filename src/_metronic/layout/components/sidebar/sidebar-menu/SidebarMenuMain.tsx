/* eslint-disable react/jsx-no-target-blank */
import React, { useEffect, useState } from 'react';
import axios from 'axios';
// import { useIntl } from 'react-intl'
import { toAbsoluteUrl } from '../../../../helpers';
import { SidebarMenuItemWithSub } from './SidebarMenuItemWithSub';
import { SidebarMenuItem } from './SidebarMenuItem';

const SidebarMenuMain = () => {
	// Ambil variable .env (API)
	const url = import.meta.env.VITE_API_URL;

	// Ambil Token di localStorage
	const items = JSON.parse(localStorage.getItem(`kt-auth-react-v`) || '');
	const token = items.accessToken;

	// set global data
	const [dataMenu, setMenu] = useState([]);

	const getMenu = async () => {
		try {
			const userData = JSON.parse(localStorage.getItem(`kt-user-react-v`) || '{}');
			const roleId = userData?.data?.role_id || 1; // Default to role 1 if not found

			const response = await axios({
				method: 'GET',
				url: `${url}/permission/role/${roleId}`,
				headers: {
					'Content-Type': 'application/json',
					Authorization: `Bearer ${token}`,
				},
			});
			console.info('Menu Response:', response.data);
			if (response.data.error === false) {
				setMenu(response.data.data);
			}
		} catch (error) {
			console.warn('ERROR!!!: GET MENU DATA', error);
		}
	};

	useEffect(() => {
		getMenu();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	return (
		<>
			<div className="app-sidebar-logo py-20" id="kt_app_sidebar_logo">
				<img
					alt="Logo"
					src={toAbsoluteUrl('media/logos/default.svg')}
					className="h-30px mx-auto app-sidebar-logo-default"
				/>
				<img
					alt="Logo"
					src={toAbsoluteUrl('media/logos/logo-2.svg')}
					className="h-30px px-3 app-sidebar-logo-minimize"
				/>
			</div>
			{
				// set menu list - filter only submenu items
				// eslint-disable-next-line array-callback-return
				dataMenu?.map((vMenu: any) => {
					console.info('vMenu', vMenu);
					if (vMenu.permission_status == 'main_menu') {
						if (!vMenu.children || vMenu.children.length === 0) {
							return (
								<SidebarMenuItem
									to={`/${vMenu.permission_resource}`}
									logo={toAbsoluteUrl(
										`media/logos/${vMenu.permission_icon}`
									)}
									title={vMenu.permission_name}
									key={vMenu.permission_id}
								/>
							);
						} else {
							return (
								<SidebarMenuItemWithSub
									to={`/${vMenu.permission_resource}`}
									logo={toAbsoluteUrl(
										`media/logos/${vMenu.permission_icon}`
									)}
									title={vMenu.permission_name}
									key={vMenu.permission_id}
								>
									{vMenu.children
										.filter(
											(item: any) =>
												item.permission_name !==
												'Status Rekomendasi'
										)
										.map((vChild: any) => {
											return (
												<SidebarMenuItem
													to={`/${vChild.permission_resource}`}
													logo={toAbsoluteUrl(
														`media/logos/${vChild.permission_icon}`
													)}
													title={vChild.permission_name}
													hasBullet={true}
													isChild={true}
													key={vChild.permission_id}
												/>
											);
										})}
								</SidebarMenuItemWithSub>
							);
						}
					}

				})
			}
		</>
	);
};

export { SidebarMenuMain };
