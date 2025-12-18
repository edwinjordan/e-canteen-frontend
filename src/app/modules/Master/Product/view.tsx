import React from 'react';
import DataTable from 'react-data-table-component';
import Form from './form';

type viewProps = {
	productList: any;
	productListLoading: boolean;
	columns: any;
	page: any;
	initialValues: any;
	setInitialValues: any;
	newInitialValues: any;
	saveHandler: any;
	searchHandler: any;
	setCurrentPage: any;
	formLoading: boolean;
	categoriesList: any;
	variansList: any;
	setDeletedVarians?: any;
};

const View = ({
	productList,
	productListLoading,
	columns,
	page,
	initialValues,
	setInitialValues,
	newInitialValues,
	saveHandler,
	searchHandler,
	setCurrentPage,
	formLoading,
	categoriesList,
	variansList,
	setDeletedVarians,
}: viewProps) => {
	return (
		<>
			<div className="card">
				<div className="card-header border-0 pt-6">
					<div className="card-title">
						<div className="d-flex align-items-center position-relative my-1">
							<span className="svg-icon svg-icon-1 position-absolute ms-6">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
								>
									<rect
										opacity="0.5"
										x="17.0365"
										y="15.1223"
										width="8.15546"
										height="2"
										rx="1"
										transform="rotate(45 17.0365 15.1223)"
										fill="currentColor"
									/>
									<path
										d="M11 19C6.55556 19 3 15.4444 3 11C3 6.55556 6.55556 3 11 3C15.4444 3 19 6.55556 19 11C19 15.4444 15.4444 19 11 19ZM11 5C7.53333 5 5 7.53333 5 11C5 14.4667 7.53333 17 11 17C14.4667 17 17 14.4667 17 11C17 7.53333 14.4667 5 11 5Z"
										fill="currentColor"
									/>
								</svg>
							</span>
							<input
								type="text"
								data-kt-product-table-filter="search"
								className="form-control form-control-solid w-250px ps-14"
								placeholder="Search Product"
								onChange={searchHandler}
							/>
						</div>
					</div>
					<div className="card-toolbar">
						<div className="d-flex justify-content-end">
							<button
								type="button"
								className="btn btn-primary"
								data-bs-toggle="modal"
								data-bs-target="#kt_modal_form_product"
								onClick={() => setInitialValues(newInitialValues)}
							>
								<span className="svg-icon svg-icon-2">
									<svg
										xmlns="http://www.w3.org/2000/svg"
										width="24"
										height="24"
										viewBox="0 0 24 24"
										fill="none"
									>
										<rect
											opacity="0.5"
											x="11.364"
											y="20.364"
											width="16"
											height="2"
											rx="1"
											transform="rotate(-90 11.364 20.364)"
											fill="currentColor"
										/>
										<rect
											x="4.36396"
											y="11.364"
											width="16"
											height="2"
											rx="1"
											fill="currentColor"
										/>
									</svg>
								</span>
								Add Product
							</button>
						</div>
					</div>
				</div>
				<div className="card-body py-4">
					<DataTable
						columns={columns}
						data={productList}
						progressPending={productListLoading}
						pagination
						paginationServer
						paginationTotalRows={page?.totalRows}
						onChangePage={(page: any) => setCurrentPage(page)}
						paginationDefaultPage={page?.currentPage}
						paginationPerPage={page?.perPage}
						highlightOnHover
						striped
					/>
				</div>
			</div>
			<Form
				initialValues={initialValues}
				saveHandler={saveHandler}
				formLoading={formLoading}
				categoriesList={categoriesList}
				variansList={variansList}
				setDeletedVarians={setDeletedVarians}
			/>
		</>
	);
};

export default View;
