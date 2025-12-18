import React from 'react';
import DataTable from 'react-data-table-component';
import LoaderTable from '../../Helper/LoaderComponents/LoaderTable';

type Props = {
	data: Array<AuditExternalDataList>;
	columns: Array<any>;
	isLoading: boolean;
};

const TableList: React.FC<Props> = ({ data, columns, isLoading }) => (
	<DataTable
		columns={columns}
		data={data}
		className="min-w-700px min-h-200px"
		progressPending={isLoading}
		progressComponent={<LoaderTable />}
	/>
);

export default TableList;
