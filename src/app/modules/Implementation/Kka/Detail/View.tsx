import React, { Dispatch, SetStateAction } from 'react';
import AccordionProcess from './proses/AccordionProcess';
import { processes } from './DummyResponse';
import FormPemeriksaan from './FormPemeriksaan';
import StickyNav from './StickyNav';
import { Form, Formik } from 'formik';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import ModalHistory from '../../../Helper/History/ModalHistory';
import ModalApproverList from '../../../Helper/ApproverList/ModalApproverList';
import ModalRejectMessage from '../../../Helper/Modal/ModalRejectMessage';

type Props = {
  kka: any;
  initialValues: {};
  setAction: (action: string) => void;
  submitHandler: (values: any) => void;
  renderFormik: (values: any) => void;
  disableSubmit: boolean;
  disableSave: boolean;
  approvalStatus: string | null;
  approvalKKAStatus: string | null;
  approvalKKAStatusName: string | null;
  historiesData: { data: History[] };
  historiesDataLoading: boolean;
  approverData: { data: Approver[] };
  approverDataLoading: boolean;
  buttonModalReff: any;
  rejectedList: number[];
  approvalValues: {}
  setModalId: any;
  modalId: number;
  handleReject: (isRejected: string, id: number, pegawaiId: string) => void;
  handleMessage: (id: number, message: string) => void;
  showMessage: any;
  idMessageEmpty: any;
  messageList: any;
  setMessageList: any;
};

const View = ({
  kka,
  initialValues,
  setAction,
  submitHandler,
  renderFormik,
  disableSubmit,
  disableSave,
  approvalStatus,
  approvalKKAStatus,
  approvalKKAStatusName,
  historiesData,
  historiesDataLoading,
  approverData,
  approverDataLoading,
  buttonModalReff,
  rejectedList,
  approvalValues,
  setModalId,
  modalId,
  handleReject,
  handleMessage,
  showMessage,
  idMessageEmpty,
  messageList,
  setMessageList,
}: Props) => {
  const isStickyBarShow = (isAuditor: boolean, approvalStatusName?: any): boolean => {
    if (isAuditor) {
      if (approvalStatusName == 'Submitted') {
        return false;
      }
    } else {
      if (approvalStatusName == 'Approved') {
        return false;
      }
    }
    return true;
  };

  return (
    <Formik initialValues={initialValues} onSubmit={(values) => submitHandler(values)} enableReinitialize={true}>
      {({ values }) => {
        renderFormik(values);
        return (
          <Form>
            <div className="container-fluid px-0">
              <div className="card">
                <FormPemeriksaan kka={kka} />
                <div className="card-body border border-1 py-3">
                  <span className="fs-6 fw-bold">Process</span>
                </div>
                <div className="card-body px-0 pt-0">
                  <div className="accordion" id="kt_accordion_1">
                    {kka?.proses?.map((process: any, index: number) => (
                      <div key={process?.prosesId}>
                        <AccordionProcess
                          indexKey={index}
                          process={process}
                          isLeader={kka.isLeader}
                          isAuditor={kka.isAuditor}
                          isApproval={kka.isApproval}
                          approvalStatus={approvalStatus}
                          approvalStatusKka={approvalKKAStatus}
                          approvalKKAStatusName={approvalKKAStatusName}
                          buttonModalReff={buttonModalReff}
                          setAction={setAction}
                          rejectedList={rejectedList}
                          approvalValues={approvalValues}
                          setModalId={setModalId}
                          handleReject={handleReject}
                          setMessageList={setMessageList}
                        />
                      </div>
                    ))}
                    {processes?.length === 0 && <p className="px-7 mb-0">No data available</p>}
                  </div>
                </div>
                <StickyNav isLeader={kka?.isLeader} isAuditor={kka?.isAuditor} approvalKKAStatusName={approvalKKAStatusName} isApproval={kka?.isApproval} setAction={setAction} disableSubmit={disableSubmit} disableSave={disableSave} />
              </div>
              <ModalHistory data={historiesData} isLoading={historiesDataLoading} />
              <ModalApproverList data={approverData} isLoading={approverDataLoading} />
              <ModalConfirmation idModal="discardModal" typeModal="discard" selectedName={kka?.judul} />
              <ModalConfirmation typeModal="submit" idModal="submitModal" menu="Audit Paper" selectedName={kka?.judul} />
              <ModalConfirmation typeModal="submit" idModal="reviseModal" menu="Audit Paper" selectedName={kka?.judul} />
              <ModalRejectMessage typeModal="submit" idModal="rejectModal" menu="Reject Message" selectedName="ini piihan" id={modalId} handleMessage={handleMessage} showMessage={showMessage} idMessageEmpty={idMessageEmpty} />
              <ModalRejectMessage typeModal="messageList" idModal='messageList' dataMessage={messageList} />
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default View;
