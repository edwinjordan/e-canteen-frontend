import Select from 'react-select';

type Props = {
	field: any;
	form: any;
	options: any;
	isMulti: boolean;
	placeholder: string;
};

const Combobox = ({ field, form, options, isMulti, placeholder }: Props) => {
	const stylesReactSelect = {
		option: (provided: any, state: any) => ({
			...provided,
			padding: 5,
			border: 'none',
		}),
		control: (styles: any) => ({
			...styles,
			backgroundColor: '#FAFAFA',
			border: 'none',
			padding: '0px',
			margin: '0px',
			minHeight: '20px',
		}),
	};

	function onChange(option: any) {
		form.setFieldValue(
			field.name,
			option ? option.map((item: any) => item.value) : []
		);
	}

	const getValue = () => {
		if (options) {
			return isMulti
				? options.filter(
						(option: any) =>
							typeof field?.value != 'undefined' &&
							field.value.indexOf(option.value) >= 0
				  )
				: options.find((option: any) => option.value === field.value);
		} else {
			return isMulti ? [] : '';
		}
	};

	if (!isMulti) {
		return (
			<Select
				options={options}
				name={field.name}
				value={
					options
						? options.find(
								(option: any) => option.value === field.value
						  )
						: ''
				}
				onChange={(option) => {
					form.setFieldValue(field.name, option.value);
					const toField = field.name.replace(
						'jenisKegiatanId',
						'auditTypes'
					);
				}}
				onBlur={field.onBlur}
				placeholder={placeholder}
				styles={stylesReactSelect}
			/>
		);
	} else {
		return (
			<Select
				// className="react-select-container"
				// classNamePrefix="react-select"
				name={field.name}
				value={getValue()}
				onChange={onChange}
				options={options}
				isMulti={true}
				placeholder={placeholder}
				styles={stylesReactSelect}
				// isOptionDisabled={}
			/>
		);
	}
};

export default Combobox;
