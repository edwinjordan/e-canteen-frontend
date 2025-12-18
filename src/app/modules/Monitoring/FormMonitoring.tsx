import React from 'react';
import { ErrorMessage, Field, FieldProps, Form, Formik } from 'formik';
import Select from 'react-select';

type Option = {
  value: string | number;
  label: string | number;
};

type Props = {
  initValues: any;
  years: Option[];
  units: AuditeesType[];
  optionsUnit: Option[];
  statuses: Option[];
  handlerSubmit: (values: any) => void;
  validationFilter: any;
};

const FormMonitoring = ({ initValues, units, optionsUnit, statuses, years, handlerSubmit, validationFilter }: Props) => {
  return (
    <>
      <Formik
        initialValues={initValues}
        validationSchema={validationFilter}
        onSubmit={(values) => {
          handlerSubmit(values);
        }}
      >
        {({ values, setFieldValue }) => (
          <Form>
            <div className="card-body row d-flex align-items-center">
              <div className="col-lg-3 ms-6 h-150px">
                <label htmlFor="Audit Period" className="form-label">
                  Audit Period
                </label>
                <Field as="select" name="tahun" id="tahun" className="form-select form-select-sm">
                  {({ field }: FieldProps) => (
                    <Select
                      {...field}
                      options={years}
                      className="w-100"
                      menuPosition="fixed"
                      isClearable={true}
                      onChange={(selectedOption) => {
                        setFieldValue('tahun', selectedOption ? selectedOption.value : '');
                      }}
                      value={years?.find((option: any) => option.value === values.tahun)}
                    />
                  )}
                </Field>
                <ErrorMessage name="tahun">{() => <p className="text-danger fw-bold">{'Tahun Harus Diisi'}</p>}</ErrorMessage>
              </div>
              <div className="col-lg-3 ms-6 h-150px">
                <label htmlFor="Audit Period" className="form-label">
                  Status
                </label>
                <Field as="select" name="status" id="status" className="form-select form-select-sm">
                  {({ field }: FieldProps) => (
                    <Select
                      {...field}
                      options={statuses}
                      className="w-100"
                      menuPosition="fixed"
                      isClearable={true}
                      onChange={(selectedOption) => {
                        setFieldValue('status', selectedOption ? selectedOption.value : '');
                      }}
                      value={statuses?.find((option: any) => option.value === values.status)}
                    />
                  )}
                </Field>
                <ErrorMessage name="status">{(res) => <p className="text-danger fw-bold">{res}</p>}</ErrorMessage>
              </div>
              <div className="col-lg-3 ms-6 h-150px">
                <label htmlFor="Audit Period" className="form-label">
                  Unit
                </label>
                <Field as="select" name="unit" id="unit" className="form-select form-select-sm">
                  {({ field }: FieldProps) => (
                    <Select
                      {...field}
                      options={optionsUnit}
                      className="w-100"
                      menuPosition="fixed"
                      isClearable={true}
                      onChange={(selectedOption) => {
                        setFieldValue('unit', selectedOption ? selectedOption.value : '');
                      }}
                      value={optionsUnit?.find((option: any) => option.value === values.unit)}
                    />
                  )}
                </Field>
                <ErrorMessage name="unit">{(res) => <p className="text-danger fw-bold">{res}</p>}</ErrorMessage>
              </div>
              <div className="col-lg-2 h-100px">
                <button type="submit" className="btn btn-sm btn-primary btn-lg w-100 ps-6 py-3 d-flex align-items-center justify-content-center gap-1">
                  <i className="fi fi-rs-search fs-6" />
                  Search
                </button>
              </div>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
};

export default FormMonitoring;
