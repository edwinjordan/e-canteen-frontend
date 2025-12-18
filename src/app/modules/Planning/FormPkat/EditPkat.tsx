/* eslint-disable no-console */
import React, { useEffect, useState } from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useNavigate, useParams } from 'react-router-dom';
import { ValidationEditForm } from './ValidationForm';
import axios from 'axios';
import NewFieldAccordionForm from './NewFieldAccordionForm';
import LoaderFormPkat1 from '../../Helper/LoaderComponents/LoaderFormPkat1';
import LoaderFormPkat2 from '../../Helper/LoaderComponents/LoaderFormPkat2';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import {
	getBaseUrl,
	headersDefault,
	headersMultipart,
	years,
} from '../../Helper/services/utils';
import { saveHelper } from '../../Helper/Action/actionHandler';
import ModalConfirmation from '../../Helper/Modal/ModalConfirmation';

interface InitialValues {
	tahun: any;
	nama: string;
	status?: any;
	audit: any;
}

const EditPkat = () => {
	const [dataPegawai, setDataPegawai] = useState<any>([]);
	const [dataKegiatan, setDataKegiatan] = useState<any>([]);
	const [tipeAudit, setTipeAudit] = useState<any>([]);
	const [dataPkat, setDataPkat] = useState<any>();
	const [period, setPeriod] = useState<number>(2023);
	const [isLoading, setIsLoading] = useState<boolean>(true);

	const { id } = useParams();
	const navigateTo = useNavigate();

	//fetch combobox option pegawai
	const getPegawai = async () => {
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/pegawai/?sort=id.desc-name.asc&item=100`,
			headers: headersDefault,
		})
			.then((res) => {
				setDataPegawai(res.data.data);
			})
			.catch(() =>
				alertAfterAction(
					'Edit PKAT',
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
		onSuccess = (auditTypes: any) => {}
	) => {
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/tipe-audit`,
			headers: headersDefault,
			params: {
				filter: [
					{
						t: 'exact',
						f: 'detailJenisKegiatanId',
						v: idKegiatan,
					},
					{ t: 'exact', f: 'isaktif', v: '1' },
				],
			},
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

	const getShowPkat = async () => {
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/pkat/${id}`,
			headers: headersDefault,
		})
			.then((res) => {
				const totalAudite = res.data.data?.audit?.length;
				const dataMapping: any = res.data?.data;
				if (res.data.success) {
					for (let i = 0; i < totalAudite; i++) {
						for (
							let j = 0;
							j < dataMapping.audit[i].auditPlan?.length;
							j++
						) {
							if (
								dataMapping.audit[i].auditPlan[j]?.auditor
									.length < 2
							) {
								dataMapping.audit[i].auditPlan[j]?.auditor.push(
									{
										pegawaiId: '',
										sort: 0,
									},
									{
										pegawaiId: '',
										sort: 1,
									}
								);
							}
						}
					}
				}
				setDataPkat(dataMapping);
				setIsLoading(false);
			})
			.catch((e: any) => {
				console.log(e);
				alertAfterAction(
					'Edit PKAT',
					'Something wrong on server',
					false
				);
			});
	};

	useEffect(() => {
		getShowPkat();
		getPegawai();
		getKegiatan();
		getTipeAudit();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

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

	const initialValues: InitialValues = dataPkat;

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

	// jika masih loading render component loader
	if (!dataPkat)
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
		<Formik
			initialValues={initialValues}
			enableReinitialize={true}
			validationSchema={ValidationEditForm}
			onSubmit={(values) => {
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

				setIsLoading(true);
				const formData = new FormData();
				formData.append('tahun', values.tahun);
				formData.append('nama', values.nama);
				formData.append('status', values.status);
				formData.append('audit', JSON.stringify(updatedValues.audit));
				
				saveHelper({
					url: `${getBaseUrl()}/pkat/${id}`,
					dataForm: formData,
					confirm: true,
					multipart: true,
					callback: (res) => {
						if (res?.success) {
							setIsLoading(false);
							navigateTo(-1);
						}
					},
				});
			}}
		>
			{({ values, setFieldValue }) => {
				setTimeout(() => setPeriod(values.tahun), 0);
				return (
					<Form>
						<div className="row">
							<div className="col-lg-3 position-relative">
								{!initialValues &&
								!dataPegawai &&
								!dataKegiatan &&
								!tipeAudit ? (
									<LoaderFormPkat1 />
								) : (
									<div
										className="card sticky-lg-top"
										style={{ top: '20px', zIndex: 10 }}
									>
										<div className="card-header d-flex align-items-center fs-4 fw-semibold">
											Audit Plans Detail
										</div>
										<div className="card-body d-flex flex-row gap-5">
											<div className="row w-100">
												<div className="col-12">
													<label className="form-label-sm pb-3 fw-semibold">
														Audit Period
													</label>
													<Field
														as="select"
														name="tahun"
														className="form-select form-select-sm form-select-solid w-100"
													>
														<option value="" id="">
															YYYY
														</option>
														{years.map(
															(
																item: number,
																index: React.Key
															) => {
																return (
																	<option
																		key={
																			index
																		}
																		value={
																			item
																		}
																	>
																		{item}
																	</option>
																);
															}
														)}
													</Field>
													<ErrorMessage name="tahun">
														{() => (
															<p className="text-danger">
																Required!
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
														className="form-control form-control-sm form-control-solid"
														rows="5"
														placeholder="Insert Audit Plan Name"
														autoComplete="off"
														as="textarea"
													/>
												</div>
											</div>
										</div>
									</div>
								)}
							</div>
							<div className="col-lg-9 mt-10 mt-lg-0">
								{!initialValues &&
								dataPegawai.length === 0 &&
								dataKegiatan.length === 0 &&
								tipeAudit.length === 0 ? (
									<LoaderFormPkat2 />
								) : (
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
									/>
								)}
								<nav className="navbar navbar-expand-lg bg-white pe-5">
									<div className="w-100 d-flex justify-content-end py-4">
										<button
											type="button"
											className="btn btn-sm btn-outline btn-outline-danger me-3"
											data-bs-toggle="modal"
											data-bs-target="#cancelModal"
										>
											Discard
										</button>
										<button
											type="submit"
											// disabled={isSubmitting}
											className="btn btn-sm btn-outline btn-outline-primary me-3"
											onClick={() => {
												setFieldValue('status', 0);
											}}
										>
											Save Draft
										</button>
										<button
											type="submit"
											// disabled={isSubmitting}
											className="btn btn-sm btn-primary"
											onClick={() => {
												setFieldValue('status', 0.1);
											}}
										>
											Submit
										</button>
									</div>
								</nav>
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
	);
};

export default EditPkat;
