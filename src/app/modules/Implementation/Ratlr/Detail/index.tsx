import React, { useEffect, useState } from 'react';
import View from './View';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../../auth';
import ratlrApi from '../../../Helper/services/api/ratlrApi';
import { useMutation, useQuery } from 'react-query';
import Swal from 'sweetalert2';

const DetailRatlrPage = () => {
	const { id } = useParams() as { id: string };
	const navigate = useNavigate();
	const [ratlr, setRatlr] = useState<any>([]);
	const [docURL, setDocURL] = useState<any>();
	const { currentUser } = useAuth();
	const isChiefAudite = currentUser?.data?.Pegawai?.pegawai_kepala_audite_id
		? true
		: false;
	const [isSubmitted, setIsSubmitted] = useState(false);

	const [initialValues, setInitialValues] = useState({});

	const { isLoading: notisiLoading, refetch: notisiRefetch } = useQuery(
		['notisi', id],
		() => ratlrApi.getRatrl(id),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				if (response.success) {
					let approved = 0;
					response.data.temuan.forEach(
						(temuan: any, indexTemuan: number) => {
							if (Number(temuan.statusRatlr) !== 1) {
								approved++;
							}

							temuan.tindaklanjut.forEach(
								(
									tindaklanjut: any,
									indexTindaklanjut: number
								) => {
									const employeesList = [] as any;
									tindaklanjut.pic.forEach(
										(
											employee: any,
											indexEmployee: number
										) => {
											const option = {
												id: employee.id,
												label: employee.pegawaiName,
												value: employee.pegawaiName,
												photo: employee.pegawaiPhoto,
											};

											employeesList.push({
												selectedOption: option,
												options: [option],
												searchTimer: null,
												disabled: true,
											});
										}
									);
									setInitialValues((currentValues) => ({
										...currentValues,
										[`employees-${indexTemuan}-${indexTindaklanjut}`]:
											employeesList,
										[`dueDate-${indexTemuan}-${indexTindaklanjut}`]:
											tindaklanjut.duedate
												? new Date(tindaklanjut.duedate)
												: undefined,
									}));
								}
							);
						}
					);

					if (
						approved === response.data.temuan.length &&
						isChiefAudite
					) {
						setIsSubmitted(true);
					}

					setRatlr(response.data);
				}
			},
		}
	);

	const { isLoading: docLoading, refetch: docRefetch } = useQuery(
		['doc', [id, ratlr.dokumen_id]],
		() => ratlrApi.showDoc(id, ratlr.dokumen_id),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				const file = new Blob([response], { type: 'application/pdf' });
				const fileURL = URL.createObjectURL(file);
				setDocURL(fileURL);
			},
		}
	);

	const { isLoading: loadingUpdateDueDate, mutate: updateDueDate } =
		useMutation(
			({ tindaklanjutId, data }: any) =>
				ratlrApi.updateDueDate(tindaklanjutId, data),
			{
				onSuccess: (response) => { },
				onError: () => { },
			}
		);

	const { isLoading: loadingAddPic, mutate: addPic } = useMutation(
		({ tindaklanjutId, data, onSuccess }: any) =>
			ratlrApi.addPic(tindaklanjutId, data),
		{
			onSuccess: (response, variables) => {
				if (response.success) {
					variables.onSuccess();
				}
			},
			onError: () => { },
		}
	);

	const { isLoading: loadingDeletePic, mutate: deletePic } = useMutation(
		({ tindaklanjutId, picId }: any) =>
			ratlrApi.deletePic(tindaklanjutId, picId),
		{
			onSuccess: (response) => { },
			onError: () => { },
		}
	);

	const { isLoading: loadingSubmitApproval, mutate: submitApproval } =
		useMutation((data: any) => ratlrApi.submitApproval(id, data), {
			onSuccess: (response) => {
				navigate('preview');
			},
			onError: (error: any) => {
				Swal.fire({
					icon: 'error',
					title: error.response.data.message,
				});
			},
		});

	const submitHandler = (values: any) => {
		if (isSubmitted) {
			return navigate('preview', {
				state: { isSubmitted },
			});
		}

		const payload = { data: [] };
		submitApproval(payload);
	};

	if (notisiLoading) return null;

	return (
		<View
			fileURL={docURL}
			dataRatlr={ratlr}
			isChiefAudite={isChiefAudite}
			navigate={navigate}
			initialValues={initialValues}
			updateDueDate={updateDueDate}
			addPic={addPic}
			deletePic={deletePic}
			submitHandler={submitHandler}
			isSubmitted={isSubmitted}
		/>
	);
};

export default DetailRatlrPage;
