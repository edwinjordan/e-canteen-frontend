# DataTable Implementation Guide - Simawas Frontend

## 📋 Overview
Panduan implementasi DataTable menggunakan `react-data-table-component` dengan server-side pagination untuk project Simawas Frontend.

## 📦 Package
```json
"react-data-table-component": "^7.4.7"
```

## 🏗️ Architecture Pattern

### 1. **Index Component** (Controller)
File: `src/app/modules/Master/[Module]/index.tsx`

**Responsibilities:**
- State management (pagination, search, form)
- Data fetching dengan React Query
- CRUD handlers (edit, delete, save)
- Column definitions
- Pass data ke View component

**Key States:**
```typescript
const [search, setSearch] = useState<string>('');
const [page, setPage] = useState<any>({
    currentPage: 1,
    totalPage: 0,
    totalRows: 0,
    perPage: 10,
});
const [rowsPerPage, setRowsPerPage] = useState<number>(10);
const [currentPage, setCurrentPage] = useState<number>(1);
const [formLoading, setFormLoading] = useState<boolean>(false);
const [initialValues, setInitialValues] = useState<any>(newInitialValues);
```

**React Query Implementation:**
```typescript
const {
    data: dataList,
    isLoading: dataListLoading,
    refetch: dataListRefetch,
} = useQuery(
    ['dataList', search, currentPage, rowsPerPage],
    () => api.getData(currentPage, rowsPerPage, search),
    {
        refetchOnWindowFocus: false,
        onSuccess: (response) => {
            setPage(response.page);
            setRowsPerPage(response?.page?.perPage);
        },
    }
);
```

**Column Definition Pattern:**
```typescript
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
        name: 'Name',
        selector: (row) => row.name,
        sortable: true,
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
```

**Search Handler with Debounce:**
```typescript
const searchHandler = (e: any) => {
    const { value } = e.target;
    clearTimeout(timer);
    const newTimer = setTimeout(() => {
        setSearch(value);
        setCurrentPage(1);
    }, 1500);
    setTimer(newTimer);
};
```

### 2. **View Component** (Presentation)
File: `src/app/modules/Master/[Module]/view.tsx`

**Responsibilities:**
- Render UI layout
- Display DataTable
- Search input
- Add button
- Modal form

**DataTable Props (Server-Side Pagination):**
```typescript
<DataTable
    columns={columns}
    data={dataList}
    progressPending={dataListLoading}
    pagination
    paginationServer
    paginationTotalRows={page?.totalRows}        // ⚠️ CRITICAL: Gunakan totalRows, bukan total
    onChangePage={(page: any) => setCurrentPage(page)}
    paginationDefaultPage={page?.currentPage}
    paginationPerPage={page?.perPage}            // ⚠️ CRITICAL: Tambahkan ini agar footer berfungsi
    highlightOnHover
    striped
/>
```

**Complete View Template:**
```typescript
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
                                {/* Search Icon SVG */}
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
                                    {/* Plus Icon SVG */}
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

### 3. **Form Component**
File: `src/app/modules/Master/[Module]/form.tsx`

**Responsibilities:**
- Form validation dengan Yup
- Form handling dengan Formik
- Modal UI

**Template:**
```typescript
import React from 'react';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import * as Yup from 'yup';

type Props = {
    initialValues: any;
    saveHandler: any;
    formLoading: any;
};

const FormComponent = ({ initialValues, saveHandler, formLoading }: Props) => {
    const validationSchema = Yup.object().shape({
        name: Yup.string().required('Name is required'),
        code: Yup.string().required('Code is required'),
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
                            {/* Close Icon */}
                        </div>
                    </div>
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
                                        <label className="required form-label">Name</label>
                                        <Field
                                            type="text"
                                            name="name"
                                            className="form-control"
                                        />
                                        <div className="text-danger mt-2">
                                            <ErrorMessage name="name" />
                                        </div>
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
                                        Save
                                    </button>
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </div>
    );
};

export default FormComponent;
```

### 4. **API Service**
File: `src/app/modules/Helper/services/api/[module]Api.ts`

**Expected Response Structure:**
```typescript
{
    code: 200,
    success: true,
    message: "Success",
    data: [...],
    page: {
        currentPage: 1,
        totalPage: 10,
        totalRows: 100,
        perPage: 10
    }
}
```

**API Methods:**
```typescript
const api = {
    getData: async (page: number = 1, perPage: number = 10, search: string = '') => {
        const response = await axios.get(`${getBaseUrl()}/endpoint`, {
            params: { page, per_page: perPage, search },
            headers: headersDefault,
        });
        return response.data;
    },

    getById: async (id: string) => {
        const response = await axios.get(`${getBaseUrl()}/endpoint/${id}`, {
            headers: headersDefault,
        });
        return response.data;
    },

    create: async (data: FormData) => {
        const response = await axios.post(`${getBaseUrl()}/endpoint`, data, {
            headers: headersDefault,
        });
        return response.data;
    },

    update: async (id: string, data: FormData) => {
        const response = await axios.put(`${getBaseUrl()}/endpoint/${id}`, data, {
            headers: headersDefault,
        });
        return response.data;
    },

    delete: async (id: string) => {
        const response = await axios.delete(`${getBaseUrl()}/endpoint/${id}`, {
            headers: headersDefault,
        });
        return response.data;
    },
};
```

## 🐛 Common Issues & Solutions

### ❌ Issue 1: Footer DataTable Tidak Muncul
**Problem:**
```typescript
paginationTotalRows={page?.total}  // ❌ SALAH
```

**Solution:**
```typescript
paginationTotalRows={page?.totalRows}  // ✅ BENAR
paginationPerPage={page?.perPage}      // ✅ Tambahkan ini
```

### ❌ Issue 2: Page State Error "Cannot read properties of undefined (reading 'totalRows')"
**Problem:**
```typescript
const [page, setPage] = useState<any>([]);  // ❌ SALAH
```

**Solution:**
```typescript
const [page, setPage] = useState<any>({
    currentPage: 1,
    totalPage: 0,
    totalRows: 0,
    perPage: 10,
});  // ✅ BENAR
```

### ❌ Issue 3: Nomor Urut Tidak Reset Saat Pindah Halaman
**Problem:**
```typescript
cell: (row, index) => <>{index + 1}</>  // ❌ SALAH
```

**Solution:**
```typescript
cell: (row, index) => {
    const pageIndex = (currentPage - 1) * rowsPerPage;
    return <>{pageIndex + index + 1}</>;
}  // ✅ BENAR
```

### ❌ Issue 4: Search Tidak Reset ke Page 1
**Problem:**
```typescript
const searchHandler = (e: any) => {
    setSearch(e.target.value);  // ❌ Missing setCurrentPage(1)
};
```

**Solution:**
```typescript
const searchHandler = (e: any) => {
    const { value } = e.target;
    clearTimeout(timer);
    const newTimer = setTimeout(() => {
        setSearch(value);
        setCurrentPage(1);  // ✅ Reset ke page 1
    }, 1500);
    setTimer(newTimer);
};
```

## 📊 DataTable Props Reference

### Essential Props (Server-Side Pagination)
| Prop | Type | Description | Required |
|------|------|-------------|----------|
| `columns` | `TableColumn[]` | Column definitions | ✅ |
| `data` | `any[]` | Data array | ✅ |
| `pagination` | `boolean` | Enable pagination | ✅ |
| `paginationServer` | `boolean` | Server-side pagination | ✅ |
| `paginationTotalRows` | `number` | Total rows from API | ✅ |
| `paginationDefaultPage` | `number` | Current page | ✅ |
| `paginationPerPage` | `number` | Rows per page | ✅ |
| `onChangePage` | `function` | Page change handler | ✅ |
| `progressPending` | `boolean` | Loading state | ✅ |

### Optional Props
| Prop | Type | Description |
|------|------|-------------|
| `highlightOnHover` | `boolean` | Highlight row on hover |
| `striped` | `boolean` | Striped rows |
| `pointerOnHover` | `boolean` | Pointer cursor on hover |
| `dense` | `boolean` | Compact mode |
| `noDataComponent` | `ReactNode` | Custom no data message |

## 🎨 Column Configuration Options

```typescript
{
    name: 'Column Name',           // Header text
    selector: (row) => row.field,  // Data selector
    sortable: true,                // Enable sorting
    width: '150px',                // Fixed width
    minWidth: '100px',             // Minimum width
    maxWidth: '200px',             // Maximum width
    center: true,                  // Center align
    right: true,                   // Right align
    hide: 'sm',                    // Hide on small screens
    cell: (row) => <CustomCell />, // Custom render
    conditionalCellStyles: [],     // Conditional styling
}
```

## 📁 File Structure
```
src/app/modules/Master/[Module]/
├── index.tsx           # Controller (State, Logic, Columns)
├── view.tsx            # Presentation (UI Layout, DataTable)
├── form.tsx            # Form Modal (Formik + Yup)
├── initValues.ts       # Initial form values
└── services/
    └── api/
        └── [module]Api.ts  # API service
```

## ✅ Checklist Implementasi

### Index Component
- [ ] State `page` diinisialisasi dengan object (bukan array)
- [ ] State `currentPage` dan `rowsPerPage` tersedia
- [ ] React Query dengan dependency `[search, currentPage, rowsPerPage]`
- [ ] `onSuccess` set `page` dan `rowsPerPage`
- [ ] Columns dengan nomor urut yang benar (pageIndex + index + 1)
- [ ] Search handler dengan debounce dan reset page ke 1
- [ ] Edit, delete, save handlers lengkap

### View Component
- [ ] DataTable dengan `paginationTotalRows={page?.totalRows}`
- [ ] DataTable dengan `paginationPerPage={page?.perPage}`
- [ ] DataTable dengan `paginationDefaultPage={page?.currentPage}`
- [ ] DataTable dengan `onChangePage` handler
- [ ] Search input dengan `onChange={searchHandler}`
- [ ] Add button dengan modal trigger

### API Service
- [ ] Response structure sesuai dengan format project
- [ ] Page object berisi: `currentPage`, `totalPage`, `totalRows`, `perPage`
- [ ] CRUD methods lengkap (GET, POST, PUT, DELETE)

## 🚀 Example: Complete Customer Module

### 1. index.tsx
```typescript
import React, { useState } from 'react';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
import customerApi from '../../Helper/services/api/customerApi';

const Index = () => {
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

    const { data, isLoading, refetch } = useQuery(
        ['customers', search, currentPage, rowsPerPage],
        () => customerApi.getCustomers(currentPage, rowsPerPage, search),
        {
            refetchOnWindowFocus: false,
            onSuccess: (response) => {
                setPage(response.page);
                setRowsPerPage(response?.page?.perPage);
            },
        }
    );

    const searchHandler = (e: any) => {
        const { value } = e.target;
        clearTimeout(timer);
        const newTimer = setTimeout(() => {
            setSearch(value);
            setCurrentPage(1);
        }, 1500);
        setTimer(newTimer);
    };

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
            name: 'Name',
            selector: (row) => row.customer_name,
            sortable: true,
        },
        // ... more columns
    ];

    return (
        <View
            dataList={data?.data || []}
            isLoading={isLoading}
            columns={columns}
            page={page}
            searchHandler={searchHandler}
            setCurrentPage={setCurrentPage}
        />
    );
};
```

### 2. view.tsx
```typescript
<DataTable
    columns={columns}
    data={dataList}
    progressPending={isLoading}
    pagination
    paginationServer
    paginationTotalRows={page?.totalRows}
    onChangePage={(page: any) => setCurrentPage(page)}
    paginationDefaultPage={page?.currentPage}
    paginationPerPage={page?.perPage}
    highlightOnHover
    striped
/>
```

## 📖 References
- [react-data-table-component Documentation](https://react-data-table-component.netlify.app/)
- [React Query Documentation](https://tanstack.com/query/v3/)
- [Formik Documentation](https://formik.org/)
- [Yup Validation](https://github.com/jquense/yup)

## 🔧 Troubleshooting

### Debug Checklist
1. ✅ Cek response API di Network tab
2. ✅ Pastikan `page.totalRows` ada di response
3. ✅ Pastikan `page.perPage` ada di response
4. ✅ Cek state `page` di React DevTools
5. ✅ Pastikan prop DataTable sesuai dokumentasi
6. ✅ Cek console untuk error messages

### Common Console Errors
```
Cannot read properties of undefined (reading 'totalRows')
→ Fix: Initialize page state with object, not array

Footer not showing
→ Fix: Add paginationPerPage prop with page?.perPage

Page not changing
→ Fix: Check onChangePage handler is properly connected
```

---

**Last Updated:** 2024-11-16  
**Project:** Simawas Frontend  
**Version:** 1.0.0
