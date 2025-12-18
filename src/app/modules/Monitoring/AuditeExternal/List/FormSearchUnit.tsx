import { Field, Form, Formik, FieldProps } from 'formik';
import { useCallback, useContext, useState } from 'react';
// import { years } from '../../../Helper/services/utils';
import Select from 'react-select';
// import { PerencanaanContext } from '../../../Planning/PerencanaanContext';

// import { SearchUnit } from '../../RiskAssessment/InitValues';


const FormSearchUnit = (props: any) => {
  // const { unitAudite, setUnitAudite } = useContext(PerencanaanContext);
  const [unitAudite, setUnitAudite] = useState<any>({ unit: '', year: '' });
  const currentYear = new Date().getFullYear();

  const options: Array<{
    [x: string]: string;
    value: string;
    label: string;
  }> = (props?.units || [])?.map((item: any) => {
    return {
      value: item.id,
      label: item.name,
    };
  });
  const years = [
    { value: 2017, label: 2017 },
    { value: 2018, label: 2018 },
    { value: 2019, label: 2019 },
    { value: 2020, label: 2020 },
    { value: 2021, label: 2021 },
    { value: 2022, label: 2022 },
    { value: 2023, label: 2023 },
    { value: 2024, label: 2024 },
    { value: 2025, label: 2025 },
  ];

  return (
    <Formik
      initialValues={{ unit: unitAudite?.unit, year: currentYear || unitAudite?.year }}
      onSubmit={(values) => setUnitAudite(values)}>
      {({ values, setFieldValue }) => (
        <Form>
          <div className="row p-0 gap-5">
            <div className="col-12">
              <label htmlFor="Audit Period" className="form-label">
                Unit
              </label>

              <Field name="unit" as="select" id="unit" placeholder="Search Unit" className="form-select form-select-sm pe-5 d-block w-100" defaultValue={currentYear}>
                {({ field }: FieldProps) => (
                  <Select
                    {...field}
                    options={options}
                    className="w-100"
                    menuPosition="absolute"
                    isClearable={true}
                    onChange={(selectedOption) => {
                      setFieldValue('unit', selectedOption ? selectedOption.value : '');
                    }}
                    value={options.find((option) => option.value === values.unit)}
                  />
                )}
              </Field>
            </div>
            <div className="col-12">
              <label htmlFor="" className="form-label">
                Audit Period
              </label>
              <Field as="select" name="year" className="form-select form-select-sm pe-5 d-block w-100">
                {({ field }: FieldProps) => (
                  <Select
                    {...field}
                    options={years}
                    className="w-100"
                    menuPosition="absolute"
                    isClearable={true}
                    onChange={(selectedOption) => {
                      setFieldValue('year', selectedOption ? selectedOption.value : '');
                    }}
                    value={years.find((option) => option.value === values?.year)}
                  />
                )}
              </Field>
            </div>
            <div className="col-12 d-flex justify-content-end align-items-end mt-4 gap-2">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setUnitAudite({ unit: '', year: '' })
                  setFieldValue('unit', '')
                  setFieldValue('year', currentYear)
                }}
              >
                Reset
              </button>
              <button type="submit" className="btn btn-primary btn-sm">
                Apply
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default FormSearchUnit;
