import { Field } from 'formik';
import React from 'react';
import { Link } from 'react-router-dom';
import { TabList, TabPanel, Tabs } from 'react-tabs';
import './index.scss';
import kkaApi from '../../../../Helper/services/api/kkaApi';
import { useQuery } from 'react-query';
import { isEncoded } from '../../../../Helper/CkEditor/CheckIsEncode';
import { Base64 } from 'js-base64';

interface ApprovalValues {
  [key: string]: string;
}

interface Props {
  procedures: any;
  controlId: string;
  isLeader: boolean;
  isApproval: boolean;
  isAuditor: boolean;
  pegawaiId: string;
  approvalStatus?: string | null;
  approvalKKAStatus?: string | null;
  approvalKKAStatusName?: string | null;
  setAction: (action: string) => void;
  buttonModalReff: any;
  rejectedList: number[];
  approvalValues: ApprovalValues
  setModalId: any;
  handleReject: (isRejected: string, id: number, pegawaiId: string) => void;
  setMessageList: any;
}

const TabProcedure: React.FC<Props> = ({
  procedures,
  isLeader,
  isApproval,
  isAuditor,
  pegawaiId,
  approvalStatus,
  approvalKKAStatus,
  approvalKKAStatusName,
  setAction,
  buttonModalReff,
  rejectedList,
  approvalValues,
  setModalId,
  handleReject,
  setMessageList,
}) => {
  return (
    <React.Fragment>
      <Tabs className="w-100">
        <TabList className="w-100 ps-0">
          <span className="fs-5 fw-bold">Procedure</span>
          {procedures?.map((procedure: any, procedureIndex: number) => (
            <div className="row" key={`procedure-${procedureIndex}`}>
              <div className={`mt-3 min-h-40px d-flex justify-content-start align-items-center px-5 gap-3 fw-semibold col-lg-4 ${isApproval && 'w-25'}`}>
                <small className="d-flex align-items-center">
                  <div
                    className={'badge badge-success rounded-circle d-flex flex-center align-self-start me-3'}
                    style={{
                      height: 25,
                      width: 25,
                      aspectRatio: '1/1',
                    }}
                  >
                    {procedureIndex + 1}
                  </div>
                </small>
                <div
                  dangerouslySetInnerHTML={
                    isEncoded(`${procedure.deskripsi}`) ?
                      { __html: Base64.decode(`${procedure.deskripsi}`) } :
                      { __html: `${procedure.deskripsi}` }
                  }
                >
                </div>
              </div>
              <div className={`procedure-detail procedure-detail-${procedureIndex} col-lg-8 row text-lg-center position-relative ${isApproval && 'w-75'}`}>
                <div className={`${isApproval ? 'col-lg-2' : 'col-lg-4'}`}>
                  {procedureIndex === 0 && (
                    <div className="fs-5 fw-bold">
                      <label htmlFor="status">Status</label>
                    </div>
                  )}
                  {(() => {
                    if (approvalKKAStatusName === 'OnProgress' && !isAuditor) {
                      if (procedureIndex === 0)
                        return (
                          <div className="mt-3 position-lg-absolute w-lg-100 h-lg-100 d-flex flex-center">
                            This process is not submitted yet.
                            <br />
                            Please contact the auditor!
                          </div>
                        );
                    } else {
                      return (
                        <div className="mt-3">
                          {(() => {
                            if (isAuditor) {
                              if (approvalKKAStatusName == 'Submitted' || approvalKKAStatusName == 'Approved') {
                                switch (procedure.status) {
                                  case '1':
                                    return <span className="badge badge-light-success mb-0 mt-5">Okay</span>;
                                  case '2':
                                    return <span className="badge badge-light-danger mb-0 mt-5">Not Okay</span>;
                                  case null:
                                    return <span className="badge badge-light-warning mb-0 mt-5">Empty</span>;
                                  default:
                                    break;
                                }
                              }

                              if (approvalKKAStatusName == 'Rejected' && procedure.approvalStatus === '2') {
                                return (
                                  <Field name={`status-${procedure.id}`} as="select" className="form-select form-select-sm form-select-solid w-100 border border-1 h-40px">
                                    <option value="">Select Status</option>
                                    <option value="1">Okay</option>
                                    <option value="2">Not Okay</option>
                                  </Field>
                                );
                              }

                              if (approvalKKAStatusName == 'Rejected' && procedure.approvalStatus !== '2') {
                                switch (procedure.status) {
                                  case '1':
                                    return <span className="badge badge-light-success mb-0 mt-5">Okay</span>;
                                  case '2':
                                    return <span className="badge badge-light-danger mb-0 mt-5">Not Okay</span>;
                                  case null:
                                    return <span className="badge badge-light-warning mb-0 mt-5">Empty</span>;
                                  default:
                                    break;
                                }
                              }

                              return (
                                <Field name={`status-${procedure.id}`} as="select" className="form-select form-select-sm form-select-solid w-100 border border-1 h-40px">
                                  <option value="">Select Status</option>
                                  <option value="1">Okay</option>
                                  <option value="2">Not Okay</option>
                                </Field>
                              );
                            } else {
                              switch (procedure.status) {
                                case '1':
                                  return <span className="badge badge-light-success mb-0 mt-5">Okay</span>;
                                case '2':
                                  return <span className="badge badge-light-danger mb-0 mt-5">Not Okay</span>;
                                case null:
                                  return <span className="badge badge-light-warning mb-0 mt-5">Empty</span>;
                                default:
                                  break;
                              }
                            }
                          })()}
                        </div>
                      );
                    }
                  })()}
                </div>
                <div className={`${isApproval ? 'col-lg-3' : 'col-lg-4'} mt-6 mt-lg-0 d-none`}>
                  {procedureIndex === 0 && <div className="fs-5 fw-bold">Implement Date</div>}
                  {/* {approvalStatus === 'Submitted' && ( */}
                  {procedure.approvalStatus == 1 && (
                    <div className="mt-3">
                      <p className="mb-0 mt-5">12 February 2023</p>
                    </div>
                  )}
                </div>
                <div className={`${rejectedList.includes(procedure.id) ? 'col-lg-5' : 'col-lg-6'} mt-6 mt-lg-0`}>
                  {procedureIndex === 0 && <div className="fs-5 fw-bold">Working Paper</div>}
                  {(approvalKKAStatusName !== 'OnProgress' || isAuditor) && (
                    <div className="mt-4 d-flex gap-6 flex-start">
                      <Link
                        to={`/implementation/kka/${procedure.id}/procedure/${procedure.id}/edit`}
                        className="btn btn-primary btn-sm"
                        state={{
                          approvalKKAStatusName,
                        }}
                      >
                        Working Paper
                      </Link>
                      {procedure.totalTemuan > 0 ? <p className="fw-bold m-auto">{procedure.totalTemuan} Findings added</p> : <p className="fw-bold m-auto">No findings yet</p>}
                    </div>
                  )}
                </div>
                {isApproval && (
                  <>
                    <div className={`${rejectedList.includes(procedure.id) ? 'col-lg-3' : 'col-lg-4'} mt-6 mt-lg-0`}>
                      {procedureIndex === 0 && (
                        <div className="fs-5 fw-bold">
                          <label htmlFor="approval">Approval</label>
                        </div>
                      )}
                      {/* {approvalStatus === 'Submitted' && ( */}
                      {(approvalKKAStatusName === 'Submitted' || procedure.approvalStatus == 1) && (
                        <div className="mt-3">
                          <Field
                            name={`approval-${procedure.id}-${pegawaiId}`}
                            as="select"
                            onChange={(e: any) => handleReject(e.target.value, procedure.id, pegawaiId)}
                            className="form-select form-select-sm form-select-solid w-100 border border-1 h-40px"
                            title="approval"
                            value={approvalValues[`${procedure.id}-${pegawaiId}`] || ''}
                          >
                            <option value="">Select Approval</option>
                            <option value="1">Approve</option>
                            <option value="2">Reject</option>
                          </Field>
                        </div>
                      )}
                    </div>

                    <div className={`col-lg-2 mt-6 mt-lg-0 ${rejectedList.includes(procedure.id) ? 'd-block' : 'd-none'}`}>
                      <div className="fs-5 fw-bold">
                        <label htmlFor="message">Message</label>
                      </div>

                      <div className="mt-5 cursor-pointer d-flex justify-content-center">
                        <button type="button" className="border-0 bg-transparent gap-2  d-flex align-items-center" data-bs-target="#rejectModal" data-bs-toggle="modal" ref={buttonModalReff} onClick={() => setModalId(procedure.id)}>
                          <i className="fi fi-ss-eye d-flex fs-6" /> Open
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {approvalKKAStatusName === 'Rejected' && (
                  <>
                    <div className={`col-lg-2 mt-6 mt-lg-0`}>
                      {procedureIndex === 0 && (
                        <div className="fs-5 fw-bold">
                          <label htmlFor="message">Approval</label>
                        </div>
                      )}

                      <div className="mt-5 d-flex justify-content-center">
                        {procedure.riwayatDetail ? (
                          <div className="d-flex flex-column justify-content-center align-items-center">
                            <h4 className="badge badge-light h-30px badge-light-danger">Rejected</h4>

                            <button
                              type="button"
                              className="border-0 bg-transparent gap-2  d-flex align-items-center"
                              data-bs-toggle="modal"
                              data-bs-target="#messageList"
                              ref={buttonModalReff}
                              onClick={() => setMessageList(procedure.riwayatDetail)}
                            >
                              <i className="fi fi-ss-eye d-flex fs-6" /> Message
                            </button>
                          </div>
                        ) : (
                          <h4 className="badge badge-light h-30px badge-light-success">Approve</h4>
                        )}
                      </div>
                    </div>
                  </>
                )}

                {/* <div className="col-lg-2 mt-6 mt-lg-0">
										{procedureIndex === 0 && (
											<div className="fs-5 fw-bold">
												History
											</div>
										)}
										{(approvalKKAStatusName !==
											'OnProgress' ||
											isAuditor) && (
											<div className="mt-3">
												<button className="btn btn-sm py-2">
													<svg
														width="24"
														height="24"
														viewBox="0 0 24 24"
														fill="none"
														xmlns="http://www.w3.org/2000/svg"
													>
														<g clipPath="url(#clip0_4570_15570)">
															<path
																d="M13 3C8.03 3 4 7.03 4 12H1L4.89 15.89L4.96 16.03L9 12H6C6 8.13 9.13 5 13 5C16.87 5 20 8.13 20 12C20 15.87 16.87 19 13 19C11.07 19 9.32 18.21 8.06 16.94L6.64 18.36C8.27 19.99 10.51 21 13 21C17.97 21 22 16.97 22 12C22 7.03 17.97 3 13 3ZM12 8V13L16.25 15.52L17.02 14.24L13.5 12.15V8H12Z"
																fill="#323232"
															/>
														</g>
														<defs>
															<clipPath id="clip0_4570_15570">
																<rect
																	width="24"
																	height="24"
																	fill="white"
																/>
															</clipPath>
														</defs>
													</svg>
												</button>
											</div>
										)}
									</div> */}
              </div>
            </div>
          ))}
        </TabList>
        {procedures?.map((procedure: any, procedureIndex: number) => (
          <TabPanel className="d-none" key={procedureIndex}></TabPanel>
        ))}
      </Tabs>
    </React.Fragment>
  );
};

export default TabProcedure;
