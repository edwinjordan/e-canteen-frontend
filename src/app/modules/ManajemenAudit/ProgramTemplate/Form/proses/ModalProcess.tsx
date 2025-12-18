import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { KTSVG } from '../../../../../../_metronic/helpers';
import CkEditor from '../../../../Helper/CkEditor/CkEditor';

type Props = {
	id: string;
	parentIds: any;
	name: string;
	data: ProcessType | null;
	handler: any;
};

const ModalProses: React.FC<Props> = ({
	id,
	parentIds,
	name,
	data,
	handler,
}) => {
	const [desk, setDesk] = useState<any>('');

	const handleDeskripsi = (e: any) => {
		setDesk(e.target.value);
	};


	const createProcessHandler = () => {
		if (!desk) {
			return Swal.fire({
				icon: 'error',
				title: 'Description cannot be empty',
			});
		}

		const formData = {} as any;
		if (parentIds) {
			formData.prosesId = parentIds.processId;
			switch (name.toLowerCase()) {
				case 'control':
					formData.resikoId = parentIds.riskId;
					break;
				case 'procedure':
					formData.resikoId = parentIds.riskId;
					formData.controlId = parentIds.controlId;
					break;
				default:
					break;
			}
		}
		formData.deskripsi = desk;
		if (data) {
			handler(data.id, formData);
		} else {
			handler(formData);
			setDesk('');
		}
	};

	useEffect(() => {
		setDesk(data?.deskripsi || '');
	}, [data]);

	return (
		<div className="modal fade" tabIndex={-1} id="modalProcess">
			<div className="modal-dialog">
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title fw-bold">
							{data ? 'Edit' : 'Add'} {name}
						</h5>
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
							{name} Detail
						</label>
						{/* <textarea
							value={desk}
							className="form-control form-control-sm"
							rows={6}
							onChange={(e: any) => {
								handleDeskripsi(e);
							}}
						></textarea> */}
						<CkEditor value={desk} limitedToolbar={true} setState={setDesk}/>
						
					</div>
					<div className="modal-footer">
						<button
							type="button"
							className="btn btn-sm btn-outline btn-outline-danger w-100px"
							data-bs-dismiss="modal"
							onClick={() => !data && setDesk('')}
						>
							Discard
						</button>
						<button
							type="button"
							className="btn btn-sm btn-primary w-100px"
							data-bs-dismiss="modal"
							onClick={createProcessHandler}
						>
							Save
						</button>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ModalProses;
