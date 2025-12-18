import React from 'react';

interface Props {
	processId: string;
	setModalOption: any;
	createProgramRisk: (params: any) => void;
	resiko: any;
}

const AddRiskBar: React.FC<Props> = ({
	processId,
	setModalOption,
	createProgramRisk,
	resiko,
}) => {
	return (
		<div className="w-100 d-flex align-items-center justify-content-between px-5 mb-4 pe-0">
			<div>
				<span className="fs-4 fw-bold">Risk</span>
				{resiko?.length === 0 && (
					<p className="text-danger">Required!</p>
				)}
			</div>
			<button
				type="button"
				className="btn btn-primary btn-icon btn-sm me-10"
				data-bs-toggle="modal"
				data-bs-target="#modalProcess"
				onClick={() =>
					setModalOption({
						id: processId,
						parentIds: { processId },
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
