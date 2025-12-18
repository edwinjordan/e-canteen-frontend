import axios from 'axios';
import { ErrorMessage, Field, FieldArray, Form, Formik } from 'formik';
import React, { useEffect, useState } from 'react';
import { useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import Wizard2 from '../../../Helper/LoaderComponents/Wizard2';
import auditRealApi from '../../../Helper/services/api/auditRealApi';
import { getBaseUrl, headersDefault, headersMultipart } from '../../../Helper/services/utils';
import ModalConfirmation from '../../../Helper/Modal/ModalConfirmation';
import * as Yup from 'yup';

interface Props {
  id?: string;
  setOnStep: any;
}

const FormSecond: React.FC<Props> = ({ setOnStep }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [action, setAction] = useState<string>('');

  const {
    data: auditorOptions,
    refetch: auditorOptionsRefetch,
    isLoading: auditorOptionsLoading,
  } = useQuery(['auditorOptions', id], () => auditRealApi.getAuditorOptions(), {
    refetchOnWindowFocus: false,
    onSuccess: (response) => {},
  });

  const {
    data: auditorAuditReal,
    refetch: auditorAuditRealRefetch,
    isLoading: auditorAuditRealLoading,
  } = useQuery(['auditorAuditReal', id], () => auditRealApi.getAuditor(id || ''), {
    refetchOnWindowFocus: false,
    onSuccess: (response) => {},
  });

  if (auditorAuditRealLoading) return <Wizard2 />;

  const validationSchema = Yup.object().shape({
    data: Yup.array().of(
      Yup.object().shape({
        pegawaiId: Yup.string().required('Employee is required'),
      })
    ),
  });

  return (
    <Formik
      onSubmit={async (values) => {
        const formData = new FormData();
        const data = values.data.map(({ id, auditId, pegawaiId, sort }: { id: string; auditId: string; pegawaiId: string; sort: string }) => ({
          id,
          auditId,
          pegawaiId,
          sort,
        }));
        formData.append('auditor', JSON.stringify(data));

        const saveAuditorResponse = await axios({
          method: 'POST',
          url: `${getBaseUrl()}/audit-real/${id}/auditor?action=save`,
          headers: headersMultipart,
          data: formData,
        });

        if (saveAuditorResponse.data.success) {
          if (action === 'next') {
            setOnStep(3);
          } else if (action === 'save-draft') {
            navigate('/audit-management/audit-preparation');
          } else {
            navigate(-1);
          }
        }
      }}
      initialValues={auditorAuditReal}
      validationSchema={validationSchema}
      enableReinitialize={true}
    >
      {({ setFieldValue, values, errors, touched }) => {
        return (
          <Form>
            <div className="row px-10">
              <FieldArray name="data">
                {({ push, remove }) => (
                  <>
                    {values?.data
                      ?.sort((firstAuditor: any, secondAuditor: any) => Number(firstAuditor.sort) - Number(secondAuditor.sort))
                      .map((auditor: any, indexAuditor: number) => {
                        return (
                          <div className={`mb-5 col-lg-6 col-sm-12 ${indexAuditor > 1 && 'col-lg-6 col-sm-12 offset-lg-6'}`} key={indexAuditor}>
                            <label htmlFor="leader" className="form-label-sm fw-semibold">
                              {indexAuditor === 0 ? 'Team Leader' : `Team Member ${indexAuditor}`}
                            </label>
                            {indexAuditor === 0 && <p className="pt-3 text-gray-400">{auditor?.pegawaiName}</p>}
                            {indexAuditor > 0 && (
                              <>
                                <div className="d-flex gap-3 align-items-center">
                                  <Field as="select" className={`form-select form-select-sm border border-1 w-100`} name={`data[${indexAuditor}].pegawaiId`}>
                                    <option value="" hidden>
                                      Select Employee
                                    </option>
                                    {auditorOptions?.data?.map((employee: any) => (
                                      <option key={employee.id} value={employee.id}>
                                        {employee.name}
                                      </option>
                                    ))}
                                  </Field>
                                  <i
                                    className={`bi bi-dash-square-fill text-danger fs-6 cursor-pointer ${(indexAuditor === 0 || indexAuditor === 1) && 'd-none'}`}
                                    onClick={() => {
                                      remove(indexAuditor);
                                    }}
                                  ></i>
                                </div>
                                <span className='text-danger'>
                                <ErrorMessage name={`data.[${indexAuditor}].pegawaiId`} />
                                </span>
                              </>
                            )}
                          </div>
                        );
                      })}
                    <div className="mb-10">
                      <button
                        type="button"
                        className="btn btn-sm btn-secondary w-50 float-end"
                        onClick={() => {
                          const lastAuditorIndex = values?.data?.length - 1;
                          const lastAuditor = values?.data[lastAuditorIndex];

                          push({
                            ...lastAuditor,
                            pegawaiName: '',
                            pegawaiId: '',
                          });
                        }}
                      >
                        <i className="bi bi-plus-circle-fill text-success fs-3"></i>
                        <span>Add New Member</span>
                      </button>
                    </div>
                  </>
                )}
              </FieldArray>

              <div className="col-12 d-flex justify-content-end gap-3 my-5">
                <button className="btn btn-sm btn-outline btn-outline-danger w-100px" type="button" data-bs-toggle="modal" data-bs-target="#discardModal">
                  Discard
                </button>
                <button className="btn btn-sm btn-outline btn-outline-primary w-100px" type="submit" onClick={() => setAction('save-draft')}>
                  Save Draft
                </button>
                <button className="btn btn-sm btn-primary w-100px" type="button" onClick={() => setOnStep(1)}>
                  Prev
                </button>
                <button className="btn btn-sm btn-primary w-100px" type="submit" onClick={() => setAction('next')}>
                  Next
                </button>
              </div>
              <ModalConfirmation typeModal="discard" selectedName={values?.judul} idModal="discardModal" menu="Audit Preparation" />
            </div>
          </Form>
        );
      }}
    </Formik>
  );
};

export default FormSecond;
