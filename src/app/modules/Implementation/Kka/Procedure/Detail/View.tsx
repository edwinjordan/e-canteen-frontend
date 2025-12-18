import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import ItemTemuandanRekomendasi from './ItemTemuandanRekomendasi';
import DataTable, { TableColumn } from 'react-data-table-component';

type Props = {
	kkaId: string;
	procedureId: string;
	temuan: any;
	columns: TableColumn<FindingAndRecommendation>[];
};

const View: React.FC<Props> = ({ kkaId, procedureId, temuan, columns }) => {
	const navigateTo = useNavigate();
	const location = useLocation();
	const state: any = location.state;
	const kkaStatusName = state.approvalKKAStatusName;
	const showEditButton =
		kkaStatusName != 'Submitted' && kkaStatusName != 'Approved';
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header d-flex align-items-center">
							<h4>
								<button
									className="btn btn-icon btn-sm btn-outline btn-outline-primary me-5"
									onClick={() => navigateTo(-1)}
								>
									<i className="bi bi-chevron-left fs-6" />
								</button>
								Working Paper
							</h4>
							{showEditButton && (
								<Link
									to={`/implementation/kka/${kkaId}/procedure/${procedureId}/edit`}
									className="btn btn-sm btn-primary"
								>
									<i className="fi fi-rs-edit fs-6" /> Edit
								</Link>
							)}
						</div>
						<div className="card-body p-0">
							{/* {temuan?.length === 0 ? (
								<div className="text-center w-100 min-h-200px d-flex flex-center">
									<h3>No Data</h3>
								</div>
							) : (
								<table className="table border m-0">
									<thead className="thead">
										<tr className="border border-1 text-center fw-semibold">
											<td className="w-50px text-center ">
												No.
											</td>
											<td className="w-150px text-center">
												Temuan
											</td>
											<td className="text-center">
												Rekomendasi
											</td>
											<td className="text-center w-150px">
												Auditee
											</td>
										</tr>
									</thead>
									<tbody>
										{temuan?.map(
											(
												itemTemuan: TemuanType,
												indexTemuan: number
											) => (
												<ItemTemuandanRekomendasi
													key={itemTemuan.id}
													no={indexTemuan + 1}
													data={itemTemuan}
												/>
											)
										)}
									</tbody>
								</table>
							)} */}
							<DataTable
								data={temuan}
								columns={columns}
								className="min-h-200px"
							/>
						</div>
						<div className="card-footer"></div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default View;
