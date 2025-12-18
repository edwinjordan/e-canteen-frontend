import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { toAbsoluteUrl } from '../../../_metronic/helpers';
import style from './AuthStyle.module.css';

const AuthLayout = () => {
	useEffect(() => {
		const root = document.getElementById('root');
		if (root) {
			root.style.height = '100%';
		}
		return () => {
			if (root) {
				root.style.height = 'auto';
			}
		};
	}, []);

	return (
		<div className="h-100">
			{/* begin::Body */}
			<div
				className={
					'd-flex w-100 h-100 flex-column justify-content-center align-items-center'
				}
				style={{
					backgroundImage: `url(${toAbsoluteUrl(
						'media/patterns/bg-login.svg'
					)})`,
					backgroundSize: 'cover',
				}}
			>
				{/* begin::Form */}
				<div className="d-flex w-75 w-sm-50 w-xl-25 rounded bg-white flex-center">
					{/* begin::Wrapper */}
					<Outlet />
					{/* end::Wrapper */}
				</div>
				{/* end::Form */}

				{/* begin::Footer */}
				<div className="d-flex flex-center flex-wrap mt-20">
					{/* begin::Links */}
					<div className="text-center text-white w-100 text-center">
						© Azki Media {new Date().getFullYear()} - All Rights
						Reserved
					</div>
					{/* end::Links */}
				</div>
				{/* end::Footer */}
			</div>
			{/* end::Body */}

			{/* begin::Aside */}

			{/* end::Aside */}
		</div>
	);
};

export { AuthLayout };

// <div
//				className={
//					'd-flex flex-lg-row-fluid  bgi-size-cover bgi-position-center order-1 order-lg-2 ' +
//					style.right
//				}
//				style={{
//					backgroundImage: `url(${toAbsoluteUrl(
//						'/media/patterns/bg-login.svg'
//					)})`,
//				}}
//			>
//				{/* begin::Content */}
//				<div className="d-flex flex-column justify-content-around py-15 px-5 px-md-15 w-100">
//					{/* begin::Logo */}
//					<div className="app-sidebar-logo" id="kt_app_sidebar_logo">
//						<img
//							alt="Logo"
//							src={toAbsoluteUrl(
//								'/media/logos/logo-audithink-white.svg'
//							)}
//							className="h-50px ps-12 app-sidebar-logo-default"
//						/>
//					</div>
//					{/* end::Logo */}
//
//					{/* begin::Image */}
//
//					{/* end::Image */}
//
//					{/* begin::Title */}
//					<h1 className="text-white fs-2qx fw-bolder mb-7 d-none">
//						Fast, Efficient and <br /> Productive
//					</h1>
//					{/* end::Title */}
//
//					{/* begin::Text */}
//					<button className="btn rounded-pill ms-5 w-200px bg-white d-flex d-none">
//						<div className="h-100 d-flex align-items-center">
//							<img
//								src={toAbsoluteUrl(
//									'/media/logos/chart-ups.svg'
//								)}
//								alt=""
//								className=""
//							/>
//						</div>
//						<div
//							className="w-75 text-start ms-3"
// </button>							style={{ fontSize: 10 }}
//						>
//							<span className="fw-bold fs-6">Best Services</span>
//							<br />
//							<span className="text-muted">
//								Offers Best Solution
//							</span>
//						</div>
//					</button>
//					{/* end::Text */}
//				</div>
//				{/* end::Content */}
//
