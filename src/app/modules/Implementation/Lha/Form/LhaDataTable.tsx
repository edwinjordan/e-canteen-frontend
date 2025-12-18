import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
type Props = {
	data: Array<LhaAdd>;
	columns: TableColumn<LhaAdd>[];
};

const LhaDataTable: React.FC<Props> = ({ data, columns }) => {
	const customStyles = {
		headCells: {
			style: {
				fontWeight: 'bold',
				fontSize: '14px',
			},
		},
	};
	return (
		<div className="card-body p-0">
			<DataTable
				data={data}
				columns={columns}
				className="min-h-200px"
				customStyles={customStyles}
			/>
		</div>
	);
};

export default LhaDataTable;
