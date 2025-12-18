import React, { Dispatch, SetStateAction } from 'react';
import DataTable, { TableColumn } from 'react-data-table-component';
import ExpandedTableComponent from './ExpandedTableComponent';
import CardSelected from './CardSelected';
import { usePerencanaan } from '../../PerencanaanContext';
import LoaderTable from '../../../Helper/LoaderComponents/LoaderTable';

const customStyles = {
  headRow: {
    style: {
      fontSize: '14px',
      fontWeight: '600',
    },
  },
  rows: {
    style: {
      outline: '1px solid #eee',
    },
  },
};

type Props = {
  data: PlanningAssessementType[];
  column: TableColumn<PlanningAssessementType>[];
  isLoading: boolean;
  handleSearch: (pencarian: string) => void;
  values: any
  setFieldValue: any
};

const TableAssessment: React.FC<Props> = ({ data, column, isLoading, handleSearch, values, setFieldValue }) => {
  const { auditPlan, setAuditPlan } = usePerencanaan();
  return (
    <div className="postion-absolute">
      <div className="card-header d-flex align-items-center">
        <div className="col-lg-5 col-12 my-3 my-lg-0">
          <h3 className="fw-bold">Select Auditee From Assestment List</h3>
        </div>
        <div className="col-lg-5 col-10 d-flex mb-lg-0 mb-3 justify-content-lg-end align-items-center gap-4">
          <label className="form-label-sm d-lg-block d-none">Search : </label>
          <input type="search" className="form-control form-control-sm form-control-solid w-100 w-lg-50" placeholder="Search.." onChange={(e) => handleSearch(e.target.value)} />
        </div>
        <div className="col-lg-2 col-2 btn btn-icon btn-sm btn-active-light-primary ms-2" data-bs-dismiss="modal" aria-label="Close">
          <i className="fi fi-rs-cross fs-6" />
        </div>
      </div>
      <div className="card-body py-0 px-0 ">
        <DataTable
          columns={column}
          data={data}
          customStyles={customStyles}
          progressPending={isLoading}
          progressComponent={<LoaderTable />}
          responsive={true}
          expandableRows
          expandableRowsComponent={(row: any) => <ExpandedTableComponent data={row} />}
          expandOnRowClicked
          // highlightOnHover
        />
      </div>
      <div className="card-footer"></div>
      <CardSelected values={values} setFieldValue={setFieldValue}/>
    </div>
  );
};

export default TableAssessment;
