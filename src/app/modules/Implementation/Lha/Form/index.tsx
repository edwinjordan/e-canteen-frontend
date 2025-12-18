import React, { useState } from 'react';
import View from './View';
import { useNavigate } from 'react-router-dom';
import { TableColumn } from 'react-data-table-component';
import { toAbsoluteUrl } from '../../../../../_metronic/helpers';
import { useMutation, useQuery } from 'react-query';
import lhaApi from '../../../Helper/services/api/lhaApi';
import { Field } from 'formik';
import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';

const AddLhaPage = () => {
	const navigate = useNavigate();
	const [page, setPage] = useState<any>({});
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [initialValues, setInitialValues] = useState({});
	const [selectedRow, setSelectedRow] = useState<any>();
	const [disablePartialGenerate, setDisablePartialGenerate] = useState(false);

	const navigateTo = useNavigate();

	const { data: addLhaList, refetch: addLhaListRefetch } = useQuery(
		['addLhaList'],
		() => lhaApi.getAddLhaList(),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	const { isLoading: loadingGenerateLha, mutate: generateLha } = useMutation(
		(data: any) => lhaApi.generateLha(data),
		{
			onSuccess: (res) => {
				alertAfterAction(
					'Generate Final Report',
					res?.message,
					res?.success
				);
				res?.success ? navigateTo(-1) : null;
			},
			onError: () => { },
		}
	);

	const columns: TableColumn<LhaAdd>[] = [
		{
			name: 'No',
			sortable: false,
			selector: (row: LhaAdd) => row.id,
			width: '5%',
			cell: (row: LhaAdd, rowIndex: number) => {
				return (
					<div>
						<Field
							type="checkbox"
							name={`lha-${row.id}`}
							className="form-check form-check-sm"
						/>
					</div>
				);
			},
		},
		{
			name: 'Task.',
			sortable: true,
			selector: (row: LhaAdd) => row.judul,
			width: '50%',
			cell: (row: LhaAdd, rowIndex: number) => {
				return (
					<div>
						<small className="d-block">{row.noLha}</small>
						<span className="fw-bold d-block ">{row.judul}</span>
						<span>
							Period: {row.start} s/d {row.end}
						</span>
					</div>
				);
			},
		},
		{
			name: 'Team Lead',
			sortable: true,
			selector: (row: any) => row.teamLeadId,
			width: '15%',
			cell: (row: any, rowIndex: number) => {
				return (
					<div>
						<img
							src={toAbsoluteUrl('media/avatars/150-3.jpg')}
							alt=""
							className="rounded-pill w-25px me-5"
						/>
						<span>{row.teamLeadName}</span>
					</div>
				);
			},
		},
		{
			name: 'Action.',
			sortable: false,
			selector: (row: LhaAdd) => row.id,
			width: '15%',
			cell: (row: LhaAdd, rowIndex: number) => (
				<button
					type="button"
					className="btn btn-sm btn-primary"
					data-bs-toggle="modal"
					data-bs-target="#generateModal"
					onClick={() => setSelectedRow(row)}
					disabled={disablePartialGenerate}
				>
					Generate
				</button>
			),
		},
	];

	const toSelect = () => {
		if (disablePartialGenerate) {
			return;
		}
		if (selectedRow !== undefined) {
			generateLha({
				data: [
					{
						auditId: selectedRow?.id,
					},
				],
			});
		}
	};

	const changeHandler = (event: any, formValues: any) => {
		formValues[event.target.name] = event.target.checked;
		let checkedInputTotal = 0;
		Object.entries(formValues).forEach(([key, value]) => {
			if (key.includes('lha-') && value === true) {
				checkedInputTotal++;
			}
		});

		if (checkedInputTotal > 0) {
			setDisablePartialGenerate(true);
		} else {
			setDisablePartialGenerate(false);
		}
	};

	const submitHandler = (values: any) => {
		const payload = {
			data: [],
		} as any;
		Object.entries(values).forEach(([key, value]) => {
			if (key.includes('lha-') && value === true) {
				payload.data.push({
					auditId: key.split('-')[1],
				});
			}
		});

		generateLha(payload);
	};

	return (
		<View
			initialValues={initialValues}
			data={addLhaList?.data}
			columns={columns}
			navigate={navigate}
			disableAllGenerate={!disablePartialGenerate}
			changeHandler={changeHandler}
			submitHandler={submitHandler}
			toSelect={toSelect}
			selectedRow={selectedRow}
		/>
	);
};

export default AddLhaPage;
