import React from 'react';
import { TabList, Tabs, Tab, TabPanel } from 'react-tabs';
import TabProcedure from '../prosedur/TabProcedure';
import { isEncoded } from '../../../../Helper/CkEditor/CheckIsEncode';
import { Base64 } from 'js-base64';

interface Props {
	controls: any;
	riskId: string;
	isLeader: boolean;
	isApproval: boolean;
	isAuditor: boolean;
	approvalStatus?: string | null;
	pegawaiId: string;
	approvalKKAStatus: string | null;
	approvalKKAStatusName: string | null;
	setAction: (action: string) => void;
	buttonModalReff: any
	rejectedList: number[]
	approvalValues: {}
	setModalId: number
	handleReject: (isRejected: string, id: number, pegawaiId: string) => void
	setMessageList: any
}
const TabControl: React.FC<Props> = ({
	controls,
	riskId,
	isLeader,
	isApproval,
	isAuditor,
	approvalStatus,
	pegawaiId,
	approvalKKAStatus,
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
		<Tabs>
			<div className="row w-100">
				<div className="col-lg-3">
					<TabList className="w-100 p-0 m-0">
						<span className="fs-5 fw-bold">Control</span>
						{controls?.map((control: any, controlIndex: number) => (
							<Tab
								className="w-100 h-auto border rounded-0 p-3 border-1 d-flex ps-5 opacity-50 mt-3 text-start gap-3 fs-6 fw-semibold align-items-center justify-content-between cursor-default"
								selectedClassName="bg-light opacity-100"
								key={`kontrol-${control.sort}`}
							>
								<small className="d-flex flex-center">
									<div
										className={
											'badge badge-success rounded-circle d-flex flex-center align-self-start me-3'
										}
										style={{
											height: 25,
											width: 25,
											aspectRatio: '1/1',
										}}
									>
										{controlIndex + 1}
									</div>
								</small>
								<div
									dangerouslySetInnerHTML={
										isEncoded(`${control.deskripsi}`) ?
											{ __html: Base64.decode(`${control.deskripsi}`) } :
											{ __html: `${control.deskripsi}` }
									}
								>
								</div>
							</Tab>
						))}
					</TabList>
				</div>

				<div className="col-lg-9 pe-0 mt-6 mt-lg-0">
					{controls?.map((control: any) => (
						<TabPanel
							key={`kontrol-${control.sort}`}
							className="w-100"
						>
							<TabProcedure
								procedures={control.prosedur}
								controlId={control.id}
								isLeader={isLeader}
								isApproval={isApproval}
								isAuditor={isAuditor}
								approvalStatus={approvalStatus}
								pegawaiId={pegawaiId}
								approvalKKAStatus={approvalKKAStatus}
								approvalKKAStatusName={approvalKKAStatusName}
								setAction={setAction}
								buttonModalReff={buttonModalReff}
								rejectedList={rejectedList}
								approvalValues={approvalValues}
								setModalId={setModalId}
								handleReject={handleReject}
								setMessageList={setMessageList}
							/>
						</TabPanel>
					))}
				</div>
			</div>
		</Tabs>
	);
};

export default TabControl;
