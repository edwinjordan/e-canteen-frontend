import { useState, useEffect } from 'react';
import { ApexOptions } from 'apexcharts';
import { useQuery } from 'react-query';
import {
	ResponseGetAllContentDashboard,
	IResponseComboInternal,
	IResponseOnProgress,
	IResponsePlanningAndRealization,
	IResponseFoundRating,
	IResponseFollowupMonitoring,
	IResponseFollowupAgging,
} from './IResponseDashboard';
import dashboardApi from '../Helper/services/api/dashboardApi';
export interface IChartState {
	categories: string[];
	series: ApexOptions['series'];
}

interface FoundRatingData {
	xAxis: Array<{ id: string; name: string }>;
	data: Array<{ id: string; name: string; data: Array<string | number> }>;
}

type Year = number;

export const useDashboard = (year: Year) => {
	const [idOnProgress, setIdOnProgress] = useState<string[] | string>('');
	const [idPlanningAndRealization, setIdPlanningAndRealization] = useState<
		string[] | string
	>('');
	const [idFoundRating, setIdFoundRating] = useState<string[] | string>('');
	const [idFollowupMonitoring, setIdFollowupMonitoring] = useState<
		string[] | string
	>('');
	const [idFollowupAgging, setIdFollowupAgging] = useState<string[] | string>(
		''
	);

	const [totalAssignment, setTotalAssignment] = useState<number | undefined>(
		0
	);
	const [totalRecommendation, setTotalRecommendation] = useState<
		number | undefined
	>(0);
	const [totalFollowupAgging, setTotalFollowupAgging] = useState<
		number | undefined
	>(0);

	const [totalAssignmentAssuranceType, setTotalAssignmentAssuranceType] =
		useState<IChartState>({
			categories: [],
			series: [],
		});

	const [externalInspections, setExternalInspections] = useState<IChartState>(
		{
			categories: [],
			series: [],
		}
	);

	const [assignmentOnProgress, setAssignmentOnProgress] =
		useState<IChartState>({
			categories: [],
			series: [],
		});

	const [planningAndRealization, setPlanningAndRealization] =
		useState<IChartState>({
			categories: [],
			series: [],
		});

	const [foundRating, setFoundRating] = useState<IChartState>({
		categories: [],
		series: [],
	});

	const [followupMonitoring, setFollowupMonitoring] = useState<IChartState>({
		categories: [],
		series: [],
	});

	const [followupAgging, setFollowupAgging] = useState<IChartState>({
		categories: [],
		series: [],
	});

	const {
		data: dataAllContentDashboard,
		isLoading: loadingGetAllContentDashboard,
	} = useQuery<ResponseGetAllContentDashboard>(['getAllContent', year], () =>
		dashboardApi.getAllContentDashboard(year)
	);

	const { data: dataComboInternal } = useQuery<IResponseComboInternal>(
		['getComboInternal'],
		() => dashboardApi.getFilterItemsComboInternal()
	);

	const { data: dataComboInternalExternal } =
		useQuery<IResponseComboInternal>(['getComboInternalExternal'], () =>
			dashboardApi.getFilterItemsComboInternalExternal()
		);

	const { data: dataOnProgress, isLoading: loadingOnProgress } =
		useQuery<IResponseOnProgress>(['getOnProgress', idOnProgress], () =>
			dashboardApi.getAssignmentOnProgress(year, idOnProgress)
		);

	const {
		data: dataPlanningAndRealization,
		isLoading: loadingPlanningAndRealization,
	} = useQuery<IResponsePlanningAndRealization>(
		['getPlanningAndRealization', idPlanningAndRealization],
		() =>
			dashboardApi.getPlanningAndRealization(
				year,
				idPlanningAndRealization
			)
	);

	const { data: dataFoundRating, isLoading: loadingFoundRating } =
		useQuery<IResponseFoundRating>(
			['getFoundRating', year, idFoundRating],
			() => dashboardApi.getFoundRating(year, idFoundRating)
		);

	const {
		data: dataFollowupMonitoring,
		isLoading: loadingFollowupMonitoring,
	} = useQuery<IResponseFollowupMonitoring>(
		['getFollowupMonitoring', idFollowupMonitoring],
		() => dashboardApi.getFollowupMonitoring(year, idFollowupMonitoring)
	);

	const { data: dataFollowupAgging, isLoading: loadingFollowupAgging } =
		useQuery<IResponseFollowupAgging>(
			['getFollowupAgging', idFollowupAgging],
			() => dashboardApi.getFollowupAgging(year, idFollowupAgging)
		);

	const lastYear: number = new Date().getFullYear();

	const convertFiltertoString = (arr: string[]): string => {
		if (arr.length === 1) {
			return arr[0];
		} else {
			return arr.join(',');
		}
	};

	const handlerOnProgress = (arr: string[]) => {
		setIdOnProgress(convertFiltertoString(arr));
	};
	const handlerPlanningAndRealization = (arr: string[]) => {
		setIdPlanningAndRealization(convertFiltertoString(arr));
	};
	const handlerFoundRating = (arr: string[]) => {
		setIdFoundRating(convertFiltertoString(arr));
	};
	const handlerFollowupMonitoring = (arr: string[]) => {
		setIdFollowupMonitoring(convertFiltertoString(arr));
	};
	const handlerFollowupAgging = (arr: string[]) => {
		setIdFollowupAgging(convertFiltertoString(arr));
	};

	useEffect(() => {
		if (idOnProgress != null && !loadingOnProgress) {
			const resultAssignmentOnProgress: {
				[key: string]: string | number;
			} = dataOnProgress?.data || {};

			setAssignmentOnProgress(() => {
				return {
					categories: Object.keys(resultAssignmentOnProgress),
					series: [
						{
							name: 'Penugasan',
							data: Object.values(resultAssignmentOnProgress).map(
								(total) => parseInt(total as string)
							),
						},
					],
				};
			});
		}
	}, [dataOnProgress]);

	useEffect(() => {
		if (
			idPlanningAndRealization != null &&
			!loadingPlanningAndRealization
		) {
			const resultPlanningAndRealization: {
				[key: string]: {
					totalPerencanaan: number;
					totalRealisasi: number;
				};
			} = dataPlanningAndRealization?.data || {};

			setPlanningAndRealization(() => {
				return {
					categories: Object.keys(resultPlanningAndRealization),
					series: [
						{
							name: 'Perencanaan',
							data: Object.values(
								resultPlanningAndRealization
							).map((item) => item.totalPerencanaan),
						},
						{
							name: 'Realisasi',
							data: Object.values(
								resultPlanningAndRealization
							).map((item) => item.totalRealisasi),
						},
					],
				};
			});
		}
	}, [dataPlanningAndRealization]);

	useEffect(() => {
		if (idFoundRating != null && !loadingFoundRating) {
			const resultFoundRating: FoundRatingData | undefined =
				dataFoundRating?.data;

			setFoundRating(() => {
				const series =
					resultFoundRating?.data.map((item) => ({
						name: item.name,
						data: item.data.map((data) => parseInt(data as string)),
					})) ?? [];

				const categories =
					resultFoundRating?.xAxis.map((item) => item.name) ?? [];

				return {
					categories,
					series,
				};
			});
		}
	}, [dataFoundRating]);

	useEffect(() => {
		if (idFollowupMonitoring != null && !loadingFollowupMonitoring) {
			const resultFollowupMonitoring: FoundRatingData | undefined =
				dataFollowupMonitoring?.data;

			setFollowupMonitoring(() => {
				const series =
					resultFollowupMonitoring?.data.map((item) => ({
						name: item.name,
						data: item.data.map((data) => parseInt(data as string)),
					})) ?? [];

				const categories =
					resultFollowupMonitoring?.xAxis.map((item) => item.name) ??
					[];

				return {
					categories,
					series,
				};
			});
		}
	}, [dataFollowupMonitoring]);

	useEffect(() => {
		if (idFollowupAgging != null && !loadingFollowupAgging) {
			const resultFollowupAgging: { [key: string]: string } =
				dataFollowupAgging?.data || {};

			setFollowupAgging(() => {
				const resultFollowupAggingData = {
					categories: Object.keys(resultFollowupAgging).map(
						(item) => item
					),
					series: [
						{
							name: 'total',
							data: Object.values(resultFollowupAgging).map(
								(item) => Number(item)
							),
						},
					],
				};

				return resultFollowupAggingData;
			});
		}
	}, [dataFollowupAgging]);

	useEffect(() => {
		if (
			(dataAllContentDashboard != null ||
				dataAllContentDashboard != undefined) &&
			!loadingGetAllContentDashboard
		) {
			const resultTotalAssignmentAssuranceType: {
				[key: string]: string;
			} = {};
			dataAllContentDashboard?.data?.totalTipePenugasan?.reduce(
				(
					acc: { [x: string]: any },
					item: string | { name: string; total: any }
				) => {
					if (typeof item === 'object') {
						acc[item.name] = item.total;
					}
					return acc;
				},
				resultTotalAssignmentAssuranceType
			);

			const resultTotalExternalInspections: { [key: string]: string } =
				{};
			dataAllContentDashboard?.data?.pemeriksaanEksternal?.reduce(
				(
					acc: { [x: string]: any },
					item: string | { name: string; total: any }
				) => {
					if (typeof item === 'object') {
						acc[item.name] = item.total;
					}
					return acc;
				},
				resultTotalExternalInspections
			);

			const resultAssignmentOnProgress: {
				[key: string]: string | number;
			} = dataAllContentDashboard?.data?.penugasanOnProgress || {};

			const resultPlanningAndRealization: {
				[key: string]: {
					totalPerencanaan: number;
					totalRealisasi: number;
				};
			} = dataAllContentDashboard?.data?.perencanaanRealisasi || {};

			const resultFoundRating: FoundRatingData | undefined =
				dataAllContentDashboard?.data?.ratingTemuan;

			const resultFollowupMonitoring: FoundRatingData | undefined =
				dataAllContentDashboard?.data
					?.monitoringTindakLanjutRekomendasi;

			const resultFollowupAgging: { [key: string]: string } =
				dataAllContentDashboard?.data?.AgingTindakLanjut || {};

			setTotalAssignment(
				() => dataAllContentDashboard?.data?.totalPenugasan
			);

			setTotalRecommendation(
				() => dataAllContentDashboard?.data?.totalRekomendasi
			);

			setTotalFollowupAgging(
				() => dataAllContentDashboard?.data?.totalAgingTindakLanjut
			);

			setTotalAssignmentAssuranceType(() => {
				return {
					categories: Object.keys(resultTotalAssignmentAssuranceType),
					series: Object.values(
						resultTotalAssignmentAssuranceType
					).map((total) => parseInt(total)),
				};
			});

			setExternalInspections(() => {
				return {
					categories: Object.keys(resultTotalExternalInspections),
					series: Object.values(resultTotalExternalInspections).map(
						(item) => parseInt(item)
					),
				};
			});

			setAssignmentOnProgress(() => {
				return {
					categories: Object.keys(resultAssignmentOnProgress),
					series: [
						{
							name: 'Penugasan',
							data: Object.values(resultAssignmentOnProgress).map(
								(total) => parseInt(total as string)
							),
						},
					],
				};
			});

			setPlanningAndRealization(() => {
				return {
					categories: Object.keys(resultPlanningAndRealization),
					series: [
						{
							name: 'Perencanaan',
							data: Object.values(
								resultPlanningAndRealization
							).map((item) => item.totalPerencanaan),
						},
						{
							name: 'Realisasi',
							data: Object.values(
								resultPlanningAndRealization
							).map((item) => item.totalRealisasi),
						},
					],
				};
			});

			setFoundRating(() => {
				const series =
					resultFoundRating?.data.map((item) => ({
						name: item.name,
						data: item.data.map((data) => parseInt(data as string)),
					})) ?? [];

				const categories =
					resultFoundRating?.xAxis.map((item) => item.name) ?? [];

				return {
					categories,
					series,
				};
			});

			setFollowupMonitoring(() => {
				const series =
					resultFollowupMonitoring?.data.map((item) => ({
						name: item.name,
						data: item.data.map((data) => parseInt(data as string)),
					})) ?? [];

				const categories =
					resultFollowupMonitoring?.xAxis.map((item) => item.name) ??
					[];

				return {
					categories,
					series,
				};
			});

			setFollowupAgging(() => {
				const resultFollowupAggingData = {
					categories: Object.keys(resultFollowupAgging).map(
						(item) => item
					),
					series: [
						{
							name: 'total',
							data: Object.values(resultFollowupAgging).map(
								(item) => Number(item)
							),
						},
					],
				};

				return resultFollowupAggingData;
			});
		}
	}, [dataAllContentDashboard]);

	return {
		totalAssignment,
		totalRecommendation,
		totalFollowupAgging,
		totalAssignmentAssuranceType,
		externalInspections,
		assignmentOnProgress,
		planningAndRealization,
		foundRating,
		followupMonitoring,
		followupAgging,
		lastYear,
		loadingGetAllContentDashboard,
		dataComboInternal: dataComboInternal?.data || [],
		dataComboInternalExternal: dataComboInternalExternal?.data || [],
		handlerOnProgress,
		handlerPlanningAndRealization,
		handlerFoundRating,
		handlerFollowupMonitoring,
		handlerFollowupAgging,
	};
};

export const getDefaultOptionsForDonutChart = (
	labels: string[]
): ApexOptions => {
	return {
		dataLabels: {
			enabled: false,
		},
		plotOptions: {
			pie: {
				donut: {
					size: '75%',
					labels: {
						show: true,
						name: {
							show: true,
							offsetY: -16,
						},
						total: {
							show: true,
							label: '',
							color: '#000000',
							fontSize: '12px',
						},
						value: {
							show: true,
							offsetY: -8,
							fontSize: '26px',
							fontWeight: 600,
							color: '#000000',
						},
					},
				},
			},
		},
		legend: {
			show: true,
			fontWeight: 400,
			width: 200,
			offsetX: -24,
			offsetY: -20,
		},
		labels,
	};
};

export const getDefaultOptionsForBarChart = (
	categories: string[],
	colors: string[] = ['#003589', '#EEBB39']
): ApexOptions => {
	return {
		chart: {
			toolbar: {
				show: false,
			},
			id: 'basic-bar',
		},
		dataLabels: {
			enabled: false,
		},
		fill: {
			colors,
		},
		xaxis: {
			labels: {
				rotate: -45,
			},
			categories,
		},
		legend: {
			show: true,
			markers: {
				fillColors: colors,
			},
		},
	};
};
