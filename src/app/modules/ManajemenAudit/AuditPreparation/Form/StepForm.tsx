import React from 'react';

interface Props {
	onStep: number;
	setOnStep: (step: number) => void;
}

const StepForm: React.FC<Props> = ({ onStep, setOnStep }) => {
	return (
		<div className="w-lg-75 w-100 d-flex justify-content-around align-items-center">
			<button
				className="text-start bg-transparent border-0 w-25 d-flex flex-row justify-content-center gap-3 align-items-center"
				onClick={() => onStep > 1 && setOnStep(1)}
				disabled={onStep <= 1 ? true : false}
			>
				<span className="badge badge-primary p-3">
					<i className="fi fi-rs-search d-flex fw-bold text-white fs-6" />
				</span>
				<span>
					<p className="p-0 m-0 fw-semibold text-body">Assessment</p>
					<small className="p-0 m-0 text-gray-500">First Step</small>
				</span>
			</button>
			<div
				className="border border-1 border-primary px-0 mx-0"
				style={{ width: '10%', height: 0 }}
			></div>
			<button
				className={`text-start bg-transparent border-0 w-25 d-flex flex-row justify-content-center gap-3 align-items-center
                                    ${
										onStep >= 2
											? ' opacity-100'
											: 'opacity-50'
									}`}
				onClick={() => onStep > 2 && setOnStep(2)}
				disabled={onStep <= 2 ? true : false}
			>
				<span className="badge badge-primary p-3">
					<i className="fi fi-rs-user d-flex text-white fs-6" />
				</span>
				<span>
					<p className="p-0 m-0 fw-semibold text-body">Auditor</p>
					<small className="p-0 m-0 text-gray-500">Second Step</small>
				</span>
			</button>
			<div
				className={`border border-1 border-primary px-0 mx-0 opacity-50
                                ${onStep >= 2 ? ' opacity-100' : 'opacity-50'}`}
				style={{ width: '10%', height: 0 }}
			></div>
			<button
				className={`text-start bg-transparent border-0 w-25 d-flex flex-row justify-content-center gap-3 align-items-center
                                // ${
									onStep >= 3 ? ' opacity-100' : 'opacity-50'
								}`}
				onClick={() => setOnStep(3)}
				disabled={onStep <= 3 ? true : false}
			>
				<span className="badge badge-primary p-3">
					<i className="fi fi-rs-clipboard-list d-flex fw-bold text-white fs-6" />
				</span>
				<span>
					<p className="p-0 m-0 fw-semibold text-body">
						Program Audit
					</p>
					<small className="p-0 m-0 text-gray-500">Third Step</small>
				</span>
			</button>
		</div>
	);
};

export default StepForm;
