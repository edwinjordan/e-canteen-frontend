import { Field } from 'formik';
import React from 'react';
import dayjs from 'dayjs';
import { Accordion } from 'react-bootstrap';

type Props = {
  menu?: string;
  idModal?: string;
  typeModal?: string;
  selectedName?: string;
  id?: number;
  handleMessage?: (id: any, message: string) => void;
  showMessage?: any;
  idMessageEmpty?: any;
  dataMessage?: any;
};

const ModalRejectMessage: React.FC<Props> = ({ menu, idModal, typeModal, selectedName, id, handleMessage, showMessage, idMessageEmpty, dataMessage }) => {
  if (typeModal === 'submit') {
    return (
      <div className="modal fade" tabIndex={-2} id={idModal ? idModal : 'reject'} style={{ zIndex: '9999!important' }}>
        <div className="modal-dialog modal-dialog-centered w-400px">
          <div className="modal-content">
            <div className="h-50px w-100 d-flex justify-content-between align-items-center px-5">
              <i className="fi fi-rr-info fs-6" />
              <h5 className="modal-title fw-bold pt-1">Confirmation {menu}</h5>
              <div className="btn btn-icon btn-sm btn-active-light-primary ms-2" data-bs-dismiss="modal" aria-label="Close">
                <i className="fi fi-rs-cross fs-6" />
              </div>
            </div>
            <div className="modal-body h-250px text-center d-flex flex-column align-items-center justify-content-between">
              <h4 className="text-capitalize">{`Please Insert ${menu}`}!</h4>
              {/* <p>
                    <span>Are you sure to</span>
                    <span className="ps-1">{typeModal ? `save` : ' your change?'}</span>
                    <span className="ps-1 fw-semibold text-primary">{selectedName ? selectedName : 'this data'}</span>
                  </p> */}
              <div className="d-flex flex-column w-100 align-items-baseline">
                <small className="text-danger">*required</small>
                <Field
                  name={id}
                  component="textarea"
                  className="form-control h-80px form-control-sm d--100"
                  placeholder="Input your message"
                  autoComplete={false}
                  value={showMessage?.message}
                  onChange={(e: any) => handleMessage && handleMessage(id, e.target.value)}
                />
                <Field hidden name={id} className="form-control form-control-sm d--100" placeholder="Input your message" autoComplete={false} />
              </div>
              <div className="w-100 d-flex gap-5 mt-5">
                <button type="button" className="btn btn-sm btn-outline btn-outline-primary w-50" data-bs-dismiss="modal">
                  Cancel
                </button>
                <button type="button" className="btn btn-sm btn-primary  w-50 text-white p-0" data-bs-dismiss="modal" disabled={idMessageEmpty.includes(id) ? true : false}>
                  <span className="text-capitalize">{typeModal}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (typeModal === 'messageList') {
    return (
      <div className="modal fade" tabIndex={-2} id={idModal ? idModal : 'message'} style={{ zIndex: '9999!important' }}>
        <div className="modal-dialog modal-lg modal-dialog-centered ">
          <div className="modal-content h-auto">
            <div className="modal-header d-flex justify-content-between">
              <h3 className="modal-title">
                <i className="fi fi-rs-time-past fs-6 me-2" />
                <span>Reject Message List</span>
              </h3>
              <div className="btn btn-icon btn-sm btn-active-light-primary ms-2" data-bs-dismiss="modal" aria-label="Close">
                <i className="fi fi-rs-cross fs-6" />
              </div>
            </div>
            <div className="modal-body py-2 mx-3 overflow-auto message-list">
              <div className="card-body pt-5 ">
                <div className="d-flex">
                  <div className="card-body pt-0 px-3 pb-3">
                    {dataMessage?.length > 0 &&
                      dataMessage.slice(0, 1).map((data: any, index: number) => {
                        return (
                          <Accordion key={index}>
                            <Accordion.Item eventKey="0">
                              <Accordion.Header>
                                <div className="card-body px-3">
                                  <div className="row">
                                    <div className="col-lg-3 d-flex flex-column flex-center h-100px">
                                      <h4 className="text-muted">Date</h4>
                                      <p className="text-info fw-bold">{`${dayjs(data.kka_riwayat_detail_created_at).format('DD MMM YYYY')}, ${dayjs(data.kka_riwayat_detail_created_at).format('HH.mm')}`}</p>
                                    </div>
                                    <div className="col-lg-9 d-flex flex-column flex-center h-100px">
                                      <h4 className="text-muted">Message</h4>
                                      <p className="text-info fw-bold">{data.kka_riwayat_detail_desc}</p>
                                    </div>
                                  </div>
                                </div>
                              </Accordion.Header>
                              <Accordion.Body>
                                <table className="table">
                                  <thead>
                                    <tr className="fw-bold">
                                      <th scope="col">#</th>
                                      <th scope="col">Date</th>
                                      <th scope="col">Message</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    {dataMessage?.length > 0 &&
                                      dataMessage.slice(1, dataMessage.length).map((data: any, index: number) => {
                                        return (
                                          <tr key={index}>
                                            <th>{index + 2}</th>
                                            <td>{`${dayjs(data.kka_riwayat_detail_created_at).format('DD MMM YYYY')}, ${dayjs(data.kka_riwayat_detail_created_at).format('HH.mm')}`}</td>
                                            <td>{data.kka_riwayat_detail_desc}</td>
                                          </tr>
                                        );
                                      })}
                                  </tbody>
                                </table>
                              </Accordion.Body>
                            </Accordion.Item>
                          </Accordion>
                        );
                      })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default ModalRejectMessage;
