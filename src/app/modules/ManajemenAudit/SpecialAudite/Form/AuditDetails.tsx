import { ErrorMessage, Field, FieldProps } from 'formik';
import React from 'react';
import ReactDatePicker from 'react-datepicker';

type Props = {
	optionsAuditee: any;
	years: number[];
	setFieldVal: any;
};

const AuditDetails: React.FC<Props> = ({
	optionsAuditee,
	setFieldVal,
	years,
}) => {
	return (
		<div className="card position-sticky" style={{ top: 15 }}>
			<div className="card-header border-bottom border-2 d-flex justify-content-between align-items-center">
				<div className="d-flex flex-row align-items-center gap-3">
					<h4 className="card-title fw-bold">Special Audit Detail</h4>
				</div>
			</div>
			<div className="card-body">
				<div className="row">
					<div className="col-12 mb-5">
						<label
							htmlFor="tahun"
							className="form-label-sm w-100 fw-semibold"
						>
							Period
						</label>
						<Field
							name="tahun"
							className="form-select form-select-sm form-select-solid w-100 border border-1"
						>
							{({ field }: FieldProps) => (
								<ReactDatePicker
									{...field}
									className="form-control"
									selected={
										field.value
											? new Date(field.value, 0)
											: null
									}
									onChange={(date) => {
										setFieldVal(
											'tahun',
											date?.getFullYear()
										);
									}}
									showYearPicker
									isClearable
									dateFormat="yyyy"
								/>
							)}
						</Field>
						<ErrorMessage name="tahun">
							{() => (
								<span className="text-danger">Required!</span>
							)}
						</ErrorMessage>
					</div>
					<div className="col-12 mb-5">
						<label
							htmlFor="auditeId"
							className="form-label-sm w-100 fw-semibold"
						>
							Auditee
						</label>
						<Field
							name="auditeId"
							as="select"
							className="form-select form-select-sm form-select-solid w-100 border border-1"
							placeholder="Insert Audit Goals"
						>
							<option value={''}>Select Auditee</option>
							{optionsAuditee?.map(
								(audit: any, key: React.Key) => (
									<option key={key} value={audit.id}>
										{audit.name}
									</option>
								)
							)}
						</Field>
						<ErrorMessage name="auditeId">
							{() => (
								<span className="text-danger">Required!</span>
							)}
						</ErrorMessage>
					</div>
				</div>
			</div>
		</div>
	);
};

export default AuditDetails;
