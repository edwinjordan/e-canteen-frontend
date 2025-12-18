import React, { useState } from 'react';
import AddRiskBar from '../resiko/AddRiskBar';
import AccordionRisk from '../resiko/AccordionRisk';
import { isEncoded } from '../../../../Helper/CkEditor/CheckIsEncode';
import { Base64 } from 'js-base64';

interface Props {
  process: ProcessType;
  preparation?: any;
  indexKey: number;
  isLeader?: boolean;
  isAuditor?: boolean;
  isApproval?: boolean;
  approvalStatus?: string | null;
  approvalStatusKka: any;
  approvalKKAStatusName: any;
  setAction: (action: string) => void;
  rejectedList: number[]
  approvalValues: {}
  setModalId: number
  buttonModalReff: any;
  handleReject: (isRejected: string, id: number, pegawaiId: string) => void
  setMessageList: any
}

const AccordionProcess: React.FC<Props> = ({
  process,
  indexKey,
  isLeader = false,
  isAuditor = false,
  isApproval = false,
  approvalStatus,
  approvalStatusKka,
  approvalKKAStatusName,
  setAction,
  rejectedList,
  approvalValues,
  setModalId,
  buttonModalReff,
  handleReject,
  setMessageList
}) => {
  return (
    <>
      <div className="accordion-item rounded-0">
        <h2 className="accordion-header d-flex" id={`proses_header_${process?.prosesId}`}>
          <button
            className="w-100 accordion-button collapsed btn py-3 pe-5 btn-sm rounded-0"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target={`#proses_body_${process?.prosesId}`}
            aria-expanded="false"
            aria-controls={`proses_body_${process?.prosesId}`}
          >
            <div className="d-flex justify-content-between w-100">
              <div className="pe-5">{indexKey + 1}. </div>
              <div className="w-100">
                <div className="row pb-5">
                  <div
                    className="col-12"
                    dangerouslySetInnerHTML={
                      isEncoded(`${process?.deskripsi}`) ?
                        { __html: Base64.decode(`${process?.deskripsi}`) } :
                        { __html: `${process?.deskripsi}` }
                    }
                  >
                  </div>
                </div>
                <div className="row fw-semibold">
                  <div className="col-lg-4 col-10 d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center gap-2">
                      <label className="form-label-sm text-muted">Auditor</label>
                      <div>{process?.pegawaiName}</div>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                      <label className="form-label-sm text-muted">Auditee</label>
                      <div>{process?.auditeName}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </button>
        </h2>
        <div id={`proses_body_${process?.prosesId}`} className="accordion-collapse collapse show pe-0 pb-0" aria-labelledby={`proses_header_${process?.prosesId}`} data-bs-parent="#kt_accordion_1">
          <div className="accordion-body py-4 px-10 pe-0">
            <div className="w-100 d-flex align-items-center justify-content-between mb-4 pe-13">
              <span className="fs-4 fw-bold">Risk</span>
            </div>
            <div className="accordion mt-0" id={`proses-${process?.prosesId}`}>
              {process?.resiko?.map((risk: any, index: number) => {
                return (
                  <AccordionRisk
                    key={index}
                    risk={risk}
                    indexRisk={index}
                    isLeader={isLeader}
                    isAuditor={isAuditor}
                    isApproval={isApproval}
                    approvalStatus={approvalStatus}
                    approvalKKAStatus={approvalStatusKka}
                    approvalKKAStatusName={approvalKKAStatusName}
                    pegawaiId={process.pegawaiId as string}
                    setAction={setAction}
                    buttonModalReff={buttonModalReff}
                    rejectedList={rejectedList}
                    approvalValues={approvalValues}
                    setModalId={setModalId}
                    handleReject={handleReject}
                    setMessageList={setMessageList}
                  />
                );
              })}
              {process?.resiko?.length === 0 && <p className="px-7 mb-0">No data available</p>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AccordionProcess;
