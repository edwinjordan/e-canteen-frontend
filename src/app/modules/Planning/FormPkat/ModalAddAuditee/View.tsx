import React from 'react';
import { Link } from 'react-router-dom';
import TableAssessment from './TableAssessment';
import { TableColumn } from 'react-data-table-component';

type Props = {
  handlerSearch: (pencarian: string) => void;
  data: PlanningAssessementType[];
  column: TableColumn<PlanningAssessementType>[];
  isLoading: boolean;
  values: any
  setFieldValue: any
};

const View: React.FC<Props> = ({ handlerSearch, column, data, isLoading, values, setFieldValue }) => (
  <div className="container-fluid px-0">
    <div className="row">
      <div className="col-12">
        <div className="card rounded-start-0">
          <TableAssessment column={column} data={data} handleSearch={handlerSearch} isLoading={isLoading} values={values} setFieldValue={setFieldValue}/>
        </div>
      </div>
    </div>
  </div>
);

export default View;
