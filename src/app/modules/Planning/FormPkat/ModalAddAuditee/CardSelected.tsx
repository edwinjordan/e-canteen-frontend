import React from 'react';
import { Link } from 'react-router-dom';
import {
	removeIdUnitLocalStorage,
	removeNewPKATLocalStorage,
	setIdUnitLocalStorage,
	getNewPKATLocalStorage,
	setNewPKATLocalStorage,
} from './_helper';
import { IPKATRequestForm } from './_model';
import { usePerencanaan } from '../../PerencanaanContext';

interface Props {
	values: any
	setFieldValue: any
}

const CardSelected: React.FC<Props> = ({values, setFieldValue}) => {
	const { auditPlan, setAuditPlan } = usePerencanaan();

	const tempAuditPlanLocalStorage = JSON.parse(
		localStorage.getItem('idUnit') ?? '[]'
	);

	const removeSelected = (item: PlanningAssessementType) => {
		setAuditPlan((prev: PlanningAssessementType[]) => {
			const temp = tempAuditPlanLocalStorage.filter(
				(val: any) => val.auditeId !== item.auditeId
			);

			const tempNewPKATLocalStorage = getNewPKATLocalStorage();

			if (
				tempNewPKATLocalStorage !== null &&
				tempNewPKATLocalStorage !== '[]' &&
				tempNewPKATLocalStorage !== '{}'
			) {
				const tempNewPKATParsed: IPKATRequestForm = JSON.parse(
					tempNewPKATLocalStorage
				);
				const tempAuditeFiltered = tempNewPKATParsed.audit.filter(
					(val) => val.auditeId !== item.auditeId
				);
				
				setNewPKATLocalStorage({
					...tempNewPKATParsed,
					audit: tempAuditeFiltered,
				});
			}
			

			setIdUnitLocalStorage(temp);
			return prev.filter((val: any) => val.auditeId !== item.auditeId);
		});
	};

	const handleRemoveAllAuditPlan = () => {
		setAuditPlan([]);
		removeIdUnitLocalStorage();
		removeNewPKATLocalStorage();
		setFieldValue('audit', [])
	};
	
	return (
		<div
			className={`card shadow-sm h-300px sticky-bottom bg-white
			${values?.audit?.length > 0 ? '' : ' d-none'}`}
			style={{ bottom: '0px', zIndex: 104 }}
		>
			<div className="card-header d-flex align-items-center">
				<h4>Selected Auditee</h4>
				<button
					className="btn fs-underline"
					type="button"
					onClick={handleRemoveAllAuditPlan}
				>
					Remove All
				</button>
			</div>
			<div className="card-body max-h-200px overflow-auto">
				<table className="table table-row-bordered w-100">
					<tbody>
						{values?.audit?.map((item: any, index: number) => (
							<tr key={item.auditeId}>
								<td className="ps-3">
									<div className="d-flex flex-column">
										<span className="text-muted fs-8">
											{item.auditePath?.map(
												(
													itemPath: string,
													itemPathIndex: number
												) =>
													itemPath && (
														<label
															key={itemPathIndex}
														>{`${itemPath} >`}</label>
													)
											)}
										</span>
										<span className="fw-semibold">
											{item.auditeName}
										</span>
									</div>
								</td>
								<td
									className="w-100px"
									style={{ color: item.color }}
								>
									<div className="fw-bold d-flex flex-column">
										<span className="d-flex justify-content-center">
											{item.nilai}
										</span>
										<span className="d-flex justify-content-center">
											{item.level}
										</span>
									</div>
								</td>
								<td
									className="w-10px text-center p-3 w-50px cursor-pointer"
									onClick={() => {
													removeSelected(item); 
													const newAudit = [...values.audit];
													newAudit.splice(index, 1);
													setFieldValue('audit', newAudit);
												}}
								>
									<i className="fi fi-rs-trash fs-6 text-danger" />
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
			<div className="card-footer d-flex justify-content-end">
				<button
					type='button'
					className="btn btn-sm btn-outline btn-outline-danger me-3"
					data-bs-dismiss="modal" 
					aria-label="Close"
				>
					Cancel
				</button>
				<button
					type='button'
					className="btn btn-sm btn-primary"
					data-bs-dismiss="modal" aria-label="Close"
				>
					<i className="fi fi-rs-plus fs-6 pe-4" />
					New Audit Plan
				</button>
			</div>
		</div>
	);
};

export default CardSelected;
