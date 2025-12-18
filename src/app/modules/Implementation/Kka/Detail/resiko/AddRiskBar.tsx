import React from 'react';

interface Props {
	processId: string;
	setModalOption: any;
	createProgramRisk: (params: any) => void;
}

const AddRiskBar: React.FC<Props> = ({
	processId,
	setModalOption,
	createProgramRisk,
}) => {
	return (
		<div className="w-100 d-flex align-items-center justify-content-between px-10 mb-4">
			<span className="fs-4 fw-bold">Risk</span>
			<button
				type="button"
				className="btn btn-primary btn-icon btn-sm me-10"
				data-bs-toggle="modal"
				data-bs-target="#modalProcess"
				onClick={() =>
					setModalOption({
						id: processId,
						name: 'Risk',
						data: null,
						handler: createProgramRisk,
					})
				}
			>
				<i className="fi fi-rs-plus fs-6" />
			</button>
		</div>
	);
};

export default AddRiskBar;
