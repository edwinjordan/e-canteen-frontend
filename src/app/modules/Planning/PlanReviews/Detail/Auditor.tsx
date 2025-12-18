import React from 'react';

interface Props {
	data: any;
}

const Auditor: React.FC<Props> = ({ data }) => {
	return (
		<React.Fragment>
			{
				// eslint-disable-next-line array-callback-return
				data
					?.sort(
						(firstAuditor: any, secondAuditor: any) =>
							Number(firstAuditor.sort) -
							Number(secondAuditor.sort)
					)
					?.map((auditor: any, indexAuditor: number) => {
						return (
							<div
								key={indexAuditor}
								className={
									indexAuditor >= 2
										? `col-lg-4 d-flex align-items-center pt-3 offset-4`
										: `col-lg-4 d-flex align-items-center pt-3 offset-0`
								}
							>
								<p className="w-50 fw-semibold text-muted">
									{indexAuditor === 0
										? 'Team Leader'
										: `Team Member ${indexAuditor}`}
								</p>
								<p className="w-50"> {auditor.pegawaiName}</p>
							</div>
						);
					})
			}
		</React.Fragment>
	);
};

export default Auditor;
