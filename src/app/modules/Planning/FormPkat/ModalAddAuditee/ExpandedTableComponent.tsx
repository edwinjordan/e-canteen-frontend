import React from 'react';

type Props = {
	data: any;
};

const ExpandedTableComponent = ({ data }: Props) => {
	return (
		<div className="conainer p-10 ps-20">
			<div className="row">
				<div className="col-lg-6">
					<h5 className="fw-light">
						<span className="fw-bold">Detail Penilaian Risiko</span>
					</h5>
					<table className="table table-row-bordered border">
						<thead className="bg-secondary fw-bold h-55px">
							<tr className="p-0 align-middle">
								<th className="w-50 ps-3">Criteria</th>
								<th className="w-75px text-end">Evaluation</th>
								<th className="w-75px text-end">Risk (%)</th>
								<th className="w-75px text-end pe-3">Total</th>
								<th className="w-75px text-end pe-3">Notes</th>
							</tr>
						</thead>
						<tbody>
							{data.data.detail?.map((detail: any) => {
								return (
									<tr className="p-0" key={detail.id}>
										<td className="ps-3">
											{detail.kriteriaName}
										</td>
										<td className="text-end w-50px">
											{detail.nilai}
										</td>
										<td className="text-end w-50px">
											{detail.bobot} %
										</td>
										<td className="text-end w-50px pe-3">
											{(
												detail.nilai *
												(detail.bobot / 100)
											).toFixed(1)}
										</td>
										<td className="text-center w-50px">
											{detail.keterangan}
										</td>
									</tr>
								);
							})}
							<tr>
								<td colSpan={2} className="fw-bold text-end">
									Risk Factor
								</td>
								<td
									colSpan={2}
									className="fw-bold text-end pe-3"
								>
									{data.data.nilai}
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
};

export default ExpandedTableComponent;
