import React from 'react';
import { KTSVG } from '../../../../../_metronic/helpers';

type Props = {
	handleDiscard: () => void;
};

const ModalCancel = ({ handleDiscard }: Props) => {
	return (
		<div className="modal fade" tabIndex={-1} id="cancelModal">
			<div className="modal-dialog modal-dialog-centered w-400px">
				<div className="modal-content">
					<div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
						<KTSVG
							path="/media/icons/duotune/general/gen045.svg"
							className="svg-icon svg-icon-2x svg-icon-dark"
						/>
						<h5 className="modal-title fw-bold pt-1">
							Confirmation
						</h5>
						<div
							className="btn btn-icon btn-sm btn-active-light-primary ms-2"
							data-bs-dismiss="modal"
							aria-label="Close"
						>
							<KTSVG
								path="/media/icons/duotune/arrows/arr061.svg"
								className="svg-icon svg-icon-2x "
							/>
						</div>
					</div>
					<div className="modal-body h-200px text-center d-flex flex-column align-items-center justify-content-between">
						<h4>Discard your change?</h4>
						<p>Are you sure want to discard all changes?</p>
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
								className="btn btn-sm btn-primary w-50 text-white p-0 "
								data-bs-dismiss="modal"
								onClick={handleDiscard}
							>
								Discard
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ModalCancel;
