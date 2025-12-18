import { Field, Form, Formik } from 'formik';
import React from 'react';
import { initialValues } from './initValues';

const FilterFormKka = () => {
	return (
		<React.Fragment>
			<Formik
				initialValues={initialValues}
				onSubmit={(values) => console.log(values)}
			>
				<Form>
					<div className="container">
						<div className="row">
							<div className="col-12 col-lg-5">
								<label
									htmlFor=""
									className="form-label form-label-sm"
								>
									No.Surat
								</label>
								<Field
									name="surat"
									as="select"
									className="form-select form-select-sm form-select-solid"
								>
									{}
									<option value="1" key={1}>
										1
									</option>
									<option value="2" key={2}>
										2
									</option>
									<option value="3" key={3}>
										3
									</option>
								</Field>
							</div>
							<div className="col-12 col-lg-5">
								<label
									htmlFor=""
									className="form-label form-label-sm"
								>
									Status
								</label>
								<Field
									name="status"
									as="select"
									className="form-select form-select-sm form-select-solid"
								>
									{}
									<option value="1" key={1}>
										Nama 1
									</option>
									<option value="2" key={2}>
										Nama 2
									</option>
									<option value="3" key={3}>
										Nama 3
									</option>
								</Field>
							</div>
							<div className="col-12 col-lg-2 pt-8">
								<button className="btn btn-sm btn-primary w-100 d-block">
									Filter
								</button>
							</div>
						</div>
					</div>
				</Form>
			</Formik>
		</React.Fragment>
	);
};

export default FilterFormKka;
