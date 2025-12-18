import dayjs from 'dayjs';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

type Props = {
  kka: Kka;
};

const FormPemeriksaan: React.FC<Props> = ({ kka }) => {
  const navigateTo = useNavigate();
  const year1 = dayjs(kka.auditStart).format('YYYY');
  const year2 = dayjs(kka.auditEnd).format('YYYY');
  const month1 = dayjs(kka.auditStart).format('MMM');
  const month2 = dayjs(kka.auditEnd).format('MMM');
  let dateRange = '-';
  if (year1 === year2) {
    dateRange = month1 === month2 ? `${dayjs(kka.auditStart).format('DD')} - ${dayjs(kka.auditEnd).format('DD MMM YYYY')}` : `${dayjs(kka.auditStart).format('DD MMM')} - ${dayjs(kka.auditEnd).format('DD MMM YYYY')}`;
  } else {
    dateRange = `${dayjs(kka.auditStart).format('MMM YYYY')} - ${dayjs(kka.auditEnd).format('MMM YYYY')}`;
  }
  return (
    <>
      <div className="card-header d-flex align-items-center px-5">
        <h4>
          <button onClick={() => navigateTo(-1)} type="button" className="btn btn-icon btn-sm btn-outline btn-outline-primary me-5">
            <i className="bi bi-chevron-left fs-6" />
          </button>
          Examination Detail
        </h4>
        <h4 className={`badge badge-light h-30px ${kka?.approvalKkaStatusName === 'Rejected' ? 'badge-light-danger' : 'badge-light-success'}`}>{kka?.approvalKkaStatusName}</h4>
      </div>
      <div className="card-body pt-0 px-3 pb-3">
        <div className="row">
          <div className="col-lg-3 d-flex flex-column flex-center border border-1 h-100px">
            <h4 className="text-muted">No.SP</h4>
            <p className="text-info fw-bold">{kka?.auditSt}</p>
          </div>
          <div className="col-lg-3 d-flex flex-column flex-center border border-1 h-100px">
            <h4 className="text-muted">Assignment Name</h4>
            <p className="text-info fw-bold">{kka?.judul}</p>
          </div>
          <div className="col-lg-3 d-flex flex-column flex-center border border-1 h-100px">
            <h4 className="text-muted">Division Name</h4>
            <p className="text-info fw-bold">{kka?.auditeName}</p>
          </div>
          <div className="col-lg-3 d-flex flex-column flex-center border border-1 h-100px">
            <h4 className="text-muted">Audit Period</h4>
            <p className="text-info fw-bold">{dateRange}</p>
          </div>
        </div>
        <div className="row px-5">
          <div className="col-lg-12 my-3 pt-5">
            <label className="form-label form-label-sm fw-bold text-muted">Audit Goals</label>
            <p className="fw-semibold" style={{ textAlign: 'justify' }}>
              <CkEditor isDisable={true} fitContent={true} value={kka.tujuan ? kka.tujuan : ''} />
            </p>
          </div>
          <div className="col-lg-6 my-3">
            <label className="form-label form-label-sm fw-bold text-muted">Preliminary</label>
            <p className="fw-semibold" style={{ textAlign: 'justify' }}>
              <CkEditor isDisable={true} fitContent={true} fieldName={`goals`} value={kka.pendahuluan ? kka.pendahuluan : ''} />
            </p>
          </div>
          <div className="col-lg-6 my-3">
            <label className="form-label form-label-sm fw-bold text-muted">Criteria</label>
            <p className="fw-semibold" style={{ textAlign: 'justify' }}>
              <CkEditor isDisable={true} fitContent={true} fieldName={`goals`} value={kka.kriteria ? kka.kriteria : ''} />
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default FormPemeriksaan;
