import React from 'react';

import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';

type Props = {
	columns: TableColumn<AuditTemplateListType>[];
	programs: any;
	programsLoading: boolean;
};

const customStyles = {
	headCells: {
		style: {
			fontSize: '14px',
			fontWeight: '600',
		},
	},
};

const TableAuditTemplate: React.FC<Props> = ({
	columns,
	programs,
	programsLoading,
}) => {
	return (
		<div className="card">
			<div className="card-body p-0">
				<DataTable
					columns={columns}
					data={programs?.data}
					customStyles={customStyles}
					responsive
					className="min-h-175px"
					progressPending={programsLoading}
					progressComponent={<LoaderTable />}
				/>
			</div>
		</div>
	);
};

export default TableAuditTemplate;
