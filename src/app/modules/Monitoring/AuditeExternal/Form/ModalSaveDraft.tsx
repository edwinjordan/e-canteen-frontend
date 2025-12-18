import React from 'react';
import { KTSVG } from '../../../../../_metronic/helpers';

type Props = {
	formValues?: any;
	replace?: (index: number, data: any) => void;
	currentIndex?: number;
	setFieldValue?: (fieldName: string, value: any) => void;
	onSaveDraft: (params: any) => void;
};

const ModalSafeDraft = ({
	formValues,
	replace,
	currentIndex,
	setFieldValue,
	onSaveDraft,
}: Props) => {
	return (
		<div className="modal fade" tabIndex={-1} id="draftModal">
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
						<h4>Save as Draft?</h4>
						<p>Are you sure want to save as draft?</p>
						<div className="w-100 d-flex gap-5">
							<button
								type="button"
								className="btn btn-sm btn-outline btn-outline-primary w-50"
								data-bs-dismiss="modal"
							>
								Discard
							</button>
							<button
								type="button"
								className="btn btn-sm btn-primary w-50 text-white p-0 "
								data-bs-dismiss="modal"
								onClick={() =>
									onSaveDraft({
										formValues,
										replace,
										currentIndex,
										setFieldValue,
									})
								}
							>
								Save
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ModalSafeDraft;
