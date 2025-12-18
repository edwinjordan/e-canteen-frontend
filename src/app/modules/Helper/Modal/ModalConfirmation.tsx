import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

type Props = {
	menu?: string;
	middle?: string;
	idModal?: string;
	typeModal?: string;
	selectedName?: string;
	handlerDelete?: any;
	handlerApprove?: any;
	handlerReject?: any;
	idItem?: string;
	textArea?: boolean;
	handlerGenerate?: any;
};

const ModalConfirmation: React.FC<Props> = ({
	menu,
	idModal,
	middle,
	typeModal,
	selectedName,
	handlerDelete,
	handlerApprove,
	handlerReject,
	idItem,
	textArea,
	handlerGenerate,
}) => {
	const navigateTo = useNavigate();
	const [message, setMessage] = useState<string>('');
	if (typeModal === undefined) {
		return (
			<div
				className="modal fade-scale"
				tabIndex={-2}
				id={idModal ? idModal : 'submitModal'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="fi fi-rr-info fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								Confirmation {menu}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
							<h4 className="text-capitalize">
								{typeModal ? typeModal : 'Process'} your change?
							</h4>
							<p>
								<span>This action cannot be undo</span>
								<span className="ps-1">
									{typeModal ? typeModal : 'Process'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'this data'}
								</span>
							</p>
							<div className="w-100 d-flex gap-5">
								<button
									type="button"
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="submit"
									className="btn btn-sm  w-50 text-white p-0 btn-primary"
									data-bs-dismiss="modal"
								>
									<span className="text-capitalize">
										{typeModal ? typeModal : 'Send'}
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	} else if (typeModal === 'delete') {
		return (
			<div
				className="modal fade"
				tabIndex={-2}
				id={idModal ? idModal : 'submitModal'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="fi fi-rr-info fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								Confirmation {menu}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
							<h4 className="text-capitalize">
								{typeModal ? typeModal : 'Delete'} your Data?
							</h4>
							<p>
								<span>Are you sure to</span>
								<span className="ps-1">
									{typeModal ? typeModal : 'Delete'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'data'}
								</span>
							</p>
							<div className="w-100 d-flex gap-5">
								<button
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="button"
									onClick={() => {
										handlerDelete();
									}}
									className="btn btn-sm btn-danger  w-50 text-white p-0"
									data-bs-dismiss="modal"
								>
									<span className="text-capitalize">
										{typeModal ? typeModal : 'Delete'}
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	} else if (typeModal === 'approve') {
		return (
			<div
				className="modal fade"
				tabIndex={-2}
				id={idModal ? idModal : 'submitModal'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="fi fi-rr-interrogation text-warning fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								Confirmation {menu}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
							<h4 className="text-capitalize">
								{menu
									? `Approve ${menu} data `
									: 'Approve this data '}
							</h4>
							<p>
								<span>Are you sure to</span>
								<span className="ps-1">
									{typeModal ? typeModal : 'Approve'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'data'}?
								</span>
							</p>
							<div className="w-100 d-flex gap-5">
								<button
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="button"
									onClick={() => {
										handlerApprove();
									}}
									className="btn btn-sm btn-primary w-50 text-white p-0"
									data-bs-dismiss="modal"
								>
									<span className="text-capitalize">
										{typeModal ? typeModal : 'Delete'}
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	} else if (typeModal === 'reject') {
		return (
			<div
				className="modal fade"
				tabIndex={-2}
				id={idModal ? idModal : 'submitModal'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="fi fi-rr-exclamation text-danger fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								Reject Data
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body d-flex flex-column justify-content-between">
							<h4 className="text-center mb-5">
								{menu ? (
									<>
										<span className="text-danger">
											Reject
										</span>{' '}
										{menu} data
									</>
								) : (
									<>
										<span className="text-danger">
											Reject
										</span>{' '}
										data
									</>
								)}{' '}
								!
							</h4>
							<p>
								<span>Are you sure to</span>
								<span className="ps-1">
									{typeModal ? typeModal : 'Approve'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'data'}
								</span>{' '}
								?
							</p>
							{textArea ? (
								<>
									{message === '' && (
										<label
											htmlFor="rejectReason"
											className="text-danger fs-8"
										>
											*required
										</label>
									)}
									<textarea
										className="form-control form-control-solid form-control-sm w-100 mb-5"
										rows={7}
										placeholder="Fill in the reason"
										name="rejectReason"
										onChange={(e) =>
											setMessage(e.target.value)
										}
									/>
								</>
							) : (
								<></>
							)}
							<div className="w-100 d-flex gap-3">
								<button
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="button"
									onClick={() => {
										handlerReject(message);
									}}
									className="btn btn-sm btn-danger w-50 text-white p-0"
									data-bs-dismiss="modal"
									disabled={message === ''}
								>
									<span className="text-capitalize">
										{typeModal ? typeModal : 'Reject'}
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	} else if (typeModal === 'discard') {
		return (
			<div
				className="modal fade"
				tabIndex={-2}
				id={idModal ? idModal : 'modalDiscard'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="fi fi-rr-info fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								Discard {menu}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
							<h4 className="text-capitalize">
								{menu ? menu : 'Discard from this data '}?
							</h4>
							<p>
								<span>Are you sure to</span>
								<span className="ps-1">
									{typeModal
										? typeModal
										: 'unsaved your change?'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'data'}
								</span>
							</p>
							<div className="w-100 d-flex gap-5">
								<button
									type="button"
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="button"
									onClick={() => {
										navigateTo(-1);
									}}
									className="btn btn-sm btn-danger  w-50 text-white p-0"
									data-bs-dismiss="modal"
								>
									<span className="text-capitalize">
										{typeModal ? typeModal : 'Discard'}
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	} else if (typeModal === 'draft') {
		return (
			<div
				className="modal fade"
				tabIndex={-2}
				id={idModal ? idModal : 'draft'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="fi fi-rr-info fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								Confirmation {menu}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
							<h4 className="text-capitalize">
								{menu ? menu : 'Saving to draft'}?
							</h4>
							<p>
								<span>Are you sure to</span>
								<span className="ps-1">
									{typeModal
										? `Save ${typeModal}`
										: ' your change?'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'this data'}
								</span>
							</p>
							<div className="w-100 d-flex gap-5">
								<button
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="submit"
									className="btn btn-sm btn-primary  w-50 text-white p-0"
									data-bs-dismiss="modal"
								>
									<span className="text-capitalize">
										{typeModal
											? `Save ${typeModal}`
											: 'Save Draft'}
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	} else if (typeModal === 'submit') {
		return (
			<div
				className="modal fade"
				tabIndex={-2}
				id={idModal ? idModal : 'draft'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="fi fi-rr-info fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								Confirmation {menu}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
							<h4 className="text-capitalize">
								{menu ? `Submit ${menu}` : 'Saving to draft'}?
							</h4>
							<p>
								<span>Are you sure to</span>
								<span className="ps-1">
									{typeModal ? `save` : ' your change?'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'this data'}
								</span>
							</p>
							<div className="w-100 d-flex gap-5">
								<button
									type="button"
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="submit"
									className="btn btn-sm btn-primary  w-50 text-white p-0"
									data-bs-dismiss="modal"
								>
									<span className="text-capitalize">
										{typeModal}
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	} else if (typeModal === 'kkasubmit') {
		return (
			<div
				className="modal fade"
				tabIndex={-2}
				id={idModal ? idModal : 'draft'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="fi fi-rr-info fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								{menu}
								{/* Confirmation Diganti Karena Kebutuhan KKA */}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
							<h4 className="text-capitalize">
								{/* {menu ? menu : 'Saving to draft'} */}
								{middle}
							</h4>
							<p>
								<span>
									You can still adjust this data after saving
								</span>
								<span className="ps-1">
									{typeModal ? `save` : ' your change?'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'this data'}
								</span>
							</p>
							<div className="w-100 d-flex gap-5">
								<button
									type="button"
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="submit"
									className="btn btn-sm btn-primary  w-50 text-white p-0"
									data-bs-dismiss="modal"
								>
									<span className="text-capitalize">
										{/* {typeModal} */} Submit
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	} else if (typeModal === 'generate') {
		return (
			<div
				className="modal fade"
				tabIndex={-2}
				id={idModal ? idModal : 'submitModal'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="bi bi-question-circle-fill text-warning fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								Confirmation {menu}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
							<h4 className="text-capitalize">
								{menu
									? `Generate ${menu} data `
									: 'Generate this data '}
							</h4>
							<p>
								<span>Are you sure to</span>
								<span className="ps-1">
									{typeModal ? typeModal : 'Generate'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'data'}?
								</span>
							</p>
							<div className="w-100 d-flex gap-5">
								<button
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="button"
									onClick={() => {
										handlerGenerate();
									}}
									className="btn btn-sm btn-primary w-50 text-white p-0"
									data-bs-dismiss="modal"
								>
									<span className="text-capitalize">
										{typeModal ? typeModal : 'Generate'}
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	} else {
		return (
			<div
				className="modal fade"
				tabIndex={-2}
				id={idModal ? idModal : 'submitModal'}
				style={{ zIndex: '9999!important' }}
			>
				<div className="modal-dialog modal-dialog-centered w-400px">
					<div className="modal-content">
						<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
							<i className="fi fi-rr-info fs-6" />
							<h5 className="modal-title fw-bold pt-1">
								Confirmation {menu}
							</h5>
							<div
								className="btn btn-icon btn-sm btn-active-light-primary ms-2"
								data-bs-dismiss="modal"
								aria-label="Close"
							>
								<i className="fi fi-rs-cross fs-6" />
							</div>
						</div>
						<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
							<h4 className="text-capitalize">
								{typeModal ? typeModal : 'Process'} your change?
							</h4>
							<p>
								<span>Are you sure to</span>
								<span className="ps-1">
									{typeModal ? typeModal : 'Process'}
								</span>
								<span className="ps-1 fw-semibold text-primary">
									{selectedName ? selectedName : 'data'}
								</span>
							</p>
							<div className="w-100 d-flex gap-5">
								<button
									type="button"
									onClick={() => handlerApprove()}
									className="btn btn-sm btn-outline btn-outline-primary w-50"
									data-bs-dismiss="modal"
								>
									Cancel
								</button>
								<button
									type="submit"
									className="btn btn-sm  w-50 text-white p-0 btn-primary"
									data-bs-dismiss="modal"
								>
									<span className="text-capitalize">
										{typeModal ? typeModal : 'Approve'}
									</span>
								</button>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	}
};

export default ModalConfirmation;
