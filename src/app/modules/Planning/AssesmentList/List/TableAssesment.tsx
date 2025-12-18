import React from 'react';

import DataTable from 'react-data-table-component';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';
import NoData from '../../../Helper/404/NoData';

type Props = {
	data: any;
	isLoading: boolean;
	columns: any;
};

const TableAssesment: React.FC<Props> = ({ data, isLoading, columns }) => {
	const customStyles = {
		headCells: {
			style: {
				// color: '#202124',
				fontSize: '14px',
				fontWeight: '600',
				borderBottom: '1px solid #eee',
			},
		},
		rows: {
			style: { outline: '1px solid #fff' },
		},
		cells: {
			style: {
				borderBottom: '1px solid #eee',
			},
		},
	};

	if (!data && !isLoading) return <NoData />;

	return (
		<>
			<div className="card-body min-h-300px p-0 overflow-auto">
				<DataTable
					columns={columns}
					data={data}
					customStyles={customStyles}
					responsive={true}
					className="min-h-200px min-w-750px"
					pagination={false}
					progressPending={isLoading}
					progressComponent={<LoaderTable />}
					highlightOnHover
					pointerOnHover
				/>
			</div>
		</>
	);
};

export default TableAssesment;
