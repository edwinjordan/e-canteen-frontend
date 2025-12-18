import { ErrorMessage, Field, FieldArray } from 'formik';
import React, { useEffect } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { formatter } from '../../Helper/services/utils';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import dayjs from 'dayjs';
import { addTabPane } from './ValidationForm';
import { NumericFormat } from 'react-number-format';
import CkEditor from '../../Helper/CkEditor/CkEditor';
import { usePerencanaan } from '../PerencanaanContext';
import { getNewPKATLocalStorage, setIdUnitLocalStorage, setNewPKATLocalStorage } from './ModalAddAuditee/_helper';
import { IPKATRequestForm } from './ModalAddAuditee/_model';
import ModalAddAuditee from './ModalAddAuditee/ModalAddAuditee';

interface Props {
  values: any;
  setFieldValue: any;
  dataKegiatan: any;
  tipeAudit: any;
  dataPegawai: any;
  getTipeAudit: (idKegiatan: string, onSuccess?: (auditTypes: any) => void) => void;
  maxDate: any;
  minDate: any;
  calcEnd: (data: any) => any;
  calcDuration: (data: any) => any;
}

const NewFieldAccordionForm: React.FC<Props> = ({ values, setFieldValue, dataKegiatan, tipeAudit, dataPegawai, getTipeAudit, minDate, maxDate, calcEnd, calcDuration }) => {
  //function calculate total budget
  const calcTotalBudget = (budgets: any) => {
    let totalBudget = 0;
    budgets.forEach((item: any) => {
      totalBudget += Number(item.biaya);
    });

    return totalBudget;
  };

  useEffect(() => {
    // dapatkan tipe audit sesuai dengan kegiatan id nya di masing masing field
    values?.audit?.forEach((unit: any, indexTab: number) => {
      unit.auditPlan.forEach((field: any, indexTabPane: number) => {
        getTipeAudit(field.jenisKegiatanId, (auditTypes: any) => {
          setFieldValue(`audit[${indexTab}].auditPlan[${indexTabPane}].auditTypes`, auditTypes);
        });
      });
    });
  }, []);

  const { auditPlan, setAuditPlan } = usePerencanaan();

  const tempAuditPlanLocalStorage = JSON.parse(localStorage.getItem('idUnit') ?? '[]');
  const removeSelected = (item: PlanningAssessementType) => {
    setAuditPlan((prev: PlanningAssessementType[]) => {
      const temp = tempAuditPlanLocalStorage.filter((val: any) => val.auditeId !== item.auditeId);

      const tempNewPKATLocalStorage = getNewPKATLocalStorage();

      if (tempNewPKATLocalStorage !== null && tempNewPKATLocalStorage !== '[]' && tempNewPKATLocalStorage !== '{}') {
        const tempNewPKATParsed: IPKATRequestForm = JSON.parse(tempNewPKATLocalStorage);
        const tempAuditeFiltered = tempNewPKATParsed.audit.filter((val) => val.auditeId !== item.auditeId);

        setNewPKATLocalStorage({
          ...tempNewPKATParsed,
          audit: tempAuditeFiltered,
        });
      }

      setIdUnitLocalStorage(temp);
      return prev.filter((val: any) => val.auditeId !== item.auditeId);
    });
  };

  return (
    <>
      <Tabs className="pt-1">
        <TabList className="p-0 m-0 d-flex flex-wrap-reverse gap-1 rounded-top">
          {
            //map tab content by values on formik
            values?.audit?.map((unit: any, index: number) => {
              return (
                <Tab
                  className="d-flex gap-3 align-items-center px-4 py-2 rounded-top bg-white opacity-50 fw-semibold fs-5 cursor-default"
                  selectedClassName="bg-white opacity-100"
                  key={unit.auditeId}
                >
                  {unit.auditeName}
                  <i
                    className={`fi fi-br-cross-small fs-4 text-danger cursor-pointer d-flex-inline mt-1`}
                    onClick={() => {
                      removeSelected(unit);
                      const newAudit = [...values.audit];
                      newAudit.splice(index, 1);
                      setFieldValue('audit', newAudit);
                    }}
                  />
                </Tab>
              );
            })
          }

          {values.audit.length !== 0 && (
            <button
              type="button"
              className="btn btn-sm btn-secondary d-flex justify align-items-center px-4 py-2 mb-1 rounded-top bg-scondary opacity-100
                  fw-semibold fs-5 cursor-default ms-0"
              data-bs-toggle="modal"
              data-bs-target="#addAuditee"
            >
              <i className="fi fi-rs-add d-flex-inline text-success pe-2 fs-6" />
              New Auditee
            </button>
          )}
        </TabList>

        {
          //maps tab panel content by values on formik
          values?.audit?.map((unit: any, indexTab: number) => (
            <TabPanel
              className="bg-white ps-0 ms-0"
              key={unit.auditeId}
              style={{
                borderTopRightRadius: '10px',
                borderBottomLeftRadius: '10x',
                borderBottomRightRadius: '10px',
              }}
            >
              <FieldArray name={`audit[${indexTab}].auditPlan`}>
                {({ push, remove }) => (
                  <Tabs>
                    <div className="row w-100">
                      <div className="col-lg-2">
                        <TabList className="d-flex flex-column w-100 p-0 bg-white">
                          {
                            //map all Tab on tabpane by values auditPlan[] on formik
                            unit.auditPlan.map((field: any, indexTabPane: number) => (
                              <Tab
                                className="w-100 h-40px border rounded-0 border-1 d-flex px-5 opacity-50 gap-3 fs-6 fw-semibold align-items-center justify-content-between cursor-default"
                                selectedClassName="bg-gray-100 bg-lg-light opacity-100"
                                key={`${indexTab}-${indexTabPane}`}
                              >
                                Audit {indexTabPane + 1}
                                <i className={`bi bi-dash-square-fill fs-6 text-danger cursor-pointer ${indexTabPane === 0 && ' d-none'}`} onClick={() => remove(indexTabPane)}></i>
                              </Tab>
                            ))
                          }
                          <button className="w-100 btn border rounded-0 border-1 px-0" onClick={() => push(addTabPane)} type="button">
                            <i className="fi fi-rs-add d-flex-inline text-success pe-2 fs-6" />
                            New Audit
                          </button>
                        </TabList>
                      </div>
                      <div className="col-lg-10 p-5 ps-0">
                        {
                          //map all tabpane content of values auditPlan[] Formik
                          unit.auditPlan.map((field: any, indexTabPane: number) => {
                            return (
                              <TabPanel key={`${indexTab}-${indexTabPane}`}>
                                <div className="container">
                                  <div className="row">
                                    <div className="col-12">
                                      <p className="fs-4 fw-bold">Data Audit {indexTabPane + 1}</p>
                                    </div>
                                    <div className="col-lg-6">
                                      <label htmlFor="" className="form-label-sm fw-semibold my-3">
                                        Activity Type
                                      </label>
                                      <p>
                                        <label className="fw-semibold my-3">Assurances</label>
                                      </p>
                                      {/* <Field
																				name={`audit[${indexTab}].auditPlan[${indexTabPane}].jenisKegiatanId`}
																				className="form-select form-select-sm form-select-solid d-block w-100"
																				onChange={(
																					event: any
																				) => {
																					const idKegiatan =
																						event
																							.target
																							.value;
																					setFieldValue(
																						`audit[${indexTab}].auditPlan[${indexTabPane}].jenisKegiatanId`,
																						idKegiatan
																					);
																					getTipeAudit(
																						idKegiatan,
																						(
																							auditTypes: any
																						) => {
																							setFieldValue(
																								`audit[${indexTab}].auditPlan[${indexTabPane}].auditTypes`,
																								auditTypes
																							);
																						}
																					);
																				}}
																				as="select"
																				disabled
																			>
																				{/* <option
																					value={
																						''
																					}
																				>
																					Select
																					Activity
																					Type
																				</option> */}
                                      {/* {dataKegiatan?.map(
																					(
																						kegiatan: any
																					) => {
																						return (
																							kegiatan.name ===
																								'Assurances' && (
																								<option
																									value={
																										kegiatan.id
																									}
																									key={
																										kegiatan.id
																									}
																								>
																									{
																										kegiatan.name
																									}
																								</option>
																							)
																						);
																					}
																				)}
																			</Field> */}
                                      <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].jenisKegiatanId`}>{(msg) => <p className="text-danger">{msg}</p>}</ErrorMessage>
                                    </div>
                                    <div className="col-lg-6">
                                      <label htmlFor="" className="form-label-sm fw-semibold my-3">
                                        Audit Type
                                      </label>
                                      <Field name={`audit[${indexTab}].auditPlan[${indexTabPane}].tipeId`} className="form-select form-select-sm form-select-solid d-block w-100" as="select">
                                        <option value={''}>Select Audit Type</option>
                                        {tipeAudit?.map((audit: any) => (
                                          <option value={audit.id} key={audit.id}>
                                            {audit.name}
                                          </option>
                                        ))}
                                      </Field>
                                      <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].tipeId`}>{(msg) => <p className="text-danger">{msg}</p>}</ErrorMessage>
                                    </div>
                                    <div className="col-lg-4">
                                      <label htmlFor="" className="form-label-sm fw-semibold my-3">
                                        Start Date
                                      </label>
                                      <DatePicker
                                        selected={values.audit[indexTab].auditPlan[indexTabPane].start && new Date(values.audit[indexTab].auditPlan[indexTabPane].start)}
                                        dateFormat="dd/MM/yyyy"
                                        onChange={(val: any) => {
                                          const start = dayjs(val).format('YYYY-MM-DD');

                                          setFieldValue(`audit[${indexTab}].auditPlan[${indexTabPane}].start`, val ? dayjs(val).format('YYYY-MM-DD') : null);

                                          calcDuration({
                                            start,
                                            end: values.audit[indexTab].auditPlan[indexTabPane].end,
                                          }).then((data: any) => setFieldValue(`audit[${indexTab}].auditPlan[${indexTabPane}].duration`, data));
                                        }}
                                        maxDate={new Date(maxDate)}
                                        minDate={new Date(minDate)}
                                        className="form-control form-control-sm form-control-solid border border-1 w-100"
                                        placeholderText="Click to select a date"
                                      />
                                      <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].start`}>{(msg) => <span className="text-danger">{msg}</span>}</ErrorMessage>
                                    </div>
                                    <div className="col-lg-4">
                                      <label htmlFor="" className="form-label-sm fw-semibold my-3">
                                        Duration
                                      </label>
                                      <input
                                        id="duration"
                                        name={`audit[${indexTab}].auditPlan[${indexTabPane}].duration`}
                                        className="form-control form-control-sm form-control-solid w-100 border border-1"
                                        autoComplete="off"
                                        placeholder="Insert duration"
                                        value={values.audit[indexTab].auditPlan[indexTabPane].duration}
                                        onChange={(e: any) => {
                                          setFieldValue(`audit[${indexTab}].auditPlan[${indexTabPane}].duration`, e.target.value);
                                        }}
                                        onBlur={(e: any) => {
                                          const duration = e.target.value;
                                          calcEnd({
                                            start: values.audit[indexTab].auditPlan[indexTabPane].start,
                                            duration,
                                          }).then((data: any) => setFieldValue(`audit[${indexTab}].auditPlan[${indexTabPane}].end`, data));
                                        }}
                                      />
                                      <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].duration`}>{(msg) => <p className="text-danger">{msg}</p>}</ErrorMessage>
                                    </div>
                                    <div className="col-lg-4">
                                      <label htmlFor="" className="form-label-sm fw-semibold my-3">
                                        End Date
                                      </label>
                                      <DatePicker
                                        selected={values.audit[indexTab].auditPlan[indexTabPane].end && new Date(values.audit[indexTab].auditPlan[indexTabPane].end)}
                                        dateFormat="dd/MM/yyyy"
                                        onChange={(val: any) => {
                                          const end = dayjs(val).format('YYYY-MM-DD');
                                          setFieldValue(`audit[${indexTab}].auditPlan[${indexTabPane}].end`, val ? dayjs(val).format('YYYY-MM-DD') : null);
                                          calcDuration({
                                            start: values.audit[indexTab].auditPlan[indexTabPane].start,
                                            end,
                                          }).then((data: any) => setFieldValue(`audit[${indexTab}].auditPlan[${indexTabPane}].duration`, data));
                                        }}
                                        minDate={values.audit[indexTab].auditPlan[indexTabPane].start ? new Date(values.audit[indexTab].auditPlan[indexTabPane].start) : new Date(minDate)}
                                        className="form-control form-control-sm form-control-solid border border-1 w-100"
                                        placeholderText="Click to select a date"
                                      />
                                      <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].end`}>{(err) => <p className="text-danger">{err}</p>}</ErrorMessage>
                                    </div>
                                    <div className="col-12">
                                      <label htmlFor="" className="form-label-sm fw-semibold my-3">
                                        Audit Plan Name
                                      </label>
                                      <Field
                                        name={`audit[${indexTab}].auditPlan[${indexTabPane}].judul`}
                                        className="form-control form-control-sm form-control-solid border border-1 d-block w-100"
                                        placeholder="Insert Audit Plan Name"
                                        autoComplete="off"
                                      />

                                      <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].judul`}>{(msg) => <p className="text-danger">{msg}</p>}</ErrorMessage>
                                    </div>
                                    <div className="col-12">
                                      <label htmlFor="inspection" className="form-label-sm fw-semibold my-3">
                                        Inspection Scope
                                      </label>
                                      {/* <Field
																				name={`audit[${indexTab}].auditPlan[${indexTabPane}].lingkup`}
																				className="form-control form-control-sm form-control-solid border border-1 d-block w-100"
																				as="textarea"
																				rows="5"
																				placeholder="Insert Inspection Scope"
																			/> */}
                                      <CkEditor setFieldValue={setFieldValue} fieldName={`audit[${indexTab}].auditPlan[${indexTabPane}].lingkup`} value={values.audit[indexTab].auditPlan[indexTabPane].lingkup} placeholder='Insert inspection scope'/>
                                      <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].lingkup`}>{(msg) => <p className="text-danger">{msg}</p>}</ErrorMessage>
                                    </div>
                                    <div className="col-12 min-h-350px">
                                      <div className="my-5 fw-bold fs-4">Team & Authority</div>
                                      <FieldArray name={`audit[${indexTab}].auditPlan[${indexTabPane}].auditor`}>
                                        {({ push, remove }) => {
                                          return (
                                            <div className="row">
                                              {
                                                //map field of auditor -> auditPlan[].auditor Field
                                                unit.auditPlan[indexTabPane]?.auditor
                                                  ?.sort((firstAuditor: any, secondAuditor: any) => Number(firstAuditor.sort) - Number(secondAuditor.sort))
                                                  ?.map((pegawai: any, indexPegawai: any) => {
                                                    const myArrayFiltered = dataPegawai.filter((el: any) => {
                                                      return values.audit[indexTab].auditPlan[indexTabPane].auditor.some((f: any) => {
                                                        return f.pegawaiId !== el.value;
                                                      });
                                                    });
                                                    // console.log(
                                                    // 	[
                                                    // 		values
                                                    // 			.audit[
                                                    // 			indexTab
                                                    // 		]
                                                    // 			.auditPlan[
                                                    // 			indexTabPane
                                                    // 		]
                                                    // 			.auditor,
                                                    // 		dataPegawai,
                                                    // 		myArrayFiltered,
                                                    // 	]
                                                    // );
                                                    return (
                                                      <div className={`mb-5 col-lg-6 col-sm-12 ${indexPegawai > 1 && 'col-lg-6 col-sm-12 offset-lg-6'}`} key={indexPegawai}>
                                                        <div className="w-100">
                                                          <label className="form-label"> {indexPegawai === 0 ? 'Team Leader' : `Team Member ${indexPegawai}`}</label>
                                                          <div className="d-flex gap-2 align-items-center w-100">
                                                            <Field as="select" name={`audit[${indexTab}].auditPlan[${indexTabPane}].auditor[${indexPegawai}].pegawaiId`} className="form-select form-select-sm form-select-solid d-block w-100">
                                                              <option value="" id="">
                                                                Select Employee
                                                              </option>
                                                              {dataPegawai.map((item: any) => {
                                                                const disabled = values.audit[indexTab].auditPlan[indexTabPane].auditor.find((initAuditor: any) => initAuditor?.pegawaiId === item?.id);
                                                                return (
                                                                  <option disabled={disabled} key={item.id} value={item.id}>
                                                                    {item.name}
                                                                  </option>
                                                                );
                                                              })}
                                                            </Field>
                                                            {/* <div
																														style={{
																															width: '90%',
																														}}
																													>
																														<Field
																															as="select"
																															name={`audit[${indexTab}].auditPlan[${indexTabPane}].auditor[${indexPegawai}].pegawaiId`}
																															component={
																																Combobox
																															}
																															options={
																																// dataPegawai
																																myArrayFiltered
																															}
																														></Field>
																													// </div> */}
                                                            <i
                                                              className={`bi bi-dash-square-fill text-danger fs-6 cursor-pointer ${(indexPegawai === 0 || indexPegawai === 1) && 'd-none'}`}
                                                              onClick={() => {
                                                                remove(indexPegawai);
                                                              }}
                                                            ></i>
                                                          </div>
                                                          <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].auditor[${indexPegawai}].pegawaiId`}>{(msg) => <span className="text-danger">{msg}</span>}</ErrorMessage>
                                                        </div>
                                                      </div>
                                                    );
                                                  })
                                              }
                                              <div className="mb-10">
                                                <button
                                                  type="button"
                                                  className="btn btn-sm btn-secondary w-50 float-end"
                                                  onClick={() => {
                                                    push({
                                                      pegawaiId: '',
                                                      sort: unit.auditPlan[indexTabPane]?.auditor.length || 0,
                                                    });
                                                  }}
                                                >
                                                  <i className="fi fi-rs-add d-flex-inline text-success pe-2 fs-6" />
                                                  <span>Add New Member</span>
                                                </button>
                                              </div>
                                            </div>
                                          );
                                        }}
                                      </FieldArray>
                                    </div>
                                    <div className="col-12 overflow-auto">
                                      <div className="my-5 fw-bold fs-4">Budgeting Details</div>
                                      <FieldArray name={`audit[${indexTab}].auditPlan[${indexTabPane}].budget`}>
                                        {({ push, remove }) => (
                                          <table className="w-100 table-row-bordered border">
                                            <thead className="fw-semibold">
                                              <tr key={'heading'} className="h-45px text-center">
                                                <th className="w-50px">No.</th>
                                                <th className="">Details</th>
                                                <th className="">Information</th>
                                                <th className="">Expense</th>
                                              </tr>
                                            </thead>
                                            <tbody>
                                              {
                                                //map field of budget -> auditPlan[].budget
                                                unit.auditPlan[indexTabPane]?.budget?.map((budgetItem: any, indexBudget: number) => {
                                                  return (
                                                    <tr className="border border-1" key={indexBudget}>
                                                      <td className="text-center align-right">{indexBudget + 1}</td>
                                                      <td className="p-2">
                                                        <Field
                                                          name={`audit[${indexTab}].auditPlan[${indexTabPane}].budget[${indexBudget}].rincian`}
                                                          className="form-control form-control-sm form-control-solid border border-1"
                                                          placeholder="Insert detail"
                                                          autoComplete="off"
                                                        />
                                                        <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].budget[${indexBudget}].rincian`}>{(msg) => <span className="text-danger">{msg}</span>}</ErrorMessage>
                                                      </td>
                                                      <td className="p-2">
                                                        <Field
                                                          name={`audit[${indexTab}].auditPlan[${indexTabPane}].budget[${indexBudget}].keterangan`}
                                                          className="form-control form-control-sm form-control-solid border border-1"
                                                          placeholder="Insert Information"
                                                          autoComplete="off"
                                                        />
                                                        <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].budget[${indexBudget}].keterangan`}>{(msg) => <span className="text-danger">{msg}</span>}</ErrorMessage>
                                                      </td>
                                                      <td className="p-2">
                                                        <div className="d-flex align-items-center gap-3">
                                                          <NumericFormat
                                                            className="form-control form-control-sm form-control-solid border border-1"
                                                            value={Number(budgetItem?.biaya)}
                                                            prefix={'IDR. '}
                                                            thousandsGroupStyle={'thousand'}
                                                            decimalScale={0}
                                                            allowNegative={false}
                                                            onValueChange={(values) => {
                                                              setFieldValue(`audit[${indexTab}].auditPlan[${indexTabPane}].budget[${indexBudget}].biaya`, Number(values?.value));
                                                              const budgets = field.budget;
                                                              budgets[indexBudget].biaya = values?.value;
                                                              const totalBudget = calcTotalBudget(budgets);
                                                              setFieldValue(`audit[${indexTab}].auditPlan[${indexTabPane}].totalBudget`, totalBudget);
                                                              // do something with floatValue
                                                            }}
                                                            thousandSeparator=","
                                                          />{' '}
                                                        </div>
                                                        <ErrorMessage name={`audit[${indexTab}].auditPlan[${indexTabPane}].budget[${indexBudget}].biaya`}>{(msg) => <p className="text-danger">{msg}</p>}</ErrorMessage>
                                                      </td>
                                                      <td className="text-center align-middle pe-2">
                                                        <i className={`fi fi-rs-trash text-danger fs-6 cursor-pointer`} onClick={() => remove(indexBudget)}></i>
                                                      </td>
                                                    </tr>
                                                  );
                                                })
                                              }
                                              <tr>
                                                <td
                                                  colSpan={5}
                                                  onClick={() => {
                                                    push({
                                                      rincian: '',
                                                      keterangan: '',
                                                      biaya: 0,
                                                    });
                                                  }}
                                                  className="ps-20 h-50px cursor-pointer"
                                                >
                                                  <i className="fi fi-rs-add text-success pe-2 fs-6" />
                                                  <span className="fs-6 fw-bold ps-2">Add New Data</span>
                                                </td>
                                              </tr>
                                              <tr className="border border-1 align-middle">
                                                <td className="pt-3" colSpan={3}>
                                                  <p className="fw-bold fs-3 text-end">Total</p>
                                                </td>
                                                <td className="pt-3">
                                                  <p className="fw-bold fs-3 text-end">{formatter.format(Number(calcTotalBudget(field.budget)))}</p>
                                                </td>
                                              </tr>
                                            </tbody>
                                          </table>
                                        )}
                                      </FieldArray>
                                    </div>
                                    {/* adjustment upcoming */}
                                    <div className="col-12">
                                      <div className="fs-4 fw-bold mt-3">Keterangan</div>
                                      <label htmlFor="" className="form-label-sm fw-semibold my-3">
                                        Notes
                                      </label>
                                      <Field
                                        name={`audit[${indexTab}].auditPlan[${indexTabPane}].keterangan`}
                                        className="form-control form-control-sm form-control-solid border border-1 d-block w-100"
                                        as="textarea"
                                        rows="5"
                                        placeholder="Notes"
                                      />
                                    </div>
                                  </div>
                                </div>
                              </TabPanel>
                            );
                          })
                        }
                      </div>
                    </div>
                  </Tabs>
                )}
              </FieldArray>
            </TabPanel>
          ))
        }
      </Tabs>
      {values.audit.length === 0 && (
        <div className="d-flex flex-column gap-2 bg-white justify-content-center align-items-center h-100 rounded-top">
          <p>No Auditee Selected</p>
          <button type="button" className="btn btn-sm btn-secondary d-flex align-items-center" data-bs-toggle="modal" data-bs-target="#addAuditee">
            <i className="fi fi-rs-add d-flex-inline text-success pe-2 fs-6" />
            New Auditee
          </button>
        </div>
      )}
      <ModalAddAuditee values={values} setFieldValue={setFieldValue} />
    </>
  );
};

export default NewFieldAccordionForm;
