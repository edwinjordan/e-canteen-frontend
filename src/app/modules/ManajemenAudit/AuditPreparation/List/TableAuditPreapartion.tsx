import React from 'react';
import DataTable from 'react-data-table-component';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';

type Props = {
	data: Array<AuditPreparationLists>;
	isLoading: boolean;
	columns: any;
};

const customStyles = {
	headCells: {
		style: {
			fontSize: '14px',
			fontWeight: '600',
		},
	},
};

const TableAuditPreapartion: React.FC<Props> = ({
	data,
	isLoading,
	columns,
}) => {
	return (
		<DataTable
			columns={columns}
			data={data}
			customStyles={customStyles}
			className="min-h-200px"
			progressComponent={<LoaderTable />}
			progressPending={isLoading}
			highlightOnHover={true}
		/>
	);
};

export default TableAuditPreapartion;
