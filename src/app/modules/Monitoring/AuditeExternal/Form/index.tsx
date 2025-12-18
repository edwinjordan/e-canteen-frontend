import React, { useContext, useEffect, useState } from 'react';
import View from './View';
import { useMutation, useQuery } from 'react-query';
import auditExternalApi from '../../../Helper/services/api/auditeExternalApi';
import Swal from 'sweetalert2';
import 'react-datepicker/dist/react-datepicker.css';
import criteriaRiskApi from '../../../Helper/services/api/criteriaRiskApi';
import auditeesApi from '../../../Helper/services/api/auditeesApi';
import { useNavigate, useParams } from 'react-router-dom';
import { MonitoringContext } from '../../../Monitoring/MonitoringContext';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import kkaApi from '../../../Helper/services/api/kkaApi';

const AuditExternalPage = () => {
	const { id: findingId } = useParams();
	const navigate = useNavigate();
	const [isSubmitted, setIsSubmitted] = useState(true);
	const [selectedAuditTab, setSelectedAuditTab] = useState(0);
	const [selectedFindingTab, setSelectedFindingTab] = useState(0);
	const [formDataSubmit, setFormDataSubmit] = useState({});
	const [initialValues, setInitialValues] = useState<AuditValues>({
		period: new Date().getFullYear().toString(),
		audit: [
			{
				title: '',
				reportNumber: '',
				typeId: '',
				reportDate: new Date().toString(),
				activityTypeId: '',
				findings: [
					{
						title: '',
						description: '',
						rating: '',
						category: '',
						riskType: '',
						recommendations: [
							{
								description: '',
								pics: [
									{
										picId: '',
									},
								],
								start: '',
								end: '',
							},
						],
					},
				],
			},
		],
	});
	const { roleExternal } = useContext(MonitoringContext);

	const {
		data: audit,
		isLoading: auditLoading,
		refetch: auditRefetch,
		// eslint-disable-next-line react-hooks/rules-of-hooks
	} = useQuery(
		['auditExternalAudit', findingId],
		() => auditExternalApi.getAuditExternal(findingId),
		{
			refetchOnWindowFocus: false,
			enabled: !!findingId,
			onSuccess: (response) => {
				if (response.success) {
					setInitialValues({
						id: response.data.id,
						period: new Date().toString(),
						audit: [
							(({ period, id, status, ...val }) => val)(
								response.data
							),
						],
					});

					setIsSubmitted(response.data.status == '0.1');
				}
			},
		}
	);

	const {
		data: auditTypes,
		isLoading: auditTypesLoading,
		refetch: auditTypesRefetch,
	} = useQuery(
		['auditExternalAuditTypes'],
		() => auditExternalApi.getAuditTypes(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const {
		data: activityTypes,
		isLoading: activityTypesLoading,
		refetch: activityTypesRefetch,
	} = useQuery(
		['auditExternalActivityTypes'],
		() => auditExternalApi.getActivityTypes(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const {
		data: findingRatings,
		isLoading: findingRatingsLoading,
		refetch: findingRatingsRefetch,
	} = useQuery(
		['auditExternalFindingRatings'],
		() => auditExternalApi.ratingCombo(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const {
		data: findingCategories,
		isLoading: findingCategoriesLoading,
		refetch: findingCategoriesRefetch,
	} = useQuery(
		['auditExternalFindingCategories'],
		() => auditExternalApi.getFindingCategories(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const { data: riskCriterias } = useQuery(
		['auditExternalRiskCriterias'],
		() => kkaApi.getTipetemuan(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const {
		data: auditees,
		isLoading: auditeesLoading,
		refetch: auditeesRefetch,
	} = useQuery(
		['auditExternalAuditees'],
		() => auditeesApi.getAllAuditeeslist(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => { },
		}
	);

	const {
		isLoading: loadingCreateAuditExternal,
		mutate: createAuditExternal,
	} = useMutation(
		({ data, action, onSuccess }: any) =>
			auditExternalApi.createAuditExternal(data, action),
		{
			onSuccess: (response, variables) => {
				if (response.success) {
					variables.onSuccess(response.data);
				}
			},
			onError: () => { },
		}
	);

	const {
		isLoading: loadingUpdateAuditExternal,
		mutate: updateAuditExternal,
	} = useMutation(
		({ id, data, action, onSuccess }: any) =>
			auditExternalApi.updateAuditExternal({ id, data, action }),
		{
			onSuccess: (response, variables) => {
				if (response.success) {
					variables.onSuccess(response.data);
				}
			},
			onError: () => { },
		}
	);

	const formValuesValidation = (data: any) => {
		let shouldPass = false;
		shouldPass = Object.entries(data).every(([key, value]: any) => {
			if (key === 'findings') {
				return value.every((finding: any) => {
					return Object.entries(finding).every(
						([findingKey, findingValue]: any) => {
							if (findingKey === 'recommendations') {
								return findingValue.every(
									(recommendation: any) => {
										return Object.entries(
											recommendation
										).every(
											([
												recommendationKey,
												recommendationValue,
											]: any) => {
												if (findingKey === 'pics') {
													return recommendationValue.every(
														(pic: any) => {
															return Object.entries(
																pic
															).every(
																([
																	picKey,
																	picValue,
																]: any) => {
																	return (
																		picValue !==
																		''
																	);
																}
															);
														}
													);
												}

												return (
													recommendationValue !== ''
												);
											}
										);
									}
								);
							}

							return findingValue !== '';
						}
					);
				});
			}

			return value !== '';
		});

		return shouldPass;
	};

	const createOrUpdate = ({
		formValues,
		replace,
		currentIndex,
		setFieldValue,
		action = '',
		onSuccess,
	}: any) => {
		const payload = {
			period: formValues.period,
			...formValues.audit[currentIndex],
		};

		if (formValues.id) {
			payload.id = formValues.id;
		}

		const isPass = formValuesValidation(payload);

		if (!isPass) {
			return Swal.fire({
				icon: 'error',
				title: 'Please fill all fields before adding an audit or move to another tab!',
			});
		}

		if (
			(!payload.id && replace && setFieldValue) ||
			(!payload.id && !replace && !setFieldValue)
		) {
			return createAuditExternal({
				data: payload,
				action,
				onSuccess: (data: AuditValues) => {
					if (replace) {
						replace(
							currentIndex,
							({
								period,
								id,
								...val
							}: {
								period: string;
								id: string;
							}) => val
						);
					}
					if (setFieldValue) {
						setFieldValue('id', data.id);
					}
					setIsSubmitted(true);
					onSuccess();
				},
			});
		}

		return updateAuditExternal({
			id: payload.id,
			data: payload,
			action,
			onSuccess: () => {
				setIsSubmitted(true);
				onSuccess();
			},
		});
	};

	const onAddAudit = ({ formValues, push, replace, setFieldValue }: any) => {
		const currentIndex = formValues.audit.length - 1;
		const onSuccess = () => {
			push({
				title: '',
				reportNumber: '',
				typeId: '',
				reportDate: '',
				activityTypeId: '',
				findings: [
					{
						title: '',
						rating: '',
						category: '',
						riskType: '',
						recommendations: [
							{
								description: '',
								pics: [
									{
										picId: '',
									},
								],
								start: '',
								end: '',
							},
						],
					},
				],
			});
			setSelectedAuditTab(currentIndex + 1);
			setSelectedFindingTab(0);
		};

		createOrUpdate({
			formValues,
			replace,
			currentIndex,
			setFieldValue,
			onSuccess,
		});
	};

	const onRemoveAudit = (auditLength: number, remove: () => any) => {
		Swal.fire({
			text: 'Are you sure you want to remove this audit?',
			icon: 'warning',
			showCancelButton: true,
			confirmButtonText: 'Yes, remove this audit',
		}).then((result) => {
			if (result.isConfirmed) {
				remove();
				const currentIndex = auditLength - 1 - 1;
				setSelectedAuditTab(currentIndex);
				setSelectedFindingTab(0);
			}
		});
	};

	const onAddFinding = (findingLength: number, push: (data: any) => any) => {
		push({
			title: '',
			rating: '',
			category: '',
			riskType: '',
			recommendations: [
				{
					description: '',
					pics: [
						{
							picId: '',
						},
					],
					start: '',
					end: '',
				},
			],
		});
		const currentIndex = findingLength + 1 - 1;
		setSelectedFindingTab(currentIndex);
	};

	const onRemoveFinding = (findingLength: number, remove: () => any) => {
		remove();
		const currentIndex = findingLength - 1 - 1;
		setSelectedFindingTab(currentIndex);
	};

	const onAddRecommendation = (push: (data: any) => any) => {
		push({
			description: '',
			pics: [
				{
					picId: '',
				},
			],
			start: '',
			end: '',
		});
	};

	const onRemoveRecommendation = (remove: () => any) => {
		remove();
	};

	const onChangeAuditTab = ({
		tabIndex,
		currentIndex,
		formValues,
		replace,
		setFieldValue,
	}: any) => {
		const onSuccess = () => {
			setSelectedAuditTab(tabIndex);
		};

		createOrUpdate({
			formValues,
			replace,
			currentIndex,
			setFieldValue,
			onSuccess,
		});
	};

	const onChangeFindingTab = (tabIndex: number) => {
		setSelectedFindingTab(tabIndex);
	};

	const onSaveDraft = ({
		currentIndex,
		formValues,
		replace,
		setFieldValue,
	}: any) => {
		createOrUpdate({
			formValues,
			replace,
			currentIndex,
			setFieldValue,
			onSuccess: () => {
				alertAfterAction(
					'External Audit',
					'Succsessfully Saved Data',
					true
				);
				navigate('/monitoring/audit-external');
			},
		});
	};

	const onSubmit = (values: any) => {
		createOrUpdate({
			formValues: values,
			currentIndex: selectedAuditTab,
			action: 'submit',
			onSuccess: () => {
				alertAfterAction(
					'External Audit',
					'Succsessfully Submitted Data',
					true
				);
				navigate('/monitoring/audit-external');
			},
		});
	};

	useEffect(() => {
		if (!findingId) {
			setIsSubmitted(false);
		}
	}, []);

	return (
		<View
			initialValues={initialValues}
			selectedAuditTab={selectedAuditTab}
			selectedFindingTab={selectedFindingTab}
			onAddAudit={onAddAudit}
			onRemoveAudit={onRemoveAudit}
			onAddFinding={onAddFinding}
			onRemoveFinding={onRemoveFinding}
			onAddRecommendation={onAddRecommendation}
			onRemoveRecommendation={onRemoveRecommendation}
			onChangeAuditTab={onChangeAuditTab}
			onChangeFindingTab={onChangeFindingTab}
			auditTypes={auditTypes?.data}
			activityTypes={activityTypes?.data}
			findingRatings={findingRatings?.data}
			findingCategories={findingCategories?.data}
			riskCriterias={riskCriterias?.data}
			auditees={auditees?.data}
			findingId={findingId}
			onSaveDraft={onSaveDraft}
			onSubmit={onSubmit}
			roleExternal={roleExternal}
			isSubmitted={isSubmitted}
		/>
	);
};

export default AuditExternalPage;
