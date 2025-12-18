import React from 'react';
import { Link } from 'react-router-dom';

type Props = {
	isLeader?: boolean;
	isApproval?: boolean;
	setAction: (action: string) => void;
	disableSubmit: boolean;
	disableSave: boolean;
	isAuditor: boolean;
	approvalKKAStatusName: string | null;
};

const StickyNav: React.FC<Props> = ({
	isLeader = false,
	isApproval,
	setAction,
	disableSubmit,
	disableSave,
	isAuditor,
	approvalKKAStatusName,
}) => {
	const isStickyBarShow = (
		isAuditor: boolean,
		approvalStatusName?: string | null
	): boolean => {
		if (isAuditor) {
			if (approvalStatusName == 'Submitted') {
				return true;
			}
		} else {
			if (approvalStatusName == 'Approved') {
				return false;
			}
		}
		return true;
	};

	return (
		<nav className="navbar sticky-bottom bottom-5 navbar-expand-lg bg-white mb-2">
			<div className="container">
				<div className="row w-100">
					<div className="col-12 d-flex justify-content-end align-items-center gap-3">
						{isStickyBarShow(isAuditor, approvalKKAStatusName) && (
							<>
								{isApproval ? (
									<button
										type="button"
										className="btn btn-sm btn-outline btn-outline-danger min-w-100px"
										onClick={() => setAction('save')}
										disabled={disableSave}
										data-bs-target="#reviseModal"
										data-bs-toggle="modal"
									>
										Revise
									</button>
								) : (
									<>
										<button
											className="btn btn-sm btn-outline w-100px btn-outline-danger absolute"
											data-bs-toggle="modal"
											data-bs-target="#discardModal"
											type="button"
										>
											Discard
										</button>
										<button
											type="button"
											className="btn btn-sm btn-outline btn-outline-primary min-w-100px"
											onClick={() => setAction('save')}
											disabled={disableSave}
											data-bs-toggle="modal"
											data-bs-target="#submitModal"
										>
											Save Draft
										</button>
									</>
								)}

								<button
									type="button"
									className="btn btn-sm btn-primary min-w-100px"
									data-bs-target="#submitModal"
									data-bs-toggle="modal"
									onClick={() => setAction('submit')}
									disabled={disableSubmit}
								>
									Submit
								</button>
							</>
						)}
						<button
							type="button"
							className="btn btn-sm btn-outline btn-primary btn-outline-primary"
							data-bs-toggle="modal"
							data-bs-target="#approver"
						>
							<span className="pt-2">
								<i className="fi fi-rs-time-past fs-6 pe-2" />
								Approver List
							</span>
						</button>
						<button
							type="button"
							className="btn btn-sm btn-outline btn-primary btn-outline-primary"
							data-bs-toggle="modal"
							data-bs-target="#history"
						>
							<span className="pt-2">
								<i className="fi fi-rs-time-past fs-6 pe-2" />
								History
							</span>
						</button>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default StickyNav;
