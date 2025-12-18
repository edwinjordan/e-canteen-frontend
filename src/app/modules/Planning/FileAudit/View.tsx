import React from 'react';
import { Link } from 'react-router-dom';

const View = () => (
	<div className="container-fluid px-0">
		<div className="row">
			<div className="col-12">
				<div className="d-flex ">
					<Link
						to="/planning/planning-report"
						className={
							'btn btn-light opacity-50  h-50px rounded-bottom-0 d-flex align-items-center'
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
							'btn btn-light h-50px rounded-bottom-0 d-flex align-items-center'
						}
					>
						<i className="bi bi-list-check text-primary pe-3"></i>
						<span className="pe-3">File Audit</span>
						<span className="badge bg-primary rounded-circle">
							3
						</span>
					</Link>
				</div>
				<div className="card rounded-start-0 px-5">
					<div className="w-100 d-flex justify-content-between align-items-center py-3 px-8">
						<h3 className="fw-bolder py-5">File Audit</h3>
						<div className="w-75 py-5 d-flex justify-content-end align-items-center gap-4">
							<label className="form-label-sm">Search : </label>
							<input
								type="search"
								className="form-control-sm bg-light border-0"
								placeholder="Search.."
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
);

export default View;
