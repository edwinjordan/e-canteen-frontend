import React from 'react';
import { useQuery } from 'react-query';
import { useNavigate, useParams } from 'react-router-dom';
import auditRealApi from '../../../Helper/services/api/auditRealApi';
import View from './View';
import lhaApi from '../../../Helper/services/api/lhaApi';

const DetailReviewAuditPreparation: React.FC = () => {
	const { id } = useParams();

	const { data: dataAuditReal, isLoading: loaderAuditReal } = useQuery(
		['audit-real', id],
		() => auditRealApi.getAuditReal(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const { data: auditors } = useQuery(
		['auditors', id],
		() => auditRealApi.getAuditor(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	const { data: proses } = useQuery(
		['proses', id],
		() => lhaApi.getDetailAudit(id ? id : ''),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	return (
		<div className="modal fade" tabIndex={-1} id="detailAudit">
			<div className="modal-dialog modal-xl modal-dialog-centered ">
				<div className="modal-content h-full">
					<div className="modal-body py-2 mx-3 overflow-auto">
						<div className="card-body pt-5 ">
							<View
								auditors={auditors?.data}
								dataAuditReal={dataAuditReal}
								proses={proses}
								isLoading={loaderAuditReal}
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DetailReviewAuditPreparation;
