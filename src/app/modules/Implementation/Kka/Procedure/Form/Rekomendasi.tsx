import { Field } from 'formik';
import React from 'react';
import { useQuery } from 'react-query';
import auditeesApi from '../../../../Helper/services/api/auditeesApi';

type Props = {
	value: Array<RekomendasiType>;
	index: number;
	remove: any;
};

const Rekomendasi: React.FC<Props> = ({ index, value, remove }) => {
	//get All Auditees on Combobox
	const { data: comboAuditees } = useQuery(
		['comboAuditees'],
		() => auditeesApi.getAuditeesComboBox(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {},
		}
	);

	return (
		<React.Fragment>
			{value?.map((item: RekomendasiType, indexRekomendasi: number) => {
				return (
					<tr
						key={indexRekomendasi}
						className="overflow-auto align-middle h-25px"
					>
						<td className="text-end">{indexRekomendasi + 1}.</td>
						<td>
							<Field
								name={`data.[${index}].rekomendasi[${indexRekomendasi}].deskripsi`}
								placeholder="Insert recommendation"
								as="textarea"
								className="form-control form-control-sm form-control-solid overflow-auto"
								rows={5}
							/>
						</td>
						<td>
							<Field
								name={`data.[${index}].rekomendasi[${indexRekomendasi}].auditeId`}
								as="select"
								className="form-select form-select-sm form-select-solid"
							>
								<option value="">Select Auditee</option>
								{comboAuditees?.data?.map(
									(auditee: any, index: number) => (
										<option value={auditee.id} key={index}>
											{auditee.name}
										</option>
									)
								)}
							</Field>
						</td>
						<td className="p-0">
							<i
								className={`fi fi-rs-trash text-danger fs-6 cursor-pointer`}
								onClick={() => remove(indexRekomendasi)}
							/>
						</td>
					</tr>
				);
			})}
		</React.Fragment>
	);
};

export default Rekomendasi;
