import React, { useState } from 'react';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';
import Recaptcha from 'react-recaptcha';

type Props = {
	formik: any;
	loading: boolean;
};

const View = ({ formik, loading }: Props) => {
	const [show, setShow] = useState<boolean>(false);

	return (
		<form
			className="form w-100 p-16"
			onSubmit={formik.handleSubmit}
			noValidate
			id="kt_login_signin_form"
		>
			<div className="d-flex flex-column gap-20 text-center">
				<div className="d-flex justify-content-center align-items-center">
					<img
						alt="Logo"
						src={toAbsoluteUrl('media/logos/default.svg')}
						width={200}
						height={50}
					/>
				</div>

				<div>
					<h1 className="text-dark mb-3 fw-bolder">Sign In</h1>
					<p className="text-muted">Masuk ke Aplikasi E-Canteen</p>
				</div>

				{/* <div className="w-100 d-flex justify-content-between gap-3">
					<a
						href="#"
						className="btn btn-sm flex-center border border-2 w-50 w-md-100 mb-5"
					>
						<img
							alt="Logo"
							src={toAbsoluteUrl(
								'/media/svg/brand-logos/google-icon.svg'
							)}
							className="w-15px me-3"
						/>
						Sign in with Google
					</a>

					<a
						href="#"
						className="btn btn-sm flex-center border border-2 w-50 w-md-100 mb-5 "
					>
						<img
							alt="Logo"
							src={toAbsoluteUrl(
								'/media/svg/brand-logos/google-icon.svg'
							)}
							className="w-15px me-3"
						/>
						Sign up with Google
					</a>
				</div>
				<div className="d-flex align-items-center mb-5">
					<div className="border-bottom border-gray-300 mw-50 w-100"></div>
					<span className="fw-bold text-gray-400 fs-7 mx-2 w-50">
						Or with Email
					</span>
					<div className="border-bottom border-gray-300 mw-50 w-100"></div>
				</div> */}
			</div>

			{/* <div className='mb-lg-15 alert alert-danger'>
      <div className='alert-text font-weight-bold'>{formik.status}</div>
    </div> */}

			<div className="fv-row mb-10">
				<label className="form-label fs-6 fw-bolder text-dark">
					Username
				</label>
				<input
					placeholder="Username"
					{...formik.getFieldProps('user_email')}
					className={clsx(
						'form-control form-control-lg form-control-solid ',
						{
							'is-invalid':
								formik.touched.user_email && formik.errors.user_email,
						},
						{
							'is-valid':
								formik.touched.user_email && !formik.errors.user_email,
						}
					)}
					type="text"
					name="user_email"
					autoComplete="off"
				/>
				{formik.touched.user_email && formik.errors.user_email && (
					<div className="fv-plugins-message-container">
						<span role="alert">{formik.errors.user_email}</span>
					</div>
				)}
			</div>

			<div className="fv-row mb-10">
				<div className="d-flex justify-content-between mt-n5">
					<div className="d-flex flex-stack mb-2">
						<label className="form-label fw-bolder text-dark fs-6 mb-0">
							Password
						</label>
					</div>
				</div>
				<div className="position-relative">
					<input
						type={show ? 'text' : 'password'}
						placeholder="Password"
						autoComplete="off"
                    {...formik.getFieldProps('user_password')}
						className={clsx(
							'form-control form-control-lg form-control-solid',
                            {
                                'is-invalid':
                                    formik.touched.user_password &&
                                    formik.errors.user_password,
                            },
                            {
                                'is-valid':
                                    formik.touched.user_password &&
                                    !formik.errors.user_password,
                            }
                        )}
                    />
					<i
						className={
							!show
								? 'fi fi-rs-eye fs-4 opacity-50 position-absolute top-50 cursor-pointer'
								: 'fi fi-rr-eye-crossed opacity-50 fs-4 position-absolute top-50 cursor-pointer'
						}
						style={{
							marginTop: '.3rem',
							transform: 'translate(50%, -50%)',
							right: '12%',
						}}
						onClick={() => {
							if (show) {
								setShow(false);
							} else {
								setShow(true);
							}
						}}
					></i>
				</div>

				{/* Temporarily disabled reCAPTCHA - can be re-enabled when properly configured */}
				 <div className="w-100 my-4">
					<Recaptcha
						sitekey="6LfIvcQlAAAAAEr9bCCIVlrQgLQ0rY_eJTRMs2qx"
						render="explicit"
						theme="dark"
						onloadCallback={() => {
							console.log('done loading!');
						}}
						verifyCallback={(response) => {
							console.log(response);
						}}
					/>
				</div>

                {/* <Link
                    to="/auth/forgot-password"
                    className="fs-6 text-end"
                    style={{ margin: '5px', color: '#174CA1' }}
                >
                    Forgot Password ?
                </Link>
                {formik.touched.user_password && formik.errors.user_password && (
                    <div className="fv-plugins-message-container">
                        <div className="fv-help-block">
                            <span role="alert">{formik.errors.user_password}</span>
                        </div>
                    </div>
                )} */}
			</div>

			<div className="text-center">
				<button
					type="submit"
					id="kt_sign_in_submit"
					className="btn btn-lg btn-primary rounded-3 w-100"
					disabled={formik.isSubmitting}
					style={{ background: '#174CA1' }}
				>
					{!loading && (
						<span className="indicator-label">Sign In</span>
					)}
					{loading && (
						<span
							className="indicator-progress"
							style={{ display: 'block' }}
						>
							Please wait...
							<span className="spinner-border spinner-border-sm align-middle ms-2"></span>
						</span>
					)}
				</button>

				{/* <div className="text-gray-400">
					Not a Member Yet?{' '}
					<Link
						to="/auth/registration"
						className=" fw-bolder"
						style={{ color: '#174CA1' }}
					>
						Sign Up
					</Link>
				</div> */}
				{/* <div className="text-center text-muted w-100 text-center">
					© Sekawan Media {new Date().getFullYear()} - All Rights
					Reserved
				</div> */}
			</div>
		</form>
	);
};

export default View;
