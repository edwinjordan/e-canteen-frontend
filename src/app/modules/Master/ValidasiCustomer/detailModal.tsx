import React from 'react';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';

type Props = {
    customer: any;
    loading: boolean;
    onApprove: (id: string) => void;
    onReject: (id: string) => void;
};

const DetailModal = ({ customer, loading, onApprove, onReject }: Props) => {
    const formatDate = (dateString: any) => {
        if (!dateString || !dateString.Valid) return '-';
        const date = new Date(dateString.String);
        return date.toLocaleDateString('id-ID');
    };

    return (
        <>
            <div className="modal fade" tabIndex={-1} id="kt_modal_customer_detail">
                <div className="modal-dialog modal-lg">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h5 className="modal-title">Detail Customer - Validasi</h5>
                            <div
                                className="btn btn-icon btn-sm btn-active-light-primary ms-2"
                                data-bs-dismiss="modal"
                                aria-label="Close"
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
                        {loading ? (
                            <div className="modal-body">
                                <div className="d-flex justify-content-center align-items-center py-10">
                                    <div className="spinner-border text-primary" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                </div>
                            </div>
                        ) : customer ? (
                            <>
                                <div className="modal-body">
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Image
                                        </label>
                                        <div className="col-lg-8">
                                            <div className="symbol symbol-100px symbol-lg-160px symbol-fixed position-relative">
                                                {customer.customer_profile_pic ? (
                                                    <img
                                                        src={customer.customer_profile_pic}
                                                        alt="Product"
                                                        className="img-fluid"
                                                        style={{ objectFit: 'cover' }}
                                                    />
                                                ) : (
                                                    <div className="symbol-label fs-2 fw-bold text-primary">
                                                        {customer.customer_name?.charAt(0)}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Full Name
                                        </label>
                                        <div className="col-lg-8">
                                            <span className="fw-bolder fs-6 text-gray-800">
                                                {customer.customer_name || '-'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Customer Code
                                        </label>
                                        <div className="col-lg-8 fv-row">
                                            <span className="fw-bold text-gray-800 fs-6">
                                                {customer.customer_code || '-'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Gender
                                        </label>
                                        <div className="col-lg-8 fv-row">
                                            <span className="fw-bold text-gray-800 fs-6">
                                                {customer.customer_gender === 'L'
                                                    ? 'Laki-laki'
                                                    : customer.customer_gender === 'P'
                                                        ? 'Perempuan'
                                                        : '-'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Contact Phone
                                        </label>
                                        <div className="col-lg-8 d-flex align-items-center">
                                            <span className="fw-bolder fs-6 text-gray-800 me-2">
                                                {customer.customer_phonenumber || '-'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Email
                                        </label>
                                        <div className="col-lg-8">
                                            <span className="fw-bold text-gray-800 fs-6">
                                                {customer.customer_email || '-'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Date of Birth
                                        </label>
                                        <div className="col-lg-8">
                                            <span className="fw-bold text-gray-800 fs-6">
                                                {formatDate(customer.customer_dob)}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Class
                                        </label>
                                        <div className="col-lg-8">
                                            <span className="fw-bold text-gray-800 fs-6">
                                                {customer.customer_class || '-'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Major
                                        </label>
                                        <div className="col-lg-8">
                                            <span className="fw-bold text-gray-800 fs-6">
                                                {customer.jurusan?.major_name || '-'}
                                            </span>
                                        </div>
                                    </div>
                                    <div className="row mb-7">
                                        <label className="col-lg-4 fw-bold text-muted">
                                            Status
                                        </label>
                                        <div className="col-lg-8">
                                            <span className="badge badge-warning">
                                                Pending Validation
                                            </span>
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
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={() => {
                                            onReject(customer.customer_id);
                                        }}
                                        data-bs-dismiss="modal"
                                    >
                                        <i className="bi bi-x-circle me-2"></i>
                                        Reject
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-success"
                                        onClick={() => {
                                            onApprove(customer.customer_id);
                                        }}
                                        data-bs-dismiss="modal"
                                    >
                                        <i className="bi bi-check-circle me-2"></i>
                                        Approve
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="modal-body">
                                <div className="alert alert-warning">
                                    Customer data not found
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default DetailModal;
