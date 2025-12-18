import React from 'react';
import { useQuery } from 'react-query';
import { useParams } from 'react-router-dom';
import LoaderTable3 from '../../../../Helper/LoaderComponents/LoaderTable3';
import kkaApi from '../../../../Helper/services/api/kkaApi';
import View from './View';
import { TableColumn } from 'react-data-table-component';

const DetailProcedureKkaPage = () => {
	const { id, procedureId } = useParams() as {
		id: string;
		procedureId: string;
	};

	const { data: temuan, isLoading: temuanLoading } = useQuery(
		['temuan', procedureId],
		() => kkaApi.getTemuan(procedureId ? procedureId : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
			onError: (error: Error) => {},
		}
	);

	const columns: TableColumn<FindingAndRecommendation>[] = [
		{
			name: 'No.',
			sortable: false,
			selector: (row: FindingAndRecommendation) => row.id,
			width: '5%',
			center: true,
			cell: (row: FindingAndRecommendation, rowIndex: number) => {
				return <span>{rowIndex + 1}</span>;
			},
		},
		{
			name: 'Findings',
			sortable: false,
			selector: (row: FindingAndRecommendation) => row.judul,
			width: '30%',
			cell: (row: FindingAndRecommendation) => (
				<p className="m-0 fs-6">{row.judul}</p>
			),
		},
		{
			name: 'Findings Category',
			sortable: false,
			selector: (row: FindingAndRecommendation) => row.kategoriResikoNama,
			width: '10%',
			cell: (row: FindingAndRecommendation) => (
				<p className="m-0 fs-6">{row.kategoriResikoNama}</p>
			),
		},
		{
			name: 'Findings Type',
			sortable: false,
			selector: (row: FindingAndRecommendation) => row.tipeResikoNama,
			width: '10%',
			cell: (row: FindingAndRecommendation) => (
				<p className="m-0 fs-6">{row.tipeResikoNama}</p>
			),
		},
		{
			name: 'Findings Rating',
			sortable: false,
			selector: (row: FindingAndRecommendation) => row.ratingResikoName,
			width: '15%',
			cell: (row: FindingAndRecommendation) => (
				<p className="m-0 fs-6">{row.ratingResikoName}</p>
			),
		},
		{
			name: 'Recommendation',
			sortable: false,
			width: '20%',
			cell: (row: FindingAndRecommendation) => {
				const recommendation = row.rekomendasi.map(
					({ id, deskripsi }, indexRow: number) => (
						<p key={id} className="m-0 py-1 fs-6">{`${
							indexRow + 1
						}. ${deskripsi}`}</p>
					)
				);

				return (
					<div className="d-flex flex-column py-1">
						{recommendation}
					</div>
				);
			},
		},
		{
			name: 'Auditee',
			sortable: false,
			width: '10%',
			cell: (row: FindingAndRecommendation) => {
				const auditee = row.rekomendasi.map(
					({ auditeId, auditeName }) => (
						<p key={auditeId} className="m-0 py-1 fs-6">
							{auditeName}
						</p>
					)
				);

				return <div className="d-flex flex-column py-1">{auditee}</div>;
			},
		},
	];

	if (temuanLoading)
		return <LoaderTable3 menuName="Temuan dan Rekomendasi" />;

	return (
		<View
			kkaId={id}
			procedureId={procedureId}
			columns={columns}
			temuan={temuan?.data}
		/>
	);
};

export default DetailProcedureKkaPage;
