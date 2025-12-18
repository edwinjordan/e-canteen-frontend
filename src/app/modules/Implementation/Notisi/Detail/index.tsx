import React, { useState } from 'react';
import { useMutation, useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../../../auth';
import notisiApi from '../../../Helper/services/api/notisiApi';
import View from './View';
import './index.scss';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const DetailNotisiPage = () => {
	const { id: auditeId } = useParams() as { id: string };
	const [notisi, setNotisi] = useState([]);
	const { currentUser } = useAuth();
	const isChiefAudite = currentUser?.data?.Pegawai?.pegawai_kepala_audite_id
		? true
		: false;
	const [initialValues, setInitialValues] = useState({});
	const [disableSubmit, setDisableSubmit] = useState(true);
	const navigate = useNavigate();

	const { isLoading: notisiLoading, refetch: notisiRefetch } = useQuery(
		['notisi', auditeId],
		() => notisiApi.getNotisi(auditeId),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				if (response.success) {
					const values = {
						approveAll: false,
					} as any;
					let approved = 0;
					response.data.temuan.forEach(
						(temuan: NotisiDetailType, indexTemuan: number) => {
							temuan.tindaklanjut.forEach(
								(
									tindaklanjut: any,
									indexTindaklanjut: number
								) => {
									values[
										`approve-${indexTemuan}-${tindaklanjut.id}`
									] =
										Number(tindaklanjut.auditeApproved) ===
										1
											? true
											: false;

									if (
										Number(tindaklanjut.auditeApproved) ===
										1
									) {
										approved++;
									}

									values[
										`recommendation-${indexTemuan}-${indexTindaklanjut}`
									] = tindaklanjut.rekomendasiDeskripsi || '';
									values[
										`current-recommendation-${indexTemuan}-${indexTindaklanjut}`
									] = tindaklanjut.rekomendasiDeskripsi || '';
									values[
										`comment-${indexTemuan}-${indexTindaklanjut}`
									] = '';

									if (!isChiefAudite) {
										values[
											`edit-recommendation-${indexTemuan}-${indexTindaklanjut}`
										] = false;
									}
								}
							);
						}
					);

					if (approved === response.data.totalTindaklanjut) {
						navigate('preview');
						values.approveAll = true;
					}

					setNotisi(response.data);
					setInitialValues(values);
				}
			},
		}
	);

	const {
		isLoading: loadingUpdateTindaklanjut,
		mutate: updateRecommendation,
	} = useMutation(
		({ tindakLanjutId, data, onSuccess }: any) =>
			notisiApi.updateRecommendation(tindakLanjutId, data),
		{
			onSuccess: (response, variables) => {
				if (response.success) {
					variables.onSuccess();
				}
			},
			onError: () => {},
		}
	);

	const { isLoading: loadingAddComment, mutate: addComment } = useMutation(
		({ tindakLanjutId, data, temuanId, onSuccess }: any) =>
			notisiApi.addComment(tindakLanjutId, data),
		{
			onSuccess: (response, variables) => {
				if (response.success) {
					setNotisi((currentNotisi: any) => {
						const temuanIndex = currentNotisi.temuan.findIndex(
							(temuan: any) =>
								temuan.temuanId === variables.temuanId
						);
						const tindaklanjutIndex = currentNotisi.temuan[
							temuanIndex
						].tindaklanjut.findIndex(
							(tindaklanjut: any) =>
								tindaklanjut.id === response.data.tindakLanjutId
						);
						currentNotisi.temuan[temuanIndex].tindaklanjut[
							tindaklanjutIndex
						].comment.push({
							id: response.data.id,
							createdAt: response.data.createdAt.date,
							createdById: response.data.createdBy,
							createdByName: currentUser?.data?.Fullname,
							deskripsi: response.data.deskripsi,
							isBaca: null,
						});
						return currentNotisi;
					});
					variables.onSuccess();
				}
			},
			onError: () => {},
		}
	);

	const { isLoading: loadingSubmitApproval, mutate: submitApproval } =
		useMutation(
			({ auditeId, data }: any) =>
				notisiApi.submitApproval(auditeId, data),
			{
				onSuccess: (response) => {
					alertAfterAction(
						'Notisi',
						response?.message,
						response?.success
					);
					navigate('preview');
				},
				onError: () => {},
			}
		);

	const handleSubmit = (values: any) => {
		const payload = { tindaklanjut: [] } as any;
		Object.entries(values).forEach(([key, value]) => {
			if (key.includes('approve-')) {
				payload.tindaklanjut.push({
					id: key.split('-')[2],
					status: value,
				});
			}
		});

		submitApproval({ auditeId, data: payload });
	};

	// if (notisiLoading) return null;

	return (
		<View
			dataNotisi={notisi}
			updateRecommendation={updateRecommendation}
			addComment={addComment}
			handleSubmit={handleSubmit}
			navigate={navigate}
			isChiefAudite={isChiefAudite}
			initialValues={initialValues}
			disableSubmit={disableSubmit}
			setDisableSubmit={setDisableSubmit}
		/>
	);
};

export default DetailNotisiPage;
