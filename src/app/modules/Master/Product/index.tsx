import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import productApi from '../../Helper/services/api/productApi';
import categoryApi from '../../Helper/services/api/categoryApi';
import varianApi from '../../Helper/services/api/varianApi';

import { formProduct, initialValues } from './initValues';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { alertAfterAction } from '../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
import { MenuComponent } from '../../../../_metronic/assets/ts/components';
import View from './view';
import { deleteHelper, saveHelper } from '../../Helper/Action/actionHandler';

type Props = {
	pageTitle: string;
	breadCrumb: any;
};

const Index = ({ breadCrumb, pageTitle }: Props) => {
	const [search, setSearch] = useState<string>('');
	const [timer, setTimer] = useState<any>(null);
	const [page, setPage] = useState<any>({
		currentPage: 1,
		totalPage: 0,
		totalRows: 0,
		perPage: 10,
	});
	const [rowsPerPage, setRowsPerPage] = useState<number>(10);
	const [currentPage, setCurrentPage] = useState<number>(1);
	// form requirements
	const [formLoading, setFormLoading] = useState<boolean>(false);
	const newInitialValues = formProduct;
	const [initialValues, setInitialValues] = useState<any>(newInitialValues);

	// Get categories list for dropdown
	const { data: categoriesList } = useQuery(
		'categoriesList',
		() => categoryApi.getCategories(1, 100),
		{
			refetchOnWindowFocus: false,
		}
	);

	// Get varians list for dropdown
	const { data: variansList } = useQuery(
		'variansList',
		() => varianApi.getVarians(1, 100),
		{
			refetchOnWindowFocus: false,
		}
	);

	const {
		data: productList,
		isLoading: productListLoading,
		refetch: productListRefetch,
	} = useQuery(
		['productList', search, currentPage, rowsPerPage],
		() => productApi.getProducts(currentPage, rowsPerPage, search),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	// State to track deleted varians
	const [deletedVarians, setDeletedVarians] = useState<string[]>([]);

	const editHandler = async (id: string) => {
		setFormLoading(true);
		setDeletedVarians([]); // Reset deleted varians on edit
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/products/${id}`,
			headers: headersDefault,
		}).then((response) => {
			if (response?.data?.success || !response?.data?.error) {
				setFormLoading(false);
				const productData = response?.data?.data;
				// Map the response data to match form structure
				const formattedData = {
					product_id: productData.product_id || '',
					product_code: productData.product_code || '',
					product_name: productData.product_name || '',
					product_category_id: productData.product_category_id || '',
					product_desc: productData.product_desc || '',
					product_photo: productData.product_photo || '',
					varians: [],
				};
				// Handle different possible varian field names from API
				let varians = productData.varian || productData.product_varians || productData.ProductVarians || [];
				// Map varians to form structure
				if (varians && varians.length > 0) {
					formattedData.varians = varians.map((varian: any) => ({
						varian_id: varian.varian_id || varian.product_varian_id || '',
						varian_name: varian.varian_name || '',
						product_varian_price: Number(varian.product_varian_price || 0),
						product_varian_qty_booth: Number(varian.product_varian_qty_booth || varian.product_varian_qty || 0),
					}));
				} else {
					// If no varians, provide default empty varian
					formattedData.varians = [
						{
							varian_name: '',
							product_varian_price: 0,
							product_varian_qty_booth: 0,
						},
					];
				}

				setInitialValues(formattedData);
			}
		}).catch((error) => {
			console.error('Error fetching product:', error);
			setFormLoading(false);
		});
	};

	const deleteHandler = (id: string) => {
		deleteHelper({
			url: `${getBaseUrl()}/products/${id}`,
			confirm: true,
			callback: (response: any) => {
				if (response.success || !response.error) {
					alertAfterAction(
						'Product',
						response?.message,
						true,
						'success'
					);
					productListRefetch();
					MenuComponent.reinitialization();
				} else {
					alertAfterAction(
						'Product',
						response?.message,
						true,
						'error'
					);
				}
			},
		});
	};

	const saveHandler = async (data: any, resetForm: any, type: string) => {
		// Delete removed varians first
		if (deletedVarians.length > 0) {
			try {
				await Promise.all(
					deletedVarians.map((id) => varianApi.deleteVarian(id))
				);
			} catch (error) {
				console.error('Error deleting varians:', error);
				// Continue with saving product even if some deletions fail?
				// Or stop? For now, we'll log and continue.
			}
		}

		const formData = new FormData();
		formData.append('product_code', data.product_code);
		formData.append('product_name', data.product_name);
		formData.append('product_category_id', data.product_category_id);
		formData.append('product_desc', data.product_desc);

		if (data.image) {
			formData.append('image', data.image);
		}

		const varians = data.varians.map((varian: any) => {
			const varianData: any = {
				varian_name: varian.varian_name,
				product_varian_price: Number(varian.product_varian_price),
				product_varian_qty_booth: Number(varian.product_varian_qty_booth),
			};

			// Include varian_id if editing existing varian
			if (varian.varian_id) {
				varianData.varian_id = varian.varian_id;
			}

			return varianData;
		});

		formData.append('varians', JSON.stringify(varians));

		saveHelper({
			url:
				type === 'add'
					? `${getBaseUrl()}/products`
					: `${getBaseUrl()}/products/${data.product_id}`,
			method: type === 'add' ? 'POST' : 'PUT',
			dataForm: formData,
			callback: (response: any) => {
				if (response.success || !response.error) {
					alertAfterAction(
						'Product',
						response?.message,
						true,
						'success'
					);
					resetForm();
					setInitialValues(newInitialValues);
					setDeletedVarians([]); // Clear deleted varians
					productListRefetch();
					MenuComponent.reinitialization();
					// Close modal programmatically
					const modalElement = document.getElementById('kt_modal_form_product');
					if (modalElement) {
						const modal = window.bootstrap?.Modal?.getInstance(modalElement);
						if (modal) {
							modal.hide();
						} else {
							// Fallback: click the close button
							const closeBtn = modalElement.querySelector('[data-bs-dismiss="modal"]') as HTMLElement;
							if (closeBtn) {
								closeBtn.click();
							}
						}
					}
				} else {
					alertAfterAction(
						'Product',
						response?.message,
						true,
						'error'
					);
				}
			},
		});
	};

	const searchHandler = (e: any) => {
		const { value } = e.target;
		clearTimeout(timer);
		const newTimer = setTimeout(() => {
			setSearch(value);
			setCurrentPage(1);
		}, 1500);
		setTimer(newTimer);
	};

	const formatter = new Intl.NumberFormat('id-ID', {
		style: 'currency',
		currency: 'IDR',
		minimumFractionDigits: 0,
	});

	const columns: TableColumn<any>[] = [
		{
			name: 'No',
			width: '70px',
			cell: (row, index) => {
				const pageIndex = (currentPage - 1) * rowsPerPage;
				return <>{pageIndex + index + 1}</>;
			},
		},
		{
			name: 'Code',
			selector: (row) => row.product_code,
			sortable: true,
			width: '120px',
		},
		{
			name: 'Name',
			selector: (row) => row.product_name,
			sortable: true,
		},
		{
			name: 'Category',
			selector: (row) => row.category_name || '-',
			width: '150px',
		},
		{
			name: 'Description',
			selector: (row) => row.product_desc || '-',
			cell: (row) => (
				<div
					style={{
						whiteSpace: 'nowrap',
						overflow: 'hidden',
						textOverflow: 'ellipsis',
						maxWidth: '200px',
					}}
					title={row.product_desc}
				>
					{row.product_desc || '-'}
				</div>
			),
		},
		{
			name: 'Varians',
			width: '100px',
			cell: (row) => (
				<span className="badge badge-light-primary">
					{row.varian?.length || 0} varian(s)
				</span>
			),
		},
		{
			name: 'Action',
			width: '150px',
			cell: (row) => (
				<>
					<button
						onClick={() => editHandler(row.product_id)}
						className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
						data-bs-toggle="modal"
						data-bs-target="#kt_modal_form_product"
					>
						<i className="bi bi-pencil-fill fs-4"></i>
					</button>
					<button
						onClick={() => deleteHandler(row.product_id)}
						className="btn btn-icon btn-bg-light btn-active-color-danger btn-sm me-1"
					>
						<i className="bi bi-trash-fill fs-4"></i>
					</button>
					<Link
						to={`/master-data/products/${row.product_id}`}
						className="btn btn-icon btn-bg-light btn-active-color-info btn-sm"
					>
						<i className="bi bi-eye-fill fs-4"></i>
					</Link>
				</>
			),
		},
	];

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				productList={productList?.data || []}
				productListLoading={productListLoading}
				columns={columns}
				page={page}
				initialValues={initialValues}
				setInitialValues={setInitialValues}
				newInitialValues={newInitialValues}
				saveHandler={saveHandler}
				searchHandler={searchHandler}
				setCurrentPage={setCurrentPage}
				formLoading={formLoading}
				categoriesList={categoriesList?.data || []}
				variansList={variansList?.data || []}
				setDeletedVarians={setDeletedVarians}
			/>
		</>
	);
};

export default Index;
