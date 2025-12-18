import React from 'react';

type Props = {
	audit?: any;
	auditors?: Array<TeamAndMember>;
};

const Team: React.FC<Props> = ({ audit, auditors }) => {
	return (
		<>
			<h5 className="py-5 px-5 border border-top-0 border-left-0 border-right-0">
				Team & Authority
			</h5>
			<div className="row px-10 min-h-80px d-flex align-items-center border border-top-0 border-left-0 border-right-0">
				<div className="col-4">
					<div className="col-lg-8 d-flex align-items-center pt-3 offset-0">
						<p className="w-50 fw-semibold text-muted">
							Team Leader
						</p>
						<p className="w-50 fw-semibold">
							{audit?.teamLeadName}
						</p>
					</div>
				</div>
				<div className="col-8">
					{auditors
						?.sort(
							(firstAuditor: any, secondAuditor: any) =>
								Number(firstAuditor.sort) -
								Number(secondAuditor.sort)
						)
						?.map((item: any, index: number) => {
							if (item?.sort != 0) {
								return (
									<div
										key={index}
										className={
											item?.sort > 2
												? `col-lg-4 d-flex align-items-center pt-3 offset-4`
												: `col-lg-4 d-flex align-items-center pt-3 offset-0`
										}
									>
										<p className="w-50 fw-semibold text-muted">
											Team Member {index}
										</p>
										<p className="w-50 fw-semibold">
											{' '}
											{item?.pegawaiName}
										</p>
									</div>
								);
							}
						})}
				</div>
			</div>
		</>
	);
};

export default Team;
