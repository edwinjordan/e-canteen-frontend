import React from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { toAbsoluteUrl } from '../../../../../_metronic/helpers';
import Auditor from './Auditor';
import TableBudgeting from './TableBudgeting';
import dayjs from 'dayjs';
import CkEditor from '../../../Helper/CkEditor/CkEditor';

interface Props {
	values: any;
}

const DetailAudit: React.FC<Props> = ({ values }) => {
	return (
		<Tabs className="pt-5 mt-10">
			<TabList className="p-0">
				{
					//map tab content by values on formik
					values?.audit?.map((unit: any) => {
						return (
							<Tab
								className="d-inline px-10 py-5 bg rounded-top opacity-50 
                  fw-semibold fs-5 cursor-pointer border-0"
								style={{ backgroundColor: '#eeeeee' }}
								selectedClassName="bg-white opacity-100"
								key={unit.auditeId}
							>
								{unit.auditeName}
							</Tab>
						);
					})
				}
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
						<Tabs>
							<div className="row w-100 m-0">
								<div className="col-lg-2 px-0">
									<TabList className="d-flex flex-column w-100 p-0 bg-white">
										{
											//map all Tab on tabpane by values auditPlan[] on formik
											unit.auditPlan.map(
												(
													field: any,
													indexTabPane: number
												) => (
													<Tab
														className="w-100 h-45px border rounded-0 border-1 d-flex px-3 opacity-50
                                              gap-3 fs-6 fw-semibold align-items-center justify-content-between cursor-default"
														selectedClassName="bg-light opacity-100"
														key={`${indexTab}-${indexTabPane}`}
													>
														{unit.auditeName}{' '}
														{indexTabPane + 1}
													</Tab>
												)
											)
										}
									</TabList>
								</div>
								<div className="col-lg-10 px-0">
									{
										//map all tabpane content of values auditPlan[] Formik
										unit?.auditPlan?.map(
											(
												field: any,
												indexTabPane: number
											) => {
												return (
													<TabPanel
														key={`${indexTab}-${indexTabPane}`}
													>
														<div className="container-fluid">
															<div className="row border border-bottom-0">
																<div className="col-12">
																	<h4 className="pt-4 pb-2">
																		Data
																		Audit{' '}
																		{indexTabPane +
																			1}
																	</h4>
																	<div className="row text-center">
																		<div className="border border-left-0 border-right-0 col-lg-3 py-7">
																			<h5 className="text-muted">
																				Audit
																				Type
																			</h5>
																			<h5 className="">
																				{
																					field.tipeName
																				}
																			</h5>
																		</div>
																		<div className="border border-right-0 col-lg-3 py-7">
																			<h5 className="text-muted">
																				Audit
																				Activity
																			</h5>
																			<h5 className="">
																				{
																					field.jenisKegiatanName
																				}
																			</h5>
																		</div>
																		<div className="border border-right-0 col-lg-3 py-7">
																			<h5 className="text-muted">
																				Audit
																				Period
																			</h5>
																			<h5 className="">
																				{dayjs(
																					field.start
																				).format(
																					'DD/MM/YYYY'
																				)}{' '}
																				-{' '}
																				{dayjs(
																					field.end
																				).format(
																					'DD/MM/YYYY'
																				)}
																			</h5>
																		</div>
																		<div className="border border-right-0 col-lg-3 py-7">
																			<h5 className="text-muted">
																				Duration
																			</h5>
																			<h5 className="">
																				{
																					field.duration
																				}{' '}
																				Days
																			</h5>
																		</div>
																	</div>
																	<div className="row min-h-150px p-5">
																		<div className="col-12 pb-2">
																			<label className="form-label fw-bold text-muted">
																				Audit
																				Plan
																				Name
																			</label>
																			<div className="">
																				{
																					field.judul
																				}
																			</div>
																		</div>
																		<div className="col-12">
																			<label className="form-label fw-bold text-muted">
																				Inspection
																				Scope
																			</label>
																			<div className="">
																				{
																					<CkEditor
																						value={
																							field.lingkup
																						}
																						isDisable={
																							true
																						}
																						fitContent={
																							true
																						}
																					/>
																				}
																			</div>
																		</div>
																	</div>
																</div>
															</div>
															<div className="row border border-bottom-0">
																<div className="col-12">
																	<h4 className="pt-4 pb-2">
																		Team &
																		Authority
																	</h4>
																	<div className="row p-5">
																		<Auditor
																			data={
																				field.auditor
																			}
																		/>
																	</div>
																</div>
															</div>
															<div className="row border border-bottom-0">
																<h4 className="pt-4 pb-2">
																	Budgeting
																	Details
																</h4>
																<TableBudgeting
																	data={
																		field.budget
																	}
																/>
															</div>
															<div className="row border border-top-0">
																<div className="col-12">
																	<h4>
																		Information
																	</h4>
																	<div className="row p-5">
																		<label className="form-label fw-semibold">
																			Notes
																		</label>
																		<div
																			className={`${field?.keterangan
																				? ''
																				: 'text-muted'
																				}`}
																		>    
																			{field?.keterangan
																				? field.keterangan
																				: 'No Data'}
																		</div>
																	</div>
																</div>
															</div>
														</div>
													</TabPanel>
												);
											}
										)
									}
								</div>
							</div>
						</Tabs>
					</TabPanel>
				))
			}
		</Tabs>
	);
};

export default DetailAudit;
