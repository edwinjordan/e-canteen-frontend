import dayjs from 'dayjs';
import { Field, Form, Formik } from 'formik';
import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Form1 } from './InitValues';
import form1Style from './form1.module.css';
import { useNavigate, useParams } from 'react-router-dom';
import { useQuery } from 'react-query';
import auditReal from '../../../Helper/services/api/auditRealApi';
import Wizard1 from '../../../Helper/LoaderComponents/Wizard1';
import axios from 'axios';
import { getBaseUrl, headersMultipart } from '../../../Helper/services/utils';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

interface Props {
	setOnStep: any;
}

const FormFirst: React.FC<Props> = ({ setOnStep }) => {
	const { id } = useParams();
	const navigate = useNavigate();
	const [action, setAction] = useState<string>('');
	const [fileAssignment, setFileAssignment] = useState(null);
	const [period, setPeriod] = useState<number>(new Date().getFullYear());

	const { data: auditRealData, isLoading: auditRealLoading } = useQuery(
		['audit-real', id],
		() => auditReal.getAuditReal(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPeriod(response?.data?.tahun as number);
			},
		}
	);
	const { data: documents, isLoading: documentsLoading } = useQuery(
		['audit-real-documents', id],
		() => auditReal.getDocuments(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const initValues: Form1 = auditRealData;

	const lastDateOfYear = `12/31/${period}`;
	const firstDateOfYear = `1/1/${period}`;

	if (auditRealLoading) return <Wizard1 />;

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

	const calcDuration = async (data: any) => {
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

	return (
		<Formik
			initialValues={initValues}
			enableReinitialize={true}
			onSubmit={async (values: any) => {
				const formProgram = new FormData();
				formProgram.append('judul', values.judul);
				formProgram.append('lingkup', values.lingkup);
				formProgram.append('start', values.start);
				formProgram.append('end', values.end);
				formProgram.append('no_st', values.noSt);
				const formDokumen = new FormData();
				if (fileAssignment) formDokumen.append('file', fileAssignment);
				const saveProgramResponse = await axios({
					method: 'POST',
					url: `${getBaseUrl()}/audit-real/${id}?action=save`,
					headers: headersMultipart,
					data: formProgram,
				});

				let uploadFileSuccess = false;

				if (documents?.data?.length > 0) {
					uploadFileSuccess = true;
				} else {
					const uploadFileResponse = await axios({
						method: 'POST',
						url: `${getBaseUrl()}/audit-real/${id}/dokumen`,
						headers: headersMultipart,
						data: formDokumen,
					});
					uploadFileSuccess = uploadFileResponse.data.success;
				}

				if (saveProgramResponse.data.success && uploadFileSuccess) {
					if (action === 'next') {
						setOnStep(2);
					} else {
						navigate(-1);
					}
				}
			}}
		>
			{({ values, setFieldValue }) => (
				<Form>
					<div className="row px-10">
						<div className="col-lg-6">
							<label
								htmlFor="start"
								className="form-label-sm fw-semibold"
							>
								Activity Type
							</label>
							<label
								htmlFor="start"
								className="form-label-sm w-100 py-3"
							>
								{values?.jenisKegiatanName} 
							</label>
						</div>
						<div className="col-lg-6">
							<label
								htmlFor="start"
								className="form-label-sm fw-semibold"
							>
								Audit Type
							</label>
							<label
								htmlFor="start"
								className="form-label-sm w-100 py-3"
							>
								{values?.tipeAuditName} 
							</label>
						</div>
						<div className="col-lg-12 my-5">
							<label
								className="form-label-sm fw-semibold"
							>
								Audit Name
							</label>
							<Field
								name="judul"
								placeholder="Insert Audit Name"
								className="form-control form-control-solid form-control-sm w-100 "
							/>
						</div>
						<div className="col-lg-12 my-5">
							<label
								className="form-label-sm fw-semibold"
							>
								Inspection Scope
							</label>
							<CkEditor value={ values.lingkup? values.lingkup : '' } fieldName='lingkup' setFieldValue={setFieldValue}/>
						</div>
						<div className="col-lg-4 my-5 ">
							<label
								htmlFor="start"
								className="form-label-sm fw-semibold"
							>
								Audit Start
							</label>
							<DatePicker
								selected={
									values.start && new Date(values.start)
								}
								dateFormat="dd/MM/yyyy"
								onChange={(val: any) =>{
									const start = dayjs(val).format('YYYY-MM-DD');
									setFieldValue (`start`, start);
									calcDuration(
										{ start, end: values.end, }
									).then(
										( data: any ) => setFieldValue( `duration`, data )
									);
								}}
								minDate={new Date(firstDateOfYear)}
								maxDate={new Date(lastDateOfYear)}
								className="form-control form-control-solid form-control-sm w-100  "
								placeholderText="Click to select a date"
							/>{' '}
						</div>
						<div className="col-lg-4 my-5">
							<label
								htmlFor="start"
								className="form-label-sm fw-semibold"
							>
								Duration
							</label>
							<Field
								id="duration"
								name='duration'
								className="form-control form-control-sm form-control-solid w-100 border border-1"
								autoComplete="off"
								placeholder="Insert duration"
								onBlur={(
											e: any
										) => {
											const duration =
												e
													.target
													.value;
											calcEnd(
												{
													start: values.start,
													duration,
												}
											).then(
												(
													data: any
												) =>
													setFieldValue(
														`end`,
														data
													)
											);
										}}
							/>	
						</div>
						<div className="col-lg-4 my-5 ">
							<label
								htmlFor="end"
								className="form-label-sm fw-semibold"
							>
								Audit End
							</label>
							<DatePicker
								selected={values.end && new Date(values.end)}
								dateFormat="dd/MM/yyyy"
								onChange={(val: any) => {
									const end = dayjs(val).format('YYYY-MM-DD')
									setFieldValue( `end`, end )
									calcDuration(
										{ start: values.start, end, }
									).then(
										( data: any ) => setFieldValue( `duration`, data )
									);
								}}
								minDate={
									values.start
										? new Date(values.start)
										: new Date(firstDateOfYear)
								}
								maxDate={new Date(lastDateOfYear)}
								className="form-control form-control-solid form-control-sm  w-100 "
								placeholderText="Click to select a date"
							/>
						</div>
						<div className="col-lg-8 my-5">
							<label htmlFor="" className="form-label">
								Nomor Surat Tugas
							</label>
							<Field
								name="noSt"
								placeholder="Masukkan Surat Tugas"
								className="form-control form-control-solid form-control-sm w-100 "
							/>
						</div>
						<div className="col-lg-4 my-5">
							<label htmlFor="file" className="form-label">
								Upload Surat Tugas
							</label>
							<Field
								name="file"
								id="file"
								type="file"
								accept="application/pdf"
								className="form-control form-control-solid form-control-sm w-100"
								onChange={(event: any) =>
									setFileAssignment(event.target.files[0])
								}
								style={form1Style}
							/>
						</div>
						<div className="col-12 d-flex justify-content-end gap-3 my-5">
							<button
								className="btn btn-sm btn-outline btn-outline-danger w-100px"
								type="button"
								onClick={() => navigate(-1)}
							>
								Discard
							</button>
							<button
								className="btn btn-sm btn-outline btn-outline-primary w-100px"
								type="submit"
								onClick={() => setAction('save-draft')}
							>
								Save Draft
							</button>
							<button
								className="btn btn-sm btn-primary w-100px"
								type="submit"
								onClick={() => setAction('next')}
							>
								Next
							</button>
						</div>
					</div>
				</Form>
			)}
		</Formik>
	);
};

export default FormFirst;
