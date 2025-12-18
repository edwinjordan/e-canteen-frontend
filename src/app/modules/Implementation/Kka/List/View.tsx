import React from 'react';
import FilterFormKka from './FilterFormKka';
import TableKka from './TableKka';
import FooterDatatable from '../../../Helper/Pagination/FooterDatatable';

type Props = {
  setSearch: (search: string) => void;
  handleSearch: (event: React.ChangeEvent) => void;
  search: string;
  dataKka: any;
  dataKkaLoading: boolean;
  page: { lastPage: number; totalPages: number; totalData: number };
  rowsPerPage: number;
  setRowsPerPage: (rowsPerPage: number) => void;
  currentPage: number;
  setCurrentPage: (currentPage: number) => void;
};

const View: React.FC<Props> = ({ setSearch, handleSearch, search, dataKka, dataKkaLoading, page, rowsPerPage, setRowsPerPage, currentPage, setCurrentPage }) => (
  <div className={'container-fluid px-0'}>
    {/* <div className="row">
			<div className="col-12">
				<div className="card">
					<div className="card-header d-flex align-items-center">
						<div className="col-4">
							<h4>Search KKA</h4>
						</div>
					</div>
					<div className="card-body">
						<FilterFormKka />
					</div>
					<div className="card-footer"></div>
				</div>
			</div>
		</div> */}
    <div className="row mb-10">
      <div className="col-12">
        <div className="card">
          <div className="card-header d-flex align-items-center justify-content-between">
            <span className="fs-4 fw-bold my-5 my-lg-0">Audit Paper List</span>
            <div className="w-lg-25 w-100 d-flex flex-center">
              <label htmlFor="" className="form-label form-label-sm d-none d-lg-block w-100px pt-2">
                Search :
              </label>
              <input type="search" className="form-control form-control-sm form-control-solid w-100 w-lg-75" placeholder="Search..." onChange={(e) => handleSearch(e)} />
            </div>
          </div>
          <div className="card-body overflow-auto px-0 pt-0">
            <TableKka search={search} kkas={dataKka?.data?.kka} kkasLoading={dataKkaLoading} currentPage={currentPage} rowsPerPage={rowsPerPage} />
          </div>
          <div className="card-footer d-flex justify-content-between align-items-center py-3">
            <FooterDatatable currentPage={currentPage} data={dataKka?.data?.kka} lastPage={page?.totalPages} page={page} rowsPerPage={rowsPerPage} setCurrentPage={setCurrentPage} setRowsPerPage={setRowsPerPage} total={page?.totalData} />
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default View;
