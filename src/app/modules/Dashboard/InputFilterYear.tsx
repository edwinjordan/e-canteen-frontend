/* eslint-disable react/display-name */
import { forwardRef } from 'react';

const InputFilterYear = forwardRef<
	HTMLInputElement,
	React.DetailedHTMLProps<
		React.InputHTMLAttributes<HTMLInputElement>,
		HTMLInputElement
	>
>((props, ref) => (
	<label
		htmlFor={props.id}
		className="form-control form-control-lg form-control-solid form-control d-flex flex-row align-items-center border border-1 w-100 py-0 px-3"
	>
		<input id={props.id} placeholder="YYYY" ref={ref} {...props}></input>
		<i className="fi fi-bs-calendar fs-6 d-flex mt-1" />
	</label>
));

export default InputFilterYear;
