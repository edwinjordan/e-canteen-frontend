import React from 'react';

type Props = {
	no: number;
	data: TemuanType;
};

const ItemTemuandanRekomendasi: React.FC<Props> = ({ no, data }) => {
	return (
		<tr className="border border-1">
			<td className="text-center">{no}</td>
			<td className="fw-semibold text-center">{data?.judul}</td>
			<td className="p-0">
				{data?.rekomendasi?.map(
					(rekomendasi: any, indexRekomendasi: number) => (
						<p
							className="px-4 py-2 m-0 border-bottom border-1"
							key={rekomendasi.id}
						>
							{indexRekomendasi + 1}. {rekomendasi.deskripsi}
						</p>
					)
				)}
			</td>
			<td className="p-0">
				{data?.rekomendasi?.map(
					(rekomendasi: any, indexRekomendasi: number) => (
						<p
							className="px-4 py-2 m-0 border-bottom border-1 text-center"
							key={rekomendasi.id}
						>
							{rekomendasi?.auditeName}
						</p>
					)
				)}
			</td>
		</tr>
	);
};

export default ItemTemuandanRekomendasi;
