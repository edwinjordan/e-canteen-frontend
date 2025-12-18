import axios from 'axios';
import React, { useEffect, useMemo, useState } from 'react';
import * as Yup from 'yup';
import View from './View';
import { useNavigate, useParams } from 'react-router-dom';
import auditeesApi from '../../../Helper/services/api/auditeesApi';
import { useQuery } from 'react-query';
import auditKhususApi from '../../../Helper/services/api/auditKhususApi';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import { getBaseUrl, headersDefault } from '../../../Helper/services/utils';
import pkatApi from '../../../Helper/services/api/pkatApi';
import auditPreparationApi from '../../../Helper/services/api/auditPreparationApi';
import { saveHelper } from '../../../Helper/Action/actionHandler';

const FormAuditKhusus = () => {
	const [idActivityType, setIdActivityType] = useState<string>('');
	const [period, setPeriod] = useState<number>(2023);
	const [duration, setDuration] = useState<any>('');
	const [timer, setTimer] = useState<any>(null);
	const [calcResult, setCalcResult] = useState<any>();
	const [dateCalc, setDateCalc] = useState<Array<string>>(['', '', '']);
	const [totalDayss, settotalDayss] = useState<number | string>('');

	const { id } = useParams();

	const navigateTo = useNavigate();

	const [initialValues, setInitialValues] = useState<InitValuesSpecialAudite>(
		{
			id: '',
			auditeId: '',
			start: '',
			duration: '',
			end: '',
			jenisKegiatanId: 'yeefrtie4q2kpseyeeacx91xw5auis58',
			judul: '',
			keterangan: '',
			lingkup: '',
			status: '',
			tahun: undefined,
			tipeId: '',
			auditor: [
				{
					pegawaiId: '',
					sort: 0,
				},
				{
					pegawaiId: '',
					sort: 1,
				},
				// {
				// 	pegawaiId: '',
				// 	sort: 2,
				// },
				// {
				// 	pegawaiId: '',
				// 	sort: 3,
				// },
			],
			budget: [
				{
					rincian: '',
					keterangan: '',
					biaya: 0,
				},
				// {
				// 	rincian: '',
				// 	keterangan: '',
				// 	biaya: 0,
				// },
				// {
				// 	rincian: '',
				// 	keterangan: '',
				// 	biaya: 0,
				// },
			],
		}
	);

	const lastDateOfYear = `12/31/${period}`;
	const firstDateOfYear = `1/1/${period}`;

	// fetch untuk combo auditees
	const { data: comboAuditees, isLoading: comboAuditeesLoading } = useQuery(
		['comboAuditees'],
		() => auditeesApi.getAuditeesComboBox(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
			onError: () => {
				alertAfterAction();
			},
		}
	);

	//fetch combo untuk auditor
	const { data: comboStaffs, isLoading: comboStaffsLoading } = useQuery(
		['comboStafs'],
		() => auditeesApi.getAuditor(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
			onError: () => {
				alertAfterAction(
					'Add PKAT',
					'Cannot get "Auditor" on server!',
					false
				);
			},
		}
	);

	// fetch combo untuk tipe kegiatan
	const { data: comboActivityType } = useQuery(
		['comboActivityType'],
		() => pkatApi.comboActivityType(),
		{
			refetchOnWindowFocus: false,
			onSuccess: () => { },
			onError: () => {
				alertAfterAction(
					'Add PKAT',
					'Cannot get "Activity Type" on server!',
					false
				);
			},
		}
	);

	// fetch combo untuk tipe audit berdasarkan id tipe kegiatan
	const { data: comboAuditeType, isLoading: comboAuditeTypeLoading } =
		useQuery(
			['comboAuditeType', idActivityType],
			() => pkatApi.comboAuditeType(idActivityType),
			{
				refetchOnWindowFocus: false,
				enabled: !!idActivityType,
				onSuccess: (response) => { },
			}
		);

	// fetch detail spesial audit
	const { isLoading: specialAuditeLoading } = useQuery(
		['specialAudite'],
		() => auditKhususApi.getSpecialAudite(id || ''),
		{
			refetchOnWindowFocus: false,
			enabled: !!id,
			onSuccess: (res) => {
				if (res?.success) {
					const auditor = res?.data?.auditor;
					const budget = res?.data?.budget;
					if (auditor?.length < 1) {
						for (let i = 0; i < 3; i++) {
							auditor.push({
								pegawaiId: '',
								sort: i,
							});
						}
					}

					if (budget?.length === 0) {
						for (let i = 0; i < 4; i++) {
							budget.push({
								rincian: '',
								keterangan: '',
								biaya: 0,
							});
						}
					}

					setInitialValues((prev: InitValuesSpecialAudite) => {
						return {
							...prev,
							...res?.data,
							auditor,
							budget,
						};
					});
				}
			},
		}
	);

	// validasi form
	const ValidationForm = Yup.object({
		tahun: Yup.number().min(1).required('Required'),
		auditeId: Yup.string().required('Required'),
		status: Yup.string().required('Required'),
		judul: Yup.string().required('Required'),
		start: Yup.string().required('Required'),
		end: Yup.string().required('Required'),
		duration: Yup.string().required('Required'),
		// jenisKegiatanId: Yup.string().required('Required'),
		tipeId: Yup.string().required('Required'),
		lingkup: Yup.string().required('Required'),
		// start: Yup.string().when('status', {
		// 	is: '0.1',
		// 	then: Yup.string().required('Required'),
		// }),
		// end: Yup.string().when('status', {
		// 	is: '0.1',
		// 	then: Yup.string().required('Required'),
		// }),
		// duration: Yup.string().when('status', {
		// 	is: '0.1',
		// 	then: Yup.string().required('Required'),
		// }),
		// jenisKegiatanId: Yup.string().when('status', {
		// 	is: '0.1',
		// 	then: Yup.string().required('Required'),
		// }),
		// tipeId: Yup.string().when('status', {
		// 	is: '0.1',
		// 	then: Yup.string().required('Required'),
		// }),
		// lingkup: Yup.string().when('status', {
		// 	is: '0.1',
		// 	then: Yup.string().required('Required'),
		// }),
		// auditor: Yup.array().when('status', {
		// 	is: '0.1',
		// 	then: Yup.array().of(
		// 		Yup.object({
		// 			pegawaiId: Yup.string().required('Required'),
		// 			sort: Yup.number().required('Required'),
		// 		})
		// 	),
		// }),
		auditor: Yup.array().of(
			Yup.object({
				pegawaiId: Yup.string().required('Required'),
				sort: Yup.number().required('Required'),
			})
		),
		budget: Yup.array().of(
			Yup.object({
				rincian: Yup.string().required('Required'),
				keterangan: Yup.string().required('Required'),
				biaya: Yup.number()
					.positive('Harus Angka Positive')
					.required('Required'),
			})
		),
		// budget: Yup.array().when('status', {
		// 	is: '0.1',
		// 	then: Yup.array().of(
		// 		Yup.object({
		// 			rincian: Yup.string().required('Required'),
		// 			keterangan: Yup.string().required('Required'),
		// 			biaya: Yup.number().positive().min(1).required('Required'),
		// 		})
		// 	),
		// }),
	});

	// fetch data tahun pkat
	const {
		data: tahunPkat,
		isLoading: tahunPkatLoading,
		refetch: tahunPkatRefetch,
	} = useQuery(['tahunPkat'], () => auditPreparationApi.getPKATYear(), {
		refetchOnWindowFocus: false,
		onSuccess: (response) => { },
	});

	//submit handler form untuk add maupun edit
	const submitHandler = (values: any) => {
		const message =
			values.status === '0'
				? 'Are you sure want to save to Draft this data ?'
				: 'Are you sure want to submit this data ?';
		delete values?.id;

		saveHelper({
			url: `${getBaseUrl()}/audit-khusus/${id || ''}`,
			dataForm: values,
			message,
			confirm: true,
			multipart: false,
			callback: (res) => {
				if (res?.success) {
					navigateTo(-1);
				}
			},
		});
	};

	// for handling input duration menjadi delay
	const handlerDuration = (data: string) => {
		clearTimeout(timer);
		setTimer(
			setTimeout(() => {
				setDuration(data);
			}, 1500)
		);
	};

	// untuk kalkukasi date
	const calculateDate = async () => {
		//instansiasiasi bentuk awal parameter
		let date = {};

		//jika param start dan durasi keisi
		if (dateCalc[0] && duration) {
			date = {
				startDate: dateCalc[0],
				totalDay: duration,
			};
			await axios({
				method: 'POST',
				url: `${getBaseUrl()}/libur/calculate`,
				headers: headersDefault,
				data: date,
			}).then((res) => {
				res?.data?.data ? setCalcResult(res?.data?.data) : null;
			});
		}
		if (
			(!dateCalc[0] && !dateCalc[1] && !duration) ||
			(!dateCalc[0] && !dateCalc[1]) ||
			(!dateCalc[0] && !duration)
		) {
			// jika 3 param kosong,
			// atau start & duration,
			// atau start&end masih belum keisi
			return null;
		}
	};

	//untuk kalkukasi duration
	const calcDuration = async () => {
		let date = {};
		if (
			(!dateCalc[0] && !dateCalc[1] && !duration) ||
			(!dateCalc[0] && !dateCalc[1]) ||
			(!dateCalc[0] && !duration)
		) {
			// jika 3 param kosong,
			// atau start & duration,
			// atau start&end masih belum keisi
			return null;
		}
		//Jika start dan end diisi
		else if (dateCalc[0] && dateCalc[1]) {
			date = {
				startDate: dateCalc[0],
				endDate: dateCalc[1],
			};
			await axios({
				method: 'POST',
				url: `${getBaseUrl()}/libur/calculate`,
				headers: headersDefault,
				data: date,
			}).then((res) => {
				res?.data?.data
					? settotalDayss(res?.data?.data?.totalDays)
					: null;
			});
		}
	};

	/*
	useEffect dibawah ini jangan digabung/dijadikan satu
	karena apabila pada dependecy array dimasukkan ketiganya
	akan mengakibatkan inifinte request 2x bahkan infinite-request ~Rizal~
	*/
	useEffect(() => {
		calculateDate();
	}, [dateCalc[0], duration]); // disjalanjan saat start dan totalDay berubah
	useEffect(() => {
		calcDuration();
	}, [dateCalc[0], dateCalc[1]]); // dijalankan setiap start dan end berubah

	// untuk menunda hot reload(confirmation)
	useEffect(() => {
		const unloadCallback = (event: any) => {
			event.preventDefault();
			event.returnValue = '';
			return '';
		};

		window.addEventListener('beforeunload', unloadCallback);
		return () => window.removeEventListener('beforeunload', unloadCallback);
	}, []);

	return (
		<View
			initialValues={initialValues}
			optionsAuditee={comboAuditees?.data}
			optionsAuditeeLoading={comboAuditeesLoading}
			submitHandler={submitHandler}
			validationScheme={ValidationForm}
			years={tahunPkat?.data}
			comboStaf={comboStaffs?.data}
			comboActivityType={comboActivityType?.data}
			comboAuditeType={comboAuditeType?.data}
			setIdActivityType={setIdActivityType}
			isLoading={
				specialAuditeLoading &&
				comboStaffsLoading &&
				comboAuditeesLoading &&
				specialAuditeLoading
			}
			setPeriod={setPeriod}
			minDate={firstDateOfYear}
			maxDate={lastDateOfYear}
			setDateCalc={setDateCalc}
			handlerDuration={handlerDuration}
			calcResult={calcResult}
			duration={String(totalDayss)}
		/>
	);
};

export default FormAuditKhusus;
