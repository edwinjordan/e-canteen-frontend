import React, { useState } from 'react';
import FormFilterDashboard from './FormFilterDashboard';
import CardNoChart from './CardNoChart';
import CardDonut from './CardDonut';
import CardBar from './CardBar';
import { useDashboard } from './useDashboard';

type Props = {
	handleSearch: (pencarian: any) => void;
	search: any;
};

type Year = (year: number) => void;

const View: React.FC<Props> = ({ handleSearch, search }) => {
	const [year, setYear] = useState<number>(new Date().getFullYear());

	const {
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
		dataComboInternal,
		dataComboInternalExternal,
		handlerOnProgress,
		handlerPlanningAndRealization,
		handlerFoundRating,
		handlerFollowupMonitoring,
		handlerFollowupAgging,
	} = useDashboard(year);

	const yearSort: Year = (year) => {
		setYear(year);
	};

	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-lg-8 order-2 order-lg-1">
					<CardDonut
						dataValues={totalAssignmentAssuranceType}
						date={
							year === null
								? `01/01/${lastYear} s.d 31/12/${lastYear}`
								: `01/01/${year} s.d 31/12/${year}`
						}
						headerTitle="Total Tipe Penugasan Assurance (Pemeriksaan Internal)"
					/>
					<CardDonut
						dataValues={externalInspections}
						date={
							year === null
								? `01/01/${lastYear} s.d 31/12/${lastYear}`
								: `01/01/${year} s.d 31/12/${year}`
						}
						headerTitle="Pemeriksaan Eksternal"
					/>
				</div>
				<div className="col-lg-4 order-1 order-lg-2">
					<div className="row">
						<div className="col-6 col-12">
							<FormFilterDashboard
								handleSearch={handleSearch}
								search={search}
								yearSort={yearSort}
							/>
						</div>
						<div className="col-6 col-lg-12">
							<CardNoChart
								dataValue={totalAssignment}
								headerTitle="Total Penugasan"
							/>
						</div>
						<div className="col-6 col-lg-12">
							<CardNoChart
								dataValue={totalRecommendation}
								headerTitle="Total Rekomendasi"
							/>
						</div>
						<div className="col-6 col-lg-12">
							<CardNoChart
								dataValue={totalFollowupAgging}
								headerTitle="Total Aging Tindak Lanjut"
							/>
						</div>
					</div>
				</div>
			</div>
			<div className="row">
				<div className="col-12 col-lg-6">
					{/* Have Date */}
					<CardBar
						dataValues={assignmentOnProgress}
						date={
							year === null
								? `01/01/${lastYear} s.d 31/12/${lastYear}`
								: `01/01/${year} s.d 31/12/${year}`
						}
						headerTitle="Penugasan on Progress"
						dataFilters={dataComboInternal}
						handlerFilter={handlerOnProgress}
					/>
				</div>
				<div className="col-12 col-lg-6">
					{/* Have Date */}
					<CardBar
						dataValues={planningAndRealization}
						date={
							year === null
								? `01/01/${lastYear} s.d 31/12/${lastYear}`
								: `01/01/${year} s.d 31/12/${year}`
						}
						headerTitle="Perencanaan dan Realisasi"
						dataFilters={dataComboInternal}
						handlerFilter={handlerPlanningAndRealization}
					/>
				</div>
				<div className="col-12 col-lg-6">
					<CardBar
						dataValues={foundRating}
						date={
							year === null
								? `01/01/${lastYear} s.d 31/12/${lastYear}`
								: `01/01/${year} s.d 31/12/${year}`
						}
						headerTitle="Rating Temuan"
						dataFilters={dataComboInternalExternal}
						handlerFilter={handlerFoundRating}
					/>
				</div>
				<div className="col-12 col-lg-6">
					<CardBar
						dataValues={followupMonitoring}
						date={
							year === null
								? `01/01/${lastYear} s.d 31/12/${lastYear}`
								: `01/01/${year} s.d 31/12/${year}`
						}
						headerTitle="Monitoring Tindak Lanjut Atas Rekomendasi"
						dataFilters={dataComboInternalExternal}
						handlerFilter={handlerFollowupMonitoring}
					/>
				</div>
				<div className="col-12">
					<CardBar
						dataValues={followupAgging}
						date={
							year === null
								? `01/01/${lastYear} s.d 31/12/${lastYear}`
								: `01/01/${year} s.d 31/12/${year}`
						}
						headerTitle="Aging Tindak Lanjut"
						width={'350%'}
						dataFilters={dataComboInternalExternal}
						handlerFilter={handlerFollowupAgging}
					/>
				</div>
			</div>
		</div>
	);
};

export default View;
