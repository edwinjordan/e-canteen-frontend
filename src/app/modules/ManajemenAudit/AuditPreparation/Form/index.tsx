import React, { useState } from 'react';
import FormFirst from './FormFirst';
import FormSecond from './FormSecond';
import FormThird from './FormThird';
import StepForm from './StepForm';

const ViewAuditPreparation = () => {
	const [onStep, setOnStep] = useState<number>(1);

	function renderSwitch(step: number) {
		switch (step) {
			case 1:
				return <FormFirst setOnStep={setOnStep} />;
			case 2:
				return <FormSecond setOnStep={setOnStep} />;
			case 3:
				return <FormThird setOnStep={setOnStep} />;
		}
	}

	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card ">
						<div className="card-header d-flex align-items-center">
							<h4>Audit Preparation</h4>
						</div>
						<div className="card-body d-flex justify-content-center gap-0 px-0">
							<StepForm onStep={onStep} setOnStep={setOnStep} />
						</div>
						<div className="card-body px-0">
							{renderSwitch(onStep)}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ViewAuditPreparation;
