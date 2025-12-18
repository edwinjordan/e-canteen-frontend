import axios from 'axios';
import React, { useContext, useState } from 'react';
import { KTSVG } from '../../../../../../_metronic/helpers';
import { ManajementAuditContext } from '../../../ManajemenAuditContext';
import { PropsControl } from '../InitValues';
import { getBaseUrl, headersDefault } from '../../../../Helper/services/utils';

const ModalEditControl: React.FC<PropsControl> = ({ controlId, data }) => {
	const [desk, setDesk] = useState<string>(data?.deskripsi);
	const handleDeskripsi = (e: any) => {
		setDesk(e.target.value);
	};

	const { setProcessCounter } = useContext(ManajementAuditContext);

	const editHandler = async (id: string) => {
		const formData = new FormData();
		formData.append('controlId', controlId);
		formData.append('deskripsi', desk);
		await axios({
			method: 'POST',
			url: `${getBaseUrl()}/audit-control-template/${id}`,
			headers: headersDefault,
			data: formData,
		}).then((res) => {
			setProcessCounter((prev: number) => prev + 1);
		});
	};

	return (
		<div className="modal fade" tabIndex={-1} id={controlId}>
			<div className="modal-dialog">
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title fw-bold">Edit Control</h5>
						<div
							className="btn btn-icon btn-sm btn-active-light-primary ms-2"
							data-bs-dismiss="modal"
							aria-label="Close"
						>
							<KTSVG
								path="/media/icons/duotune/arrows/arr061.svg"
								className="svg-icon svg-icon-2x"
							/>
						</div>
					</div>
					<div className="modal-body">
						<label htmlFor="form-label form-label-sm">
							Process Detail
						</label>
						<textarea
							value={desk}
							className="form-control form-control-sm"
							rows={6}
							onChange={(e: any) => {
								handleDeskripsi(e);
							}}
						></textarea>
					</div>
					<div className="modal-footer">
						<button
							type="button"
							className="btn btn-sm btn-outline btn-outline-danger w-100px"
							data-bs-dismiss="modal"
						>
							Discard
						</button>
						<button
							type="button"
							className="btn btn-sm btn-primary w-100px"
							data-bs-dismiss="modal"
							onClick={() => editHandler(controlId)}
						>
							Save
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ModalEditControl;
