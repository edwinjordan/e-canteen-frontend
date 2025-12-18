/* eslint-disable @typescript-eslint/naming-convention */
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import Swal from 'sweetalert2';
import { url, headers, token } from '../CustomHelper';

const LoadRisk = (props: any) => {
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [defaultActiveRisk, setDefaultActiveRisk] = useState<any>([]);
	const [activeInputFields, setactiveInputFields] = useState<any>([]);
	const [riskFactor, setRiskFactor] = useState<any>([]);
	const [riskLabel, setRiskLabel] = useState<any>([]);
	const [loader, setLoader] = useState<boolean>(true);

	const loadResikoAktif = async () => {
		setLoader(true);
		await axios({
			method: 'GET',
			url: `${url}/kriteria-resiko-grup/${props?.kriteriaGrup}`,
			headers,
		})
			.then((res) => {
				setDefaultActiveRisk(res);
				setactiveInputFields([]);
				res.data.data.kriteriaResiko.forEach((detail: any) => {
					setactiveInputFields((prevInputFields: any) => [
						...prevInputFields,
						{
							...detail,
							id: uuidv4().replace(/-/gi, ''),
							nilai: 0,
							bobot: detail.bobot,
							kriteriaId: detail.id,
							total:
								parseInt(detail.nilai) *
								(parseInt(detail.bobot) / 100),
							keterangan: '',
						},
					]);
				});
				setLoader(false);
			})
			.catch(() => console.warn('Error Load Risk Aktif!'));
	};

	const whatLabel = () => {
		props.levelRisk.forEach((item: any) => {
			if (
				riskFactor >= item.level_resiko_awal &&
				riskFactor <= item.level_resiko_akhir
			) {
				setRiskLabel(item);
			}
		});
	};

	useEffect(() => {
		loadResikoAktif();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [props.year, props.keyId]);

	useEffect(() => {
		whatLabel();
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [activeInputFields]);

	useEffect(() => {
		setRiskFactor(0);
		activeInputFields?.forEach((inputField: any) => {
			setRiskFactor(
				(prevRiskFactor: number) =>
					prevRiskFactor +
					parseInt(inputField.nilai || 0) *
						(parseInt(inputField.bobot) / 100)
			);
		});
	}, [activeInputFields]);

	const addFields = () => {
		const newFields = {
			id: uuidv4().replace(/-/gi, ''),
			kriteria_id: '',
			nilai: 0,
			bobot: 0,
			total: 0,
			keterangan: '',
		};
		setactiveInputFields([...activeInputFields, newFields]); //set it new template to inputFileds State
	};

	//handleChange for inputFields reassign new values
	const handleFormChange = (id: any, event: any, isCombo = false) => {
		setactiveInputFields((prevInputField: any) => {
			let myBobot = 0;
			const index = activeInputFields.findIndex(
				(inputField: any) => inputField.id === id
			);
			const newInputFields = [...prevInputField];
			if (isCombo) {
				// eslint-disable-next-line array-callback-return
				props.option.map((item: any) => {
					if (item.kriteria_resiko_id === event.target.value) {
						myBobot = item.kriteria_resiko_bobot;
					}
				});
				newInputFields[index].bobot = myBobot;
			}
			newInputFields[index][event.target.name] = event.target.value;
			newInputFields[index].total =
				parseInt(newInputFields[index].nilai || 0) *
				(parseInt(newInputFields[index].bobot) / 100);
			return newInputFields;
		});
	};

	const removeFields = (id: any) => {
		let _activeInputFields = [...activeInputFields];
		_activeInputFields = _activeInputFields.filter(
			(item: any) => item.id !== id
		);
		setactiveInputFields(_activeInputFields);
	};

	const handleFormSubmit = async (e: any) => {
		e.preventDefault();
		const formData = new FormData();
		formData.append('tahun', props.year);
		formData.append('auditeId', props.keyId);
		formData.append('kriteriaResikoGrupId', props.kriteriaGrup);
		formData.append('levelResikoGrupId', props.levelResikoGrup);
		formData.append('nilai', riskFactor);
		formData.append('detail', JSON.stringify(activeInputFields));
		console.log(activeInputFields);
		await axios({
			method: 'POST',
			url: `${url}/resiko-penilaian/${
				props.penilaianId === null ? '' : props.penilaianId
			}`,
			headers: {
				'Content-Type': 'multipart/form-data', //content type of JSON payload
				Authorization: `Bearer ${token}`, //bearer from token user auth
			},
			data: formData,
		})
			.then((res) => {
				console.log(res);

				res.data.code === 201 || res.data.code === 200
					? Swal.fire({
							icon: 'success',
							iconColor: '#30B76B',
							html: '<b class="fw-bolder fs-4">Saved!</b>',
							timer: 2200,
							customClass: {
								icon: 'no-border',
							},
							confirmButtonText: 'Back',
							confirmButtonColor: '#133C69',
					  })
					: Swal.fire({
							icon: 'error',
							title: 'Failed to Save!',
					  });
				props.selectActiveRisk(false);
			})
			.catch((res) => console.warn(res));
	};

	return (
		<form onSubmit={handleFormSubmit}>
			<table className="w-100">
				<thead>
					<tr key={'header'} className="text-center">
						<th
							className="border border-1 bg-white rounded-0 h-50px"
							style={{ verticalAlign: 'middle' }}
						>
							{' '}
						</th>
						<th
							className="border border-1 bg-white rounded-0 h-50px"
							style={{ verticalAlign: 'middle' }}
						>
							Criteria
						</th>
						<th
							className="border border-1 bg-white rounded-0 h-50px"
							style={{ verticalAlign: 'middle' }}
						>
							Evaluation
						</th>
						<th
							className="border border-1 bg-white rounded-0 h-50px"
							style={{ verticalAlign: 'middle' }}
						>
							Bobot
						</th>
						<th
							className="border border-1 bg-white rounded-0 h-50px"
							style={{ verticalAlign: 'middle' }}
						>
							Total
						</th>
						<th
							className="border border-1 bg-white rounded-0 h-50px"
							style={{ verticalAlign: 'middle' }}
						>
							Information
						</th>
					</tr>
				</thead>
				<tbody>
					{activeInputFields?.map((item: any) => {
						return (
							<tr key={item.id} className="bg-light w-100">
								<td
									className="w-50px text-center bg-white border border-1"
									onClick={() => {
										removeFields(item.id);
									}}
								>
									<i className="bi bi-dash-square-fill fs-6 text-danger cursor-pointer" />
								</td>
								<td className="border border-1 bg-white">
									<select
										name="kriteriaId"
										id="kriteriaId"
										className="form-select border-0"
										required
										onChange={(event: any) =>
											handleFormChange(
												item.id,
												event,
												true
											)
										}
										value={item.kriteriaId}
									>
										{props.option.map(
											(item: any, index: React.Key) => {
												return (
													<option
														key={index}
														value={
															item.kriteria_resiko_id
														}
													>
														{
															item.kriteria_resiko_name
														}
													</option>
												);
											}
										)}
									</select>
								</td>
								<td className="border border-1 bg-white px-2">
									<input
										type="number"
										name="nilai"
										id="nilai"
										placeholder="1-10"
										value={item.nilai}
										onWheel={(e: any) => e.target.blur()}
										onChange={(event) =>
											handleFormChange(item.id, event)
										}
										className="form-control border border-1 p-1 text-end"
										required
									/>
								</td>
								<td className="border border-1 bg-white">
									<div className="d-flex flex-center gap-1 px-3">
										<input
											type="number"
											name="bobot"
											id="bobot"
											className="form-control border-0 rounded-0 px-0 text-end"
											value={item.bobot}
											readOnly
										/>{' '}
										%
									</div>
								</td>
								<td>
									<input
										type="text"
										required
										className="form-control bg-white border-0 rounded-0 text-center"
										value={
											isNaN(item.total) ? 0 : item.total
										}
										readOnly
									/>
								</td>
								<td className="border border-1 bg-white px-2">
									<input
										type="text"
										placeholder="Information.."
										className="form-control p-1 min-w-100px text-end"
										value={item.keterangan}
										onChange={(event) =>
											handleFormChange(item.id, event)
										}
										name="keterangan"
										id="keterangan"
									/>
								</td>
							</tr>
						);
					})}
					<tr
						className={
							props.option.length === activeInputFields?.length
								? 'd-none'
								: ''
						}
					>
						<td
							colSpan={6}
							className="border border-1 bg-white h-50px p-0"
							style={{ verticalAlign: 'middle' }}
						>
							<button
								type="button"
								onClick={addFields}
								className="btn btn-light w-100 rounded-0 text-start d-flex align-items-center"
							>
								<i className="bi bi-plus-circle-fill text-success fs-6" />
								Add New Criteria
							</button>
						</td>
					</tr>
					<tr>
						<td
							className="border border-1 bg-white rounded-0 text-end p-3"
							colSpan={4}
						>
							<span className="fs-4 fw-bolder">Risk Factor</span>
						</td>
						<td className="border border-1 bg-white rounded-0 text-center">
							<span className="fs-4 fw-bolder">{riskFactor}</span>
						</td>
						<td className="border border-1 bg-white rounded-0 text-center">
							<span
								className="badge py-3 text-white"
								style={{
									background: `${riskLabel.level_resiko_color}`,
								}}
							>
								{riskLabel.level_resiko_name}
							</span>
						</td>
					</tr>
				</tbody>
			</table>
			<div className="w-100 d-flex justify-content-end mt-8 gap-4">
				<button
					onClick={() => props.selectActiveRisk(false)}
					type="button"
					className={`btn bbtn btn-outline btn btn-outline-danger me-3 d-flex align-items-center`}
				>
					Cancel
				</button>
				<button className="btn btn-warning me-3 text-dark d-flex align-items-center gap-1">
					<i className="fi fi-rs-time-past fs-6 text-black" />
					History
				</button>
				<button
					type="submit"
					className="btn btn-primary d-flex align-items-center gap-4"
				>
					{' '}
					Save
				</button>
			</div>
		</form>
	);
};

export default LoadRisk;
