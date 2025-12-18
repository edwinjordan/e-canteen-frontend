# Panduan Membuat Module Page Baru

## 📋 Overview
Panduan lengkap untuk membuat module page baru di Simawas Frontend, termasuk routing dan menu navigation.

---

## 🏗️ Struktur Module

### 1. **Folder Structure**
```
src/app/modules/[ModuleName]/[PageName]/
├── index.tsx           # Controller (State, Logic, Data Fetching)
├── view.tsx            # Presentation (UI Components)
├── form.tsx            # Form Modal (Formik + Yup)
├── initValues.ts       # Initial Form Values
└── loaderForm.tsx      # Form Loading State (Optional)
```

**Contoh:**
```
src/app/modules/Master/Customer/
├── index.tsx
├── view.tsx
├── form.tsx
├── initValues.ts
└── loaderForm.tsx
```

---

## 📝 Step-by-Step Implementation

### **STEP 1: Create Module Folder & Files**

#### 1.1 Create Folder
```bash
mkdir src/app/modules/Master/YourModule
```

#### 1.2 Create `initValues.ts`
```typescript
// src/app/modules/Master/YourModule/initValues.ts

export const formYourModule = {
	id: '',
	code: '',
	name: '',
	description: '',
	status: true,
};

export const initialValues = formYourModule;
```

#### 1.3 Create `index.tsx` (Controller)
```typescript
// src/app/modules/Master/YourModule/index.tsx

import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import yourModuleApi from '../../Helper/services/api/yourModuleApi';
import { formYourModule, initialValues } from './initValues';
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
	const [formLoading, setFormLoading] = useState<boolean>(false);
	const newInitialValues = formYourModule;
	const [initialValues, setInitialValues] = useState<any>(newInitialValues);

	// Fetch data with React Query
	const {
		data: dataList,
		isLoading: dataListLoading,
		refetch: dataListRefetch,
	} = useQuery(
		['yourModuleList', search, currentPage, rowsPerPage],
		() => yourModuleApi.getAll(currentPage, rowsPerPage, search),
		{
			refetchOnWindowFocus: false,
			onSuccess: (response) => {
				setPage(response.page);
				setRowsPerPage(response?.page?.perPage);
			},
		}
	);

	// Edit Handler
	const editHandler = async (id: string) => {
		setFormLoading(true);
		await axios({
			method: 'GET',
			url: `${getBaseUrl()}/your-endpoint/${id}`,
			headers: headersDefault,
		}).then((response) => {
			if (response?.data?.success || !response?.data?.error) {
				setFormLoading(false);
				setInitialValues(response?.data?.data);
			}
		});
	};

	// Delete Handler
	const deleteHandler = (id: string) => {
		deleteHelper({
			url: `${getBaseUrl()}/your-endpoint/${id}`,
			confirm: true,
			callback: (response: any) => {
				if (response.success || !response.error) {
					alertAfterAction('Module', response?.message, true, 'success');
					dataListRefetch();
					MenuComponent.reinitialization();
				} else {
					alertAfterAction('Module', response?.message, true, 'error');
				}
			},
		});
	};

	// Save Handler
	const saveHandler = (data: any, resetForm: any, type: string) => {
		const formData = new FormData();
		formData.append('code', data.code);
		formData.append('name', data.name);
		formData.append('description', data.description);
		formData.append('status', data.status.toString());

		saveHelper({
			url:
				type === 'add'
					? `${getBaseUrl()}/your-endpoint`
					: `${getBaseUrl()}/your-endpoint/${data.id}`,
			method: type === 'add' ? 'POST' : 'PUT',
			dataForm: formData,
			callback: (response: any) => {
				if (response.success || !response.error) {
					alertAfterAction('Module', response?.message, true, 'success');
					resetForm();
					setInitialValues(newInitialValues);
					dataListRefetch();
					MenuComponent.reinitialization();
				} else {
					alertAfterAction('Module', response?.message, true, 'error');
				}
			},
		});
	};

	// Search Handler with Debounce
	const searchHandler = (e: any) => {
		const { value } = e.target;
		clearTimeout(timer);
		const newTimer = setTimeout(() => {
			setSearch(value);
			setCurrentPage(1);
		}, 1500);
		setTimer(newTimer);
	};

	// Column Definitions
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
			selector: (row) => row.code,
			sortable: true,
		},
		{
			name: 'Name',
			selector: (row) => row.name,
			sortable: true,
		},
		{
			name: 'Status',
			selector: (row) => (row.status ? 'Active' : 'Inactive'),
			width: '100px',
		},
		{
			name: 'Action',
			width: '150px',
			cell: (row) => (
				<>
					<button
						onClick={() => editHandler(row.id)}
						className="btn btn-icon btn-bg-light btn-active-color-primary btn-sm me-1"
						data-bs-toggle="modal"
						data-bs-target="#kt_modal_form"
					>
						<i className="bi bi-pencil-fill fs-4"></i>
					</button>
					<button
						onClick={() => deleteHandler(row.id)}
						className="btn btn-icon btn-bg-light btn-active-color-danger btn-sm"
					>
						<i className="bi bi-trash-fill fs-4"></i>
					</button>
				</>
			),
		},
	];

	return (
		<>
			<PageTitle breadcrumbs={breadCrumb}>{pageTitle}</PageTitle>
			<View
				dataList={dataList?.data || []}
				dataListLoading={dataListLoading}
				columns={columns}
				page={page}
				initialValues={initialValues}
				setInitialValues={setInitialValues}
				newInitialValues={newInitialValues}
				saveHandler={saveHandler}
				searchHandler={searchHandler}
				setCurrentPage={setCurrentPage}
				formLoading={formLoading}
			/>
		</>
	);
};

export default Index;
```

#### 1.4 Create `view.tsx` (Presentation)
```typescript
// src/app/modules/Master/YourModule/view.tsx

import React from 'react';
import DataTable from 'react-data-table-component';
import Form from './form';

type viewProps = {
	dataList: any;
	dataListLoading: boolean;
	columns: any;
	page: any;
	initialValues: any;
	setInitialValues: any;
	newInitialValues: any;
	saveHandler: any;
	searchHandler: any;
	setCurrentPage: any;
	formLoading: boolean;
};

const View = ({
	dataList,
	dataListLoading,
	columns,
	page,
	initialValues,
	setInitialValues,
	newInitialValues,
	saveHandler,
	searchHandler,
	setCurrentPage,
	formLoading,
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
								className="form-control form-control-solid w-250px ps-14"
								placeholder="Search..."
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
								data-bs-target="#kt_modal_form"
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
								Add Data
							</button>
						</div>
					</div>
				</div>
				<div className="card-body py-4">
					<DataTable
						columns={columns}
						data={dataList}
						progressPending={dataListLoading}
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
			/>
		</>
	);
};

export default View;
```

#### 1.5 Create `form.tsx` (Modal Form)
```typescript
// src/app/modules/Master/YourModule/form.tsx

import React from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';
import LoaderForm from './loaderForm';

type Props = {
	initialValues: any;
	saveHandler: any;
	formLoading: any;
};

const FormComponent = ({ initialValues, saveHandler, formLoading }: Props) => {
	const validationSchema = Yup.object().shape({
		code: Yup.string().required('Code is required'),
		name: Yup.string().required('Name is required'),
	});

	return (
		<div className="modal fade" tabIndex={-1} id="kt_modal_form">
			<div className="modal-dialog">
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title">
							{initialValues.id ? 'Edit Data' : 'Add Data'}
						</h5>
						<div
							className="btn btn-icon btn-sm btn-active-light-primary ms-2"
							data-bs-dismiss="modal"
						>
							<span className="svg-icon svg-icon-2x">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									width="24"
									height="24"
									viewBox="0 0 24 24"
									fill="none"
								>
									<rect
										opacity="0.5"
										x="6"
										y="17.3137"
										width="16"
										height="2"
										rx="1"
										transform="rotate(-45 6 17.3137)"
										fill="currentColor"
									/>
									<rect
										x="7.41422"
										y="6"
										width="16"
										height="2"
										rx="1"
										transform="rotate(45 7.41422 6)"
										fill="currentColor"
									/>
								</svg>
							</span>
						</div>
					</div>
					{formLoading ? (
						<LoaderForm />
					) : (
						<Formik
							initialValues={initialValues}
							validationSchema={validationSchema}
							onSubmit={(values, { setSubmitting, resetForm }) => {
								saveHandler(values, resetForm, initialValues.id ? 'edit' : 'add');
								setSubmitting(false);
							}}
							enableReinitialize
						>
							{({ isSubmitting }) => (
								<Form>
									<div className="modal-body">
										<div className="mb-5">
											<label className="required form-label">Code</label>
											<Field
												type="text"
												name="code"
												className="form-control"
												placeholder="Enter code"
											/>
											<div className="text-danger mt-2">
												<ErrorMessage name="code" />
											</div>
										</div>
										<div className="mb-5">
											<label className="required form-label">Name</label>
											<Field
												type="text"
												name="name"
												className="form-control"
												placeholder="Enter name"
											/>
											<div className="text-danger mt-2">
												<ErrorMessage name="name" />
											</div>
										</div>
										<div className="mb-5">
											<label className="form-label">Description</label>
											<Field
												as="textarea"
												name="description"
												className="form-control"
												placeholder="Enter description"
												rows={3}
											/>
										</div>
									</div>
									<div className="modal-footer">
										<button
											type="button"
											className="btn btn-light"
											data-bs-dismiss="modal"
										>
											Close
										</button>
										<button
											type="submit"
											className="btn btn-primary"
											disabled={isSubmitting}
										>
											{!isSubmitting && 'Save'}
											{isSubmitting && (
												<span
													className="indicator-progress"
													style={{ display: 'block' }}
												>
													Please wait...{' '}
													<span className="spinner-border spinner-border-sm align-middle ms-2"></span>
												</span>
											)}
										</button>
									</div>
								</Form>
							)}
						</Formik>
					)}
				</div>
			</div>
		</div>
	);
};

export default FormComponent;
```

#### 1.6 Create `loaderForm.tsx` (Optional)
```typescript
// src/app/modules/Master/YourModule/loaderForm.tsx

import React from 'react';

const LoaderForm = () => {
	return (
		<div className="modal-body text-center py-10">
			<div className="spinner-border text-primary" role="status">
				<span className="visually-hidden">Loading...</span>
			</div>
			<p className="text-muted mt-3">Loading data...</p>
		</div>
	);
};

export default LoaderForm;
```

---

### **STEP 2: Create API Service**

```typescript
// src/app/modules/Helper/services/api/yourModuleApi.ts

import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const yourModuleApi = (() => {
	const BASE_URL = getBaseUrl();

	const getAll = async (page?: number, item?: number, search?: string) => {
		const params: any = {
			page: page ?? 1,
			item: item ?? 10,
		};
		if (search) {
			params.search = search;
		}

		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/your-endpoint`,
			headers: headersDefault,
			params,
		});
		return response.data;
	};

	const getById = async (id: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/your-endpoint/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	const create = async (data: FormData) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/your-endpoint`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const update = async (id: string, data: FormData) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/your-endpoint/${id}`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	const remove = async (id: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/your-endpoint/${id}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getAll,
		getById,
		create,
		update,
		remove,
	};
})();

export default yourModuleApi;
```

---

### **STEP 3: Add to Routing**

#### 3.1 Update Route File (e.g., `MasterRoutes.tsx`)

```typescript
// src/app/routing/MasterRoutes.tsx

import { Navigate, Routes, Route } from 'react-router-dom';
import { PageLink } from '../../_metronic/layout/core';
import YourModulePage from '../modules/Master/YourModule'; // Import module

const masterDataBreadcumbs: Array<PageLink> = [
	{
		title: 'Master Data',
		path: '/master-data',
		isSeparator: false,
		isActive: false,
	},
	{
		title: '',
		path: '',
		isSeparator: true,
		isActive: false,
	},
];

const MasterRoutes = () => (
	<Routes>
		<Route path="/" element={<Navigate to="/master-data/customers" />} />
		
		{/* Add your new route here */}
		<Route
			path="your-module"
			element={
				<YourModulePage
					breadCrumb={masterDataBreadcumbs}
					pageTitle="Your Module"
				/>
			}
		/>
		
		{/* Other routes... */}
	</Routes>
);

export default MasterRoutes;
```

#### 3.2 Ensure Route is Loaded in `PrivateRoutes.tsx`

```typescript
// src/app/routing/PrivateRoutes.tsx

const PrivateRoutes = () => {
	const MasterRoutes = lazy(() => import('./MasterRoutes'));

	return (
		<Routes>
			<Route element={<MasterLayout />}>
				{/* Master Data Routes */}
				<Route
					path="master-data/*"
					element={
						<SuspensedView>
							<MasterRoutes />
						</SuspensedView>
					}
				/>
				{/* ... other routes */}
			</Route>
		</Routes>
	);
};
```

---

### **STEP 4: Add to Sidebar Menu**

```typescript
// src/_metronic/layout/components/sidebar/sidebar-menu/SidebarMenuMain.tsx

import { SidebarMenuItemWithSub } from './SidebarMenuItemWithSub';
import { SidebarMenuItem } from './SidebarMenuItem';
import { toAbsoluteUrl } from '../../../../helpers';

const SidebarMenuMain = () => {
	return (
		<>
			{/* Master Data Menu */}
			<SidebarMenuItemWithSub
				to="/master-data"
				logo={toAbsoluteUrl('media/logos/database.svg')}
				title="Master Data"
			>
				{/* Add your new menu item here */}
				<SidebarMenuItem
					to="/master-data/your-module"
					logo={toAbsoluteUrl('media/logos/icon.svg')}
					title="Your Module"
					hasBullet={true}
					isChild={true}
				/>
				
				{/* Other menu items... */}
			</SidebarMenuItemWithSub>
		</>
	);
};

export { SidebarMenuMain };
```

---

## 🎯 Quick Checklist

- [ ] Create module folder structure
- [ ] Create `initValues.ts`
- [ ] Create `index.tsx` (controller)
- [ ] Create `view.tsx` (presentation)
- [ ] Create `form.tsx` (modal form)
- [ ] Create `loaderForm.tsx` (optional)
- [ ] Create API service file
- [ ] Add route to module route file (e.g., `MasterRoutes.tsx`)
- [ ] Verify route is loaded in `PrivateRoutes.tsx`
- [ ] Add menu item to `SidebarMenuMain.tsx`
- [ ] Test CRUD operations
- [ ] Test pagination and search
- [ ] Verify breadcrumbs display correctly

---

## 📂 Example File Paths

```
✅ Module Files:
src/app/modules/Master/YourModule/index.tsx
src/app/modules/Master/YourModule/view.tsx
src/app/modules/Master/YourModule/form.tsx
src/app/modules/Master/YourModule/initValues.ts
src/app/modules/Master/YourModule/loaderForm.tsx

✅ API Service:
src/app/modules/Helper/services/api/yourModuleApi.ts

✅ Routing:
src/app/routing/MasterRoutes.tsx
src/app/routing/PrivateRoutes.tsx

✅ Menu:
src/_metronic/layout/components/sidebar/sidebar-menu/SidebarMenuMain.tsx
```

---

## 🚀 Testing

1. **Start Development Server**
   ```bash
   pnpm dev
   ```

2. **Navigate to Module**
   - Open sidebar menu
   - Click on your module menu item
   - Verify page loads

3. **Test CRUD Operations**
   - ✅ Create: Click "Add Data" button
   - ✅ Read: View data in table
   - ✅ Update: Click edit icon
   - ✅ Delete: Click delete icon
   - ✅ Search: Type in search box
   - ✅ Pagination: Navigate pages

4. **Build for Production**
   ```bash
   pnpm build
   ```

---

## 📖 References

- **React Query**: [https://tanstack.com/query/v3/](https://tanstack.com/query/v3/)
- **Formik**: [https://formik.org/](https://formik.org/)
- **Yup Validation**: [https://github.com/jquense/yup](https://github.com/jquense/yup)
- **React Data Table**: [https://react-data-table-component.netlify.app/](https://react-data-table-component.netlify.app/)
- **DataTable Guide**: See `DATATABLE_GUIDE.md`

---

**Version:** 1.0.0  
**Last Updated:** 2024-11-17  
**Project:** Simawas Frontend
