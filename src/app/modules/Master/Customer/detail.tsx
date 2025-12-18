import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { PageTitle } from '../../../../_metronic/layout/core';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';

const CustomerDetail = ({ breadCrumb }: { breadCrumb: any }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [customer, setCustomer] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchCustomer = async () => {
            try {
                const response = await axios({
                    method: 'GET',
                    url: `${getBaseUrl()}/customer/${id}`,
                    headers: headersDefault,
                });
                if (response.data.success || !response.data.error) {
                    setCustomer(response.data.data);
                }
            } catch (error) {
                console.error('Error fetching customer details:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchCustomer();
        }
    }, [id]);

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center h-100">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    if (!customer) {
        return <div>Customer not found</div>;
    }

    return (
        <>
            <PageTitle breadcrumbs={breadCrumb}>Customer Detail</PageTitle>
            <div className="card mb-5 mb-xl-10">
                <div className="card-header cursor-pointer">
                    <div className="card-title m-0">
                        <h3 className="fw-bolder m-0">Profile Details</h3>
                    </div>
                    <div className="card-toolbar">
                        <button
                            type="button"
                            className="btn btn-sm btn-light-primary"
                            onClick={() => navigate('/master/customers')}
                        >
                            Back to List
                        </button>
                    </div>
                </div>
                <div className="card-body p-9">
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Image</label>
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
                        <label className="col-lg-4 fw-bold text-muted">Full Name</label>
                        <div className="col-lg-8">
                            <span className="fw-bolder fs-6 text-gray-800">
                                {customer.customer_name}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Customer Code</label>
                        <div className="col-lg-8 fv-row">
                            <span className="fw-bold text-gray-800 fs-6">
                                {customer.customer_code}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Gender</label>
                        <div className="col-lg-8 fv-row">
                            <span className="fw-bold text-gray-800 fs-6">
                                {customer.customer_gender === 'L' ? 'Laki-laki' : 'Perempuan'}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">
                            Contact Phone
                        </label>
                        <div className="col-lg-8 d-flex align-items-center">
                            <span className="fw-bolder fs-6 text-gray-800 me-2">
                                {customer.customer_phonenumber}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Email</label>
                        <div className="col-lg-8">
                            <span className="fw-bold text-gray-800 fs-6">
                                {customer.customer_email}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">
                            Date of Birth
                        </label>
                        <div className="col-lg-8">
                            <span className="fw-bold text-gray-800 fs-6">
                                {customer.customer_dob?.String
                                    ? new Date(
                                        customer.customer_dob.String
                                    ).toLocaleDateString('id-ID')
                                    : '-'}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Class</label>
                        <div className="col-lg-8">
                            <span className="fw-bold text-gray-800 fs-6">
                                {customer.customer_class}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Major</label>
                        <div className="col-lg-8">
                            <span className="fw-bold text-gray-800 fs-6">
                                {customer.jurusan?.major_name || '-'}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Status</label>
                        <div className="col-lg-8">
                            <span
                                className={`badge badge-${customer.customer_status ? 'success' : 'danger'
                                    }`}
                            >
                                {customer.customer_status ? 'Active' : 'Inactive'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default CustomerDetail;
