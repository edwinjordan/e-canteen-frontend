import React, { useEffect, useState } from 'react';
import { usePerencanaan } from '../../PerencanaanContext';
import View from './View';
import { useNavigate, useParams } from 'react-router-dom';
import { PageTitle } from '../../../../../_metronic/layout/core';
import assessmentListApi from '../../../Helper/services/api/assessmentListApi';
import { useQuery } from 'react-query';

type Props = {
	breadCumb: any;
};

const DetailRiskAssessmentPage: React.FC<Props> = ({ breadCumb }) => {
	const { unitAudite, setUnitAudite } = usePerencanaan();
	const { auditeId } = useParams();
	const [riskAssessment, setRiskAssessment] = useState<any>(unitAudite);

	const navigateTo = useNavigate();
	const { isLoading: assessmentDetailLoading } = useQuery(
		['assessmentItem', auditeId],
		() => assessmentListApi.getDetailAssessmentList(auditeId || ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (res) => {
				setUnitAudite(res?.data);
			},
		}
	);

	return (
		<>
			<PageTitle breadcrumbs={breadCumb}>Risk Assesment</PageTitle>
			<View
				unitAudite={unitAudite}
				riskAssessment={riskAssessment}
				navigateTo={navigateTo}
				isLoading={assessmentDetailLoading}
			/>
		</>
	);
};

export default DetailRiskAssessmentPage;
