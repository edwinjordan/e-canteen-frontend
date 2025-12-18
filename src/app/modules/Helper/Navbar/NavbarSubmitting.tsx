import React from 'react';

type Props = {
	idDiscard?: string;
	idDraf?: string;
	idSubmti?: string;
	withModalDiscard?: boolean;
	setFieldValue?: any;
};

const NavbarSubmitting: React.FC<Props> = ({
	idDiscard,
	idDraf,
	idSubmti,
	withModalDiscard,
	setFieldValue,
}) => {
	return (
		<div className="position-sticky bottom-0 rounded-bottom w-100 p-5 bg-white d-flex align-items-center justify-content-end gap-4">
			{withModalDiscard ? (
				<button
					className="btn w-100px btn-sm btn-outline btn-outline-danger"
					type="button"
					data-bs-toggle="modal"
					data-bs-target={
						idDiscard ? `#${idDiscard}` : '#modalDiscard'
					}
				>
					Discard
				</button>
			) : (
				<></>
			)}
			<button
				className="btn w-100px btn-sm btn-outline btn-outline-primary"
				type="button"
				data-bs-toggle="modal"
				data-bs-target={idDiscard ? `#${idDiscard}` : '#draft'}
				onClick={() => setFieldValue('status', '0')}
			>
				Save Draft
			</button>
			<button
				className="btn w-100px btn-sm btn-primary"
				type="button"
				data-bs-toggle="modal"
				data-bs-target={idDiscard ? `#${idDiscard}` : '#submitModal'}
				onClick={() => setFieldValue('status', '0.1')}
			>
				Submit
			</button>
		</div>
	);
};

export default NavbarSubmitting;
