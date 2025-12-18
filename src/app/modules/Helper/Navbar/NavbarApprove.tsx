import React from 'react';

type Props = {
	approvalRefetch?: () => void;
	handlerApprove?: any;
	handlerReject?: any;
	discardButton?: boolean;
	disabledButton?: boolean;
};

const NavbarApprove: React.FC<Props> = ({
	approvalRefetch,
	handlerApprove,
	handlerReject,
	discardButton,
	disabledButton,
}) => {
	return (
		<div className="position-sticky bottom-0 right-0 d-flex justify-content-end gap-5 py-3 bg-white">
			<button
				type="button"
				className="btn btn-sm btn-outline btn-primary btn-outline-primary"
				onClick={() => {
					if (approvalRefetch) {
						approvalRefetch();
					}
				}}
				data-bs-toggle="modal"
				data-bs-target="#approver"
			>
				<i className="fi fi-rs-time-past fs-6 me-2" />
				Approver List
			</button>
			{discardButton === null || discardButton === true ? (
				<button
					className="w-100px btn btn-outline btn-sm btn-outline-danger"
					type="button"
					data-bs-toggle="modal"
					data-bs-target="#discardModal"
				>
					Discard
				</button>
			) : (
				<></>
			)}
			<button
				className="w-100px btn btn-sm btn-danger"
				type="button"
				data-bs-toggle="modal"
				data-bs-target="#rejectAuditExternal"
				disabled={disabledButton === true ? true : false}
			>
				Reject
			</button>
			<button
				className="w-100px btn btn-sm btn-primary"
				type="button"
				data-bs-toggle="modal"
				data-bs-target="#approveAuditExternal"
				disabled={disabledButton}
			>
				Approve
			</button>
		</div>
	);
};

export default NavbarApprove;
