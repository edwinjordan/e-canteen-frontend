import React from 'react';
import Index from './index';

interface Props {
  values: any;
  setFieldValue: any
}

const ModalAddAuditee = ({ values, setFieldValue }: Props) => {
  return (
    <div className="modal fade" tabIndex={-1} id="addAuditee">
      <div className="modal-dialog modal-fullscreen modal-dialog-centered ">
        <div className="modal-content h-full">
          <div className="modal-body py-2 mx-3 overflow-auto">
            <div className="card-body pt-5 ">
              <Index values={values} setFieldValue={setFieldValue}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModalAddAuditee;
