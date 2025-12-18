import axios from 'axios';
import React, { useState } from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';

type Props = {
	columns: TableColumn<ReviewAuditPreparation>[];
	dataReviewPreparation: ReviewAuditPreparation[];
	isLoading: boolean;
};

const customStyles = {
	headCells: {
		style: {
			fontSize: '14px',
			fontWeight: '600',
		},
	},
};

const TableReviewPreparation: React.FC<Props> = ({
	columns,
	dataReviewPreparation,
	isLoading,
}) => {
	return (
		<DataTable
			columns={columns}
			data={dataReviewPreparation}
			customStyles={customStyles}
			progressPending={isLoading}
			responsive
			progressComponent={<LoaderTable />}
			className="min-h-200px"
		/>
	);
};

export default TableReviewPreparation;
