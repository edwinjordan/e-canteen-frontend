import { useState } from 'react';
import * as Yup from 'yup';
import clsx from 'clsx';
import { Link } from 'react-router-dom';
import { useFormik } from 'formik';
import { getUserByToken, login } from '../core/_requests';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';
import { useAuth } from '../core/Auth';
import View from './View';
import Swal from 'sweetalert2';
import {
	alertAfterAction,
	loginFail,
} from '../../Helper/Alert/alertAfterAction';

const loginSchema = Yup.object().shape({
    user_email: Yup.string()
        .min(3, 'Minimum 3 symbols')
        .max(50, 'Maximum 50 symbols')
        .required('Username is required'),
    user_password: Yup.string()
        .min(3, 'Minimum 3 symbols')
        .max(50, 'Maximum 50 symbols')
        .required('Password is required'),
});

const initialValues = {
    user_email: '',
    user_password: '',
    isVerified: false,
};

/*
  Formik+YUP+Typescript:
  https://jaredpalmer.com/formik/docs/tutorial#getfieldprops
  https://medium.com/@maurice.de.beijer/yup-validation-and-typescript-and-formik-6c342578a20e
*/

const LoginPage = () => {
	const [loading, setLoading] = useState(false);
	const { saveAuth, setCurrentUser } = useAuth();

	const formik = useFormik({
		initialValues,
		validationSchema: loginSchema,
        onSubmit: async (values, { setStatus, setSubmitting }) => {
            console.log('Login attempt with:', values.user_email, 'password length:', values.user_password?.length || 0);
            setLoading(true);
            try {
                const { data: auth } = await login(
                    values.user_email,
                    values.user_password
                );
				if (auth.error === true) {
					saveAuth(undefined);
					setSubmitting(false);
					setLoading(false);
					loginFail(auth.message);
				} else {
					saveAuth(auth);
					const { data: user } = await getUserByToken(
						auth.data
					);
					setCurrentUser(user);
				}
			} catch (error) {
				saveAuth(undefined);
				setStatus('The login details are incorrect');
				setSubmitting(false);
				setLoading(false);
				loginFail();
			}
		},
	});

	return <View formik={formik} loading={loading} />;
};

export default LoginPage;
