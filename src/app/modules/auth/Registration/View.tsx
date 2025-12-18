import React from 'react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';

type Props = {
	formik: any;
	loading: boolean;
};

const View = ({ formik, loading }: Props) => (
	<form
		className="form w-100 fv-plugins-bootstrap5 fv-plugins-framework"
		noValidate
		id="kt_login_signup_form"
		onSubmit={formik.handleSubmit}
	>
		<div className="text-center mb-11">
			<div className="d-lg-none bg-primary rounded-pill py-5 symbol symbol-50px mb-10 w-100 d-flex justify-content-center align-items-center gap-4">
				<img
					alt="Logo"
					src={toAbsoluteUrl('media/logos/logo-iams.svg')}
					className="h-20px app-sidebar-logo-minimize pr-4"
				/>
				<div className="border-start border-2 px-4 text-start">
					<p className="m-0 fw-bolder text-white">
						{' '}
						Internal Audit Management
					</p>
					<p className="m-0 fw-bolder text-white "> System</p>
				</div>
			</div>
			<h1 className="text-dark fw-bolder mb-3">Sign Up</h1>
			<div className="separator separator-content my-10">
				<span className="w-250px text-gray-500 fw-semibold fs-7">
					Create New Account
				</span>
			</div>
		</div>

		{formik.status && (
			<div className="mb-lg-15 alert alert-danger">
				<div className="alert-text font-weight-bold">
					{formik.status}
				</div>
			</div>
		)}

		<div className="fv-row mb-8">
			<label className="form-label fw-bolder text-dark fs-6">Email</label>
			<input
				placeholder="Email"
				type="email"
				autoComplete="off"
				{...formik.getFieldProps('email')}
				className={clsx(
					'form-control bg-transparent',
					{
						'is-invalid':
							formik.touched.email && formik.errors.email,
					},
					{
						'is-valid':
							formik.touched.email && !formik.errors.email,
					}
				)}
			/>
			{formik.touched.email && formik.errors.email && (
				<div className="fv-plugins-message-container">
					<div className="fv-help-block">
						<span role="alert">{formik.errors.email}</span>
					</div>
				</div>
			)}
		</div>

		<div className="fv-row mb-8" data-kt-password-meter="true">
			<div className="mb-1">
				<label className="form-label fw-bolder text-dark fs-6">
					Password
				</label>
				<div className="position-relative mb-3">
					<input
						type="password"
						placeholder="Password"
						autoComplete="off"
						{...formik.getFieldProps('password')}
						className={clsx(
							'form-control bg-transparent',
							{
								'is-invalid':
									formik.touched.password &&
									formik.errors.password,
							},
							{
								'is-valid':
									formik.touched.password &&
									!formik.errors.password,
							}
						)}
					/>
					{formik.touched.password && formik.errors.password && (
						<div className="fv-plugins-message-container">
							<div className="fv-help-block">
								<span role="alert">
									{formik.errors.password}
								</span>
							</div>
						</div>
					)}
				</div>
				{/* <div
            className='d-flex align-items-center mb-3'
            data-kt-password-meter-control='highlight'
          >
            <div className='flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2'></div>
            <div className='flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2'></div>
            <div className='flex-grow-1 bg-secondary bg-active-success rounded h-5px me-2'></div>
            <div className='flex-grow-1 bg-secondary bg-active-success rounded h-5px'></div>
          </div> */}
			</div>
			{/* <div className='text-muted'>
          Use 8 or more characters with a mix of letters, numbers & symbols.
        </div> */}
		</div>

		<div className="fv-row mb-5">
			<label className="form-label fw-bolder text-dark fs-6">
				Confirm Password
			</label>
			<input
				type="password"
				placeholder="Password confirmation"
				autoComplete="off"
				{...formik.getFieldProps('changepassword')}
				className={clsx(
					'form-control bg-transparent',
					{
						'is-invalid':
							formik.touched.changepassword &&
							formik.errors.changepassword,
					},
					{
						'is-valid':
							formik.touched.changepassword &&
							!formik.errors.changepassword,
					}
				)}
			/>
			{formik.touched.changepassword && formik.errors.changepassword && (
				<div className="fv-plugins-message-container">
					<div className="fv-help-block">
						<span role="alert">{formik.errors.changepassword}</span>
					</div>
				</div>
			)}
		</div>

		<div className="fv-row mb-8">
			<label
				className="form-check form-check-inline"
				htmlFor="kt_login_toc_agree"
			>
				<input
					className="form-check-input"
					type="checkbox"
					id="kt_login_toc_agree"
					{...formik.getFieldProps('acceptTerms')}
				/>
				<span>
					I Accept the{' '}
					<a
						href="https://keenthemes.com/metronic/?page=faq"
						target="_blank"
						className="ms-1 link-primary"
						rel="noreferrer"
					>
						Terms
					</a>
					.
				</span>
			</label>
			{formik.touched.acceptTerms && formik.errors.acceptTerms && (
				<div className="fv-plugins-message-container">
					<div className="fv-help-block">
						<span role="alert">{formik.errors.acceptTerms}</span>
					</div>
				</div>
			)}
		</div>

		<div className="text-center">
			<button
				type="submit"
				id="kt_sign_up_submit"
				className="btn btn-lg btn-primary w-100 mb-5"
				disabled={
					formik.isSubmitting ||
					!formik.isValid ||
					!formik.values.acceptTerms
				}
			>
				{!loading && <span className="indicator-label">Submit</span>}
				{loading && (
					<span
						className="indicator-progress"
						style={{ display: 'block' }}
					>
						Please wait...{' '}
						<span className="spinner-border spinner-border-sm align-middle ms-2"></span>
					</span>
				)}
			</button>
			<span>
				Already have account?
				<Link to="/auth/login" className="ps-2 text-primary fw-bolder">
					Sign In
				</Link>
			</span>
		</div>
		<div className="text-center text-muted w-100 text-center absolute bottom-0">
			© Azki Media 2022 - All Rights Reserved{' '}
		</div>
	</form>
);
export default View;
