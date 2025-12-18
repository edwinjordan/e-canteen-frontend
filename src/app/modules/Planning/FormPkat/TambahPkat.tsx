import React, { useCallback, useEffect, useState } from 'react';
import NewFieldAccordionForm from './NewFieldAccordionForm';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import axios from 'axios';
import { ValidationForm, initValue } from './ValidationForm';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { getBaseUrl, headersDefault, years } from '../../Helper/services/utils';
import LoaderFormPkat1 from '../../Helper/LoaderComponents/LoaderFormPkat1';
import LoaderFormPkat2 from '../../Helper/LoaderComponents/LoaderFormPkat2';
import { saveHelper } from '../../Helper/Action/actionHandler';
import { useNavigate } from 'react-router-dom';
import { IPKATRequestForm } from '../PlanningAssessment/_model';
import {
	getIdUnitLocalStorage,
	getInitialValueNewPKAT,
	getNewPKATLocalStorage,
	removeNewPKATLocalStorage,
} from '../PlanningAssessment/_helper';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';
import DatePicker from 'react-datepicker';

const TambahPkat = () => {
	const [initVal, setInitiVal] = useState<any>([]);
	const [sended, setSended] = useState<boolean>(false);
	const [period, setPeriod] = useState<string>('2023');
	const [dataPegawai, setDataPegawai] = useState<any>([]);
	const [dataKegiatan, setDataKegiatan] = useState<any>([]);
	const [tipeAudit, setTipeAudit] = useState<any>([]);

	const navigateTo = useNavigate();

	//fetch combobox option pegawai
	const getPegawai = async () => {
		const filter = `filter=[{"t":"exact","f":"isauditor","v":"1"}]`;
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/auditor/`,
			headers: headersDefault,
		})
			.then((res) => {
				// const response = res?.data?.data?.map((item: any) => {
				// 	return {
				// 		value: item.id,
				// 		label: item.name,
				// 	};
				// });
				setDataPegawai(res?.data?.data);
			})
			.catch(() =>
				alertAfterAction(
					'Add PKAT',
					'Cannot get "Auditor" on server!',
					false
				)
			);
	};

	//fetch combobox option jenis kegiatan
	const getKegiatan = async () => {
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/jenis-kegiatan/`,
			headers: headersDefault,
			params: {
				filter: [
					{ t: 'exact', f: 'tipe', v: '0' },
					{ t: 'exact', f: 'isaktif', v: '1' },
				],
			},
		})
			.then((res) => {
				setDataKegiatan(res.data.data);
			})
			.catch(() =>
				alertAfterAction(
					'Edit PKAT',
					'Cannot get "Activity Type" on server!',
					false
				)
			);
	};

	//fetch combobox option tipe audit
	const getTipeAudit = async (
		idKegiatan = '',
		onSuccess = (auditTypes: any) => { }
	) => {
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/tipe-audit/combobox`,
			headers: headersDefault,
			// params: {
			// 	filter: [
			// 		{
			// 			t: 'exact',
			// 			f: 'detailJenisKegiatanId',
			// 			v: idKegiatan,
			// 		},
			// 		{ t: 'exact', f: 'isaktif', v: '1' },
			// 	],
			// },
		})
			.then((res) => {
				setTipeAudit(res.data.data);
				onSuccess(res.data.data);
			})
			.catch(() =>
				alertAfterAction(
					'Edit PKAT',
					'Cannot get "Audite Type" on server!',
					false
				)
			);
	};

	//run all fetch combobox option in firt rendered
	useEffect(() => {
		getPegawai();
		getKegiatan();
		getTipeAudit();
		// eslint-disable-next-line react-hooks/exhaustive-deps
		const auditPlanLocalStorage = getIdUnitLocalStorage();
		if (auditPlanLocalStorage === '[]' || !auditPlanLocalStorage) {
			navigateTo('/planning/assessments');
		}
	}, []);

	const handlePageAfterRendered = useCallback(() => {
		const auditPlanLocalStorage = getIdUnitLocalStorage();
		const newPkat = getNewPKATLocalStorage();

		if (auditPlanLocalStorage !== null && auditPlanLocalStorage !== '[]') {
			const idUnit: PlanningAssessementType[] = JSON.parse(
				auditPlanLocalStorage
			);
			const initialValues: IPKATRequestForm =
				getInitialValueNewPKAT(idUnit);

			if (newPkat !== null && newPkat !== '[]') {
				const newPkatParsed: IPKATRequestForm = JSON.parse(newPkat);

				if (JSON.stringify(initialValues) === newPkat) {
					setInitiVal(initialValues);
				} else {
					// find new data idUnit
					const newDataIdUnit = idUnit.filter((item) => {
						return !newPkatParsed.audit.some(
							(newItem) => newItem.auditeId === item.auditeId
						);
					});

					if (newDataIdUnit?.length > 0) {
						newPkatParsed.audit = [
							...newPkatParsed.audit,
							...newDataIdUnit.map((item) => {
								return {
									auditeId: item.auditeId,
									auditeName: item.auditeName,
									auditPlan: [
										{
											jenisKegiatanId:
												'yeefrtie4q2kpseyeeacx91xw5auis58',
											tipeId: '',
											start: '',
											duration: 0,
											end: '',
											judul: '',
											lingkup: '',
											keterangan: '',
											auditeId: item.auditeId,
											auditor: [
												{
													pegawaiId: '',
													sort: 0,
												},
												{
													pegawaiId: '',
													sort: 1,
												},
											],
											budget: [
												{
													rincian: '',
													keterangan: '',
													biaya: '',
												},
											],
											totalBudget: 0,
											auditTypes: [],
										},
									],
								};
							}),
						];
					}

					// find removed data idUnit
					const removedDataIdUnit = newPkatParsed.audit.filter(
						(item) => {
							return !idUnit.some(
								(newItem) => newItem.auditeId === item.auditeId
							);
						}
					);

					if (removedDataIdUnit?.length > 0) {
						newPkatParsed.audit = newPkatParsed.audit.filter(
							(item) => {
								return !removedDataIdUnit.some(
									(newItem) =>
										newItem.auditeId === item.auditeId
								);
							}
						);
					}
					setInitiVal(newPkatParsed);
				}
			} else {
				setInitiVal(initialValues);
			}
		} else {
			removeNewPKATLocalStorage();
		}
	}, []);

	useEffect(() => {
		handlePageAfterRendered();
	}, []);

	// Menunda hot reload dengan confirmation
	useEffect(() => {
		const unloadCallback = (event: any) => {
			event.preventDefault();
			event.returnValue = '';
			return '';
		};

		window.addEventListener('beforeunload', unloadCallback);
		return () => {
			window.removeEventListener('beforeunload', unloadCallback);
		};
	}, []);

	// inisiasi start dan end date picker
	const lastDateOfYear = `12/31/${period}`;
	const firstDateOfYear = `1/1/${period}`;

	//calculate endDate
	const calcEnd = async (data: any) => {
		const date = {
			startDate: data.start,
			totalDay: data.duration,
		};

		return axios({
			method: 'POST',
			url: `${getBaseUrl()}/libur/calculate`,
			data: date,
		}).then((res) => {
			return res?.data?.data?.endDate;
		});
	};

	//calculate totalDays
	const calcTotalDays = async (data: any) => {
		const date = {
			startDate: data.start,
			endDate: data.end,
		};

		return axios({
			method: 'POST',
			url: `${getBaseUrl()}/libur/calculate`,
			data: date,
		}).then((res) => {
			return res?.data?.data?.totalDays;
		});
	};

	const handleCreateAuditPlan = (values: AuditPlan) => {
		const updatedAudit = values.audit.map(
			(audit: { auditPlan: InitValuesSpecialAudite[] }) => {
				const updatedAuditPlan = audit.auditPlan.map(
					(plan: { jenisKegiatanId: string }) => {
						plan.jenisKegiatanId =
							'yeefrtie4q2kpseyeeacx91xw5auis58';
						return plan;
					}
				);

				return {
					...audit,
					auditPlan: updatedAuditPlan,
				};
			}
		);

		const updatedValues = {
			...values,
			audit: updatedAudit,
		};

		const formData = new FormData();
		formData.append('tahun', values.tahun);
		formData.append('nama', values.nama);
		formData.append('status', values.status);
		formData.append('audit', JSON.stringify(updatedValues.audit));

		saveHelper({
			url: `${getBaseUrl()}/pkat`,
			confirm: true,
			dataForm: formData,
			multipart: true,
			callback: (res) => {
				if (res?.success) {
					setSended(true);
					localStorage.removeItem('idUnit');
					localStorage.removeItem('newPKAT');
					navigateTo('/planning/plans');
				} else {
					setSended(false);
				}
			},
		});
	};

	if (!tipeAudit && !dataKegiatan && !dataPegawai)
		return (
			<div className="row">
				<div className="col-12 col-lg-3">
					<LoaderFormPkat1 />
				</div>
				<div className="col-12 col-lg-9">
					<LoaderFormPkat2 />
				</div>
			</div>
		);

	return (
		<>
			{!Array.isArray(initVal) ? (
				<Formik
					initialValues={initVal ? initVal : {}}
					validationSchema={ValidationForm}
					validateOnMount
					onSubmit={(values) => {
						handleCreateAuditPlan(values);
					}}
				>
					{({ values, setFieldValue, isValid, errors }) => {
						// setTimeout(() => {
						// 	setPeriod(values.tahun);
						// }, 0);
						useEffect(() => {
							setPeriod(values.tahun);
							localStorage.setItem(
								'newPKAT',
								JSON.stringify(values)
							);
						}, [values]);

						// const ondraft = () => {
						// 	setFieldValue('status', '0.0');
						// 	if (!isValid) {
						// 		alertAfterAction(
						// 			'Draft PKAT',
						// 			'Failed to save data <br> Please Fill All Form'
						// 		);
						// 	}
						// };

						const onSubmit = () => {
							setFieldValue('status', '0.1');
							if (!isValid) {
								alertAfterAction(
									'Add Planning',
									'Please fill all required field!',
									false
								);
							}
						};

						return (
							<Form>
								<div className="row">
									<div className="col-lg-3 position-relative">
										<div
											className="card sticky-lg-top mb-10"
											style={{
												top: '20px',
												zIndex: 10,
											}}
										>
											<div className="card-header d-flex align-items-center fs-4 fw-semibold">
												Audit Plan Detail
											</div>
											<div className="card-body">
												<div className="row">
													<div className="col-12">
														<label className="form-label-sm pb-3 fw-semibold">
															Period
														</label>
														<Field
															name="tahun"
															className="form-select form-select-sm form-select-solid w-100 "
														>
															{({
																field,
															}: any) => (
																<DatePicker
																	{...field}
																	dateFormat="yyyy"
																	className="w-100 h-fill form-control form-control-sm pe-5 d-block"
																	showYearPicker
																	selected={
																		new Date(
																			values.tahun,
																			0
																		)
																	}
																	onChange={(
																		date
																	) => {
																		setFieldValue(
																			'tahun',
																			date
																				?.getFullYear()
																				.toString()
																		);
																	}}
																/>
															)}
														</Field>

														<ErrorMessage name="tahun">
															{(err) => (
																<p className="text-danger">
																	{err}
																</p>
															)}
														</ErrorMessage>
													</div>
													<div className="col-12 mt-5">
														<label className="form-label-sm pb-3 fw-semibold">
															Plan Name
														</label>
														<Field
															name="nama"
															className="form-control form-control-sm form-control-solid w-100"
															rows="5"
															placeholder="Insert Plan Name"
															autoComplete="off"
															as="textarea"
														/>
														<ErrorMessage name="nama">
															{(err) => (
																<p className="text-danger">
																	{err}
																</p>
															)}
														</ErrorMessage>
													</div>
												</div>
											</div>
										</div>
									</div>
									<div className="col-lg-9">
										<NewFieldAccordionForm
											values={values}
											tipeAudit={tipeAudit}
											dataKegiatan={dataKegiatan}
											dataPegawai={dataPegawai}
											setFieldValue={setFieldValue}
											getTipeAudit={getTipeAudit}
											maxDate={lastDateOfYear}
											minDate={firstDateOfYear}
											calcEnd={calcEnd}
											calcDuration={calcTotalDays}
										// validationSchema={ValidationForm}
										/>
										{values.audit.length !== 0 && (
											<nav className="navbar navbar-expand-lg bg-white pe-5">
												<div className="w-100 d-flex justify-content-end py-4">
													<button
														type="button"
														className="btn btn-sm btn-outline btn-outline-danger me-3"
														data-bs-toggle="modal"
														data-bs-target="#discardModal"
													>
														Discard
													</button>
													<button
														type="submit"
														disabled={sended}
														className="btn btn-sm btn-outline btn-outline-primary me-3"
														onClick={() => {
															setFieldValue(
																'status',
																'0'
															);
														}}
													>
														Save Draft
													</button>
													<button
														type="submit"
														disabled={sended}
														className="btn btn-sm btn-primary"
														onClick={onSubmit}
													>
														Submit
													</button>
												</div>
											</nav>
										)}
									</div>
								</div>
								<ModalConfirmation
									idModal="discardModal"
									typeModal="discard"
									menu="Add Audit Plan"
								/>
							</Form>
						);
					}}
				</Formik>
			) : null}
		</>
	);
};

export default TambahPkat;
