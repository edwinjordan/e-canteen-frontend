import React, { useEffect, useState } from 'react';
// eslint-disable-next-line import/default
import Chart from 'react-apexcharts';
import Select from 'react-select';
import { IChartState, getDefaultOptionsForBarChart } from './useDashboard';

type Props = {
	dataValues: IChartState;
	headerTitle: string;
	date: string;
	width?: string;
	initialValue?: string; // Add a prop for initial value
	dataFilters?: Array<{ id: string; name: string }>;
	handlerFilter: (arr: string[]) => void;
};

const CardBar: React.FC<Props> = ({
	dataValues,
	headerTitle,
	date,
	width,
	dataFilters,
	handlerFilter,
}) => {
	const options: Array<{
		[x: string]: string;
		value: string;
		label: string;
	}> = (dataFilters || []).map((item) => {
		return {
			value: item.id,
			label: item.name,
		};
	});

	const [selectedValue, setSelectedValue] = useState<string[] | null>(null);

	useEffect(() => {
		if (selectedValue !== null) {
			handlerFilter(selectedValue);
		}
	}, [selectedValue]);

	return (
		<div className="card mb-5 shadow">
			<div className="card-header row justify-content-between border-0 pt-5">
				<div className="col">
					<h3 className=" fw-bolder fs-3">{headerTitle}</h3>
					<h6 className=" text-muted fw-semibold">{date}</h6>
				</div>
				{/* <div className="col"> */}
				<Select
					options={options}
					className="w-auto min-w-25 mw-75"
					isMulti={true}
					value={options?.filter((option) =>
						selectedValue?.includes(option.value)
					)}
					menuPosition="fixed"
					onChange={(selectedOptions) => {
						setSelectedValue(
							selectedOptions.map((option) => option.value)
						);
					}}
				/>
				{/* </div> */}
			</div>
			<div className="card-body d-flex flex-center flex-column">
				<Chart
					type="bar"
					width={width ? width : '140%'}
					height="300px"
					options={getDefaultOptionsForBarChart(
						dataValues.categories
					)}
					series={dataValues.series}
				/>
			</div>
		</div>
	);
};

export default CardBar;
