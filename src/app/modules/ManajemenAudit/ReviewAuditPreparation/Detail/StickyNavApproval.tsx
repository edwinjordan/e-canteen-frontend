import React from 'react';
import { Link } from 'react-router-dom';
type Props = {
	review?: boolean;
};

const StickyNavApproval = ({ review }: Props) => {
	return (
		<nav className="navbar sticky-bottom bottom-5 navbar-expand-lg bg-white mb-2">
			<div className="container">
				<div className="row w-100">
					<div className="col-12 d-flex justify-content-end align-items-center gap-3">
						<button
							className="btn btn-sm btn-outline btn-primary btn-outline-primary"
							data-bs-toggle="modal"
							data-bs-target="#history"
						>
							<span className="pt-2">
								<i className="fi fi-rs-time-past fs-6" />
								History
							</span>
						</button>
						{review && (
							<>
								<button
									className="btn btn-sm btn-outline btn-danger min-w-100px"
									data-bs-toggle="modal"
									data-bs-target="#reject"
								>
									<span className="pt-2">Reject</span>
								</button>
								<button
									className="btn btn-sm btn-primary min-w-100px"
									data-bs-toggle="modal"
									data-bs-target="#approve"
								>
									Approve
								</button>
							</>
						)}
					</div>
				</div>
			</div>
		</nav>
	);
};

export default StickyNavApproval;
