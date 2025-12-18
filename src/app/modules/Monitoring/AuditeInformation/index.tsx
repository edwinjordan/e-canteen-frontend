import React, { useState } from 'react';
import View from './View';
import { useQuery } from 'react-query';
import * as Yup from 'yup';
import auditeesApi from '../../Helper/services/api/auditeesApi';
import monitoringAuditApi from '../../Helper/services/api/monitoringAuditApi';
import { PageTitle } from '../../../../_metronic/layout/core';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const AuditeInformation: React.FC<Props> = ({ pageTitle, breadCrumb }) => {
	const [page, setPage] = useState<any>();
	const [tasks, setTasks] = useState<any>([]);
	const [initFilter, setInitFilter] = useState<any>({
		tahun: new Date().getFullYear(),
		status: '',
		unit: '',
	});

	const years = [
		{ value: 2017, label: 2017 },
		{ value: 2018, label: 2018 },
		{ value: 2019, label: 2019 },
		{ value: 2020, label: 2020 },
		{ value: 2021, label: 2021 },
		{ value: 2022, label: 2022 },
		{ value: 2023, label: 2023 },
		{ value: 2024, label: 2024 },
		{ value: 2025, label: 2025 },
	  ];
	  const statuses = [
		{ value: 'Draft', label: 'Draft' },
		{ value: 'Diproses', label: 'Diproses' },
		{ value: 'Disetujui', label: 'Disetujui' },
		{ value: 'Ditolak', label: 'Ditolak' },
	  ];

	const validationFilter = Yup.object({
		tahun: Yup.number().min(1).required('Tahun harus diisi'),
	});

	const { data: comboAuditees, isLoading: loadingComboAuditees } = useQuery(
		['comboAuditees'],
		() => auditeesApi.getAuditeesComboBox(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
			onError: () => setTasks([]),
		}
	);

	const { data: ganttData, isLoading: loadingGanttPegawai } = useQuery(
		['ganttData-pegawai', initFilter?.tahun],
		() => monitoringAuditApi.getGanttChart(initFilter?.tahun, 'pegawai'),
		{
			refetchOnWindowFocus: false,
			enabled: !!initFilter?.tahun,
			onSuccess: (response) => {
				response?.data?.forEach((item: any) => {
					setTasks((prevMonitoringData: any) => [
						...prevMonitoringData,
						{
							id: item.id,
							hideChildren: false,
							project:
								item.type !== 'project' ? item.project : '',
							name: item.name,
							start: new Date(item?.start || ''),
							end: new Date(item.end || ''),
							type: item.type,
							progress: 100,
							styles: item.styles,
						},
					]);
				});
				setPage(response?.page);
			},
		}
	);

	const handleExpanderClick = (task: any) => {
		setTasks(tasks.map((t: any) => (t.id === task.id ? task : t)));
	};

	const handlerSubmit = (values: any) => {
		setInitFilter(values);
	};

	const optionsUnit: Array<{
		[x: string]: string;
		value: string;
		label: string;
	  }> = (comboAuditees?.data || [])?.map((item: any) => {
		return {
		  value: item.id,
		  label: item.name,
		};
	  });

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				dataGantt={tasks}
				handlerSubmit={handlerSubmit}
				initValues={initFilter}
				status={statuses}
				units={comboAuditees?.data}
				optionsUnit={optionsUnit}
				years={years}
				validationFilter={validationFilter}
				ganttLoading={loadingGanttPegawai}
				handleExpanderClick={handleExpanderClick}
			/>
		</>
	);
};

export default AuditeInformation;
