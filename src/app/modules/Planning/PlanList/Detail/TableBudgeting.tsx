import React from 'react';
import { formatter } from '../../../Helper/services/utils';

interface Props {
	totalBudget?: number;
	data: any;
}

const TableBudgeting: React.FC<Props> = ({ totalBudget = 0, data }) => {
	// set total budged
	data?.map((row: any, index: number) => {
		totalBudget = totalBudget + parseInt(row.biaya);
	});

	return (
		<>
			<table className="w-100 table table-row-bordered border border-left-0 border-right-0">
				<thead>
					<tr className="fw-bold">
						<th className="w-50px px-3">No.</th>
						<th className="" style={{ width: '33%' }}>
							Details
						</th>
						<th className="" style={{ width: '33%' }}>
							Notes
						</th>
						<th className="text-end pe-10" style={{ width: '33%' }}>
							Expenses
						</th>
					</tr>
				</thead>
				<tbody>
					{data?.map((row: any, index: number) => (
						<tr key={index} className="">
							<td className="pe-2 text-end">{index + 1}.</td>
							<td>{row.rincian}</td>
							<td>{row.keterangan}</td>
							<td className="text-end pe-10">
								{formatter.format(parseInt(row.biaya))}
							</td>
						</tr>
					))}
					<tr>
						<td className="fs-4 fw-bold text-end" colSpan={3}>
							Total
						</td>
						<td className="fs-4 fw-bold text-end pe-10">
							{formatter.format(totalBudget)}
						</td>
					</tr>
				</tbody>
			</table>
		</>
	);
};

export default TableBudgeting;
