import { useState } from 'react';
import * as Yup from 'yup';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import { requestPassword } from '../core/_requests';
import View from './View';

const initialValues = {
	email: 'admin@demo.com',
};

const forgotPasswordSchema = Yup.object().shape({
	email: Yup.string()
		.email('Wrong email format')
		.min(3, 'Minimum 3 symbols')
		.max(50, 'Maximum 50 symbols')
		.required('Email is required'),
});

const ForgotPasswordPage = () => {
	const [loading, setLoading] = useState(false);
	const [hasErrors, setHasErrors] = useState<boolean | undefined>(undefined);
	const formik = useFormik({
		initialValues,
		validationSchema: forgotPasswordSchema,
		onSubmit: (values, { setStatus, setSubmitting }) => {
			setLoading(true);
			setHasErrors(undefined);
			setTimeout(() => {
				requestPassword(values.email)
					.then(({ data: { result } }) => {
						setHasErrors(false);
						setLoading(false);
					})
					.catch(() => {
						setHasErrors(true);
						setLoading(false);
						setSubmitting(false);
						setStatus('The login detail is incorrect');
					});
			}, 1000);
		},
	});

	return <View formik={formik} loading={loading} hasErrors={hasErrors} />;
};

export default ForgotPasswordPage;
