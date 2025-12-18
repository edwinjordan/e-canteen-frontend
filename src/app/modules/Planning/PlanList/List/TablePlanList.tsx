import React from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';

type Props = {
	data: Array<PkatType>;
	columns: TableColumn<PkatType>[];
	isLoading: boolean;
};

const TableDaftarRencana: React.FC<Props> = ({ columns, data, isLoading }) => {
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

	return (
		<DataTable
			columns={columns}
			data={data}
			customStyles={customStyles}
			className="min-h-250px min-w-768px"
			responsive={true}
			progressPending={isLoading}
			progressComponent={<LoaderTable />}
		/>
	);
};

export default TableDaftarRencana;
