import axios from 'axios';
import React, { useContext, useState } from 'react';
import { KTSVG } from '../../../../../../_metronic/helpers';
import { ManajementAuditContext } from '../../../ManajemenAuditContext';
import {
	getBaseUrl,
	headersMultipart,
} from '../../../../Helper/services/utils';

interface Props {
	resikoId: string;
}

const ModalTambahControl: React.FC<Props> = ({ resikoId }) => {
	const [desk, setDesk] = useState<any>('');
	const handleDeskripsi = (e: any) => {
		setDesk(e.target.value);
	};

	const { setProcessCounter } = useContext(ManajementAuditContext);

	const postRisk = async () => {
		const formData = new FormData();
		formData.append('resikoId', resikoId);
		formData.append('deskripsi', desk);
		await axios({
			method: 'post',
			url: `${getBaseUrl}/audit-control-template/`,
			headers: headersMultipart,
			data: formData,
		}).then((res) => {
			setDesk('');
			setProcessCounter((prev: number) => prev + 1);
		});
	};

	return (
		<div className="modal fade" tabIndex={-1} id={`addControl-${resikoId}`}>
			<div className="modal-dialog">
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title fw-bold">Add Control</h5>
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
							onClick={postRisk}
						>
							Save
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ModalTambahControl;
