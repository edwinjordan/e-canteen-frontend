import React from 'react';
import { Link } from 'react-router-dom';
// import TablePlanList from './TablePlanList';
// import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
// import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';

const View = () => (
	<div className="container-fluid px-0">
		<div className="row">
			<div className="col-12">
				<div className="d-flex ">
					<Link
						to="/planning/planning-report"
						className={
							'btn btn-light h-50px  rounded-bottom-0 d-flex align-items-center'
						}
					>
						<i className="bi bi-check-circle-fill text-primary pe-3"></i>
						<span className="pe-3">Search Audit Data</span>
						<span className="badge bg-primary rounded-circle aspect-square">
							3
						</span>
					</Link>
					<Link
						to="/planning/file-audit"
						className={
							'btn btn-light h-50px opacity-50 rounded-bottom-0 d-flex align-items-center'
						}
					>
						<i className="bi bi-list-check text-primary pe-3"></i>
						<span className="pe-3">File Audit</span>
						<span className="badge bg-primary rounded-circle">
							3
						</span>
					</Link>
				</div>
				<div className="card rounded-start-0">
					<div className="card-header d-flex align-items-center">
						<h3 className="fw-bolder w-25">Laporan Perencanaan</h3>
						<div className="w-25">
							<select className="form-select">
								<option value="" id="" disabled>
									Pilih Tahun
								</option>
								<option value="" id="">
									Pilih Tahun
								</option>
							</select>
						</div>
					</div>
					{/* <div className="card-body">
						<iframe
							src={'http://pii.or.id/uploads/dummies.pdf'}
							title="pdf"
							className="w-100 h-400px"
						/>
					</div> */}
					<div className="card-footer">
						<button className="btn btn-primary float-end">
							Upload
						</button>
					</div>
				</div>
			</div>
		</div>
	</div>
);

export default View;
