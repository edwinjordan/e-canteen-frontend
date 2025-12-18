import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getBaseUrl, headersDefault } from '../../Helper/services/utils';
import { PageTitle } from '../../../../_metronic/layout/core';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';

const ProductDetail = ({ breadCrumb }: { breadCrumb: any }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await axios({
                    method: 'GET',
                    url: `${getBaseUrl()}/products/${id}`,
                    headers: headersDefault,
                });
                if (response.data.success || !response.data.error) {
                    setProduct(response.data.data);
                }
            } catch (error) {
                console.error('Error fetching product details:', error);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchProduct();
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

    if (!product) {
        return <div>Product not found</div>;
    }

    // Handle different possible varian field names from API
    const varians = product.varian || product.product_varians || product.ProductVarians || [];

    return (
        <>
            <PageTitle breadcrumbs={breadCrumb}>Product Detail</PageTitle>
            <div className="card mb-5 mb-xl-10">
                <div className="card-header cursor-pointer">
                    <div className="card-title m-0">
                        <h3 className="fw-bolder m-0">Product Details</h3>
                    </div>
                    <div className="card-toolbar">
                        <button
                            type="button"
                            className="btn btn-sm btn-light-primary"
                            onClick={() => navigate('/master-data/products')}
                        >
                            Back to List
                        </button>
                    </div>
                </div>
                <div className="card-body p-9">
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Product Photo</label>
                        <div className="col-lg-8">
                            <div className="symbol symbol-100px symbol-lg-160px symbol-fixed position-relative">
                                {product.product_photo ? (
                                    <img
                                        src={product.product_photo}
                                        alt="Product"
                                        className="img-fluid"
                                        style={{ objectFit: 'cover' }}
                                    />
                                ) : (
                                    <div className="symbol-label fs-2 fw-bold text-primary">
                                        {product.product_name?.charAt(0)}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Product Name</label>
                        <div className="col-lg-8">
                            <span className="fw-bolder fs-6 text-gray-800">
                                {product.product_name}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Product Code</label>
                        <div className="col-lg-8 fv-row">
                            <span className="fw-bold text-gray-800 fs-6">
                                {product.product_code}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Category</label>
                        <div className="col-lg-8 fv-row">
                            <span className="fw-bold text-gray-800 fs-6">
                                {product.category_name || product.product_category?.category_name || '-'}
                            </span>
                        </div>
                    </div>
                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Description</label>
                        <div className="col-lg-8">
                            <span className="fw-bold text-gray-800 fs-6">
                                {product.product_desc || '-'}
                            </span>
                        </div>
                    </div>

                    <div className="row mb-7">
                        <label className="col-lg-4 fw-bold text-muted">Variants</label>
                        <div className="col-lg-8">
                            {varians.length > 0 ? (
                                <div className="table-responsive">
                                    <table className="table table-row-dashed table-row-gray-300 align-middle gs-0 gy-4">
                                        <thead>
                                            <tr className="fw-bolder text-muted">
                                                <th className="min-w-150px">Name</th>
                                                <th className="min-w-100px">Price</th>
                                                <th className="min-w-100px">Stock</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {varians.map((varian: any, index: number) => (
                                                <tr key={index}>
                                                    <td>
                                                        <span className="text-gray-900 fw-bold text-hover-primary d-block fs-6">
                                                            {varian.varian_name}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className="text-gray-900 fw-bold d-block fs-6">
                                                            {new Intl.NumberFormat('id-ID', {
                                                                style: 'currency',
                                                                currency: 'IDR',
                                                                minimumFractionDigits: 0,
                                                            }).format(varian.product_varian_price)}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className="text-gray-900 fw-bold d-block fs-6">
                                                            {varian.product_varian_qty_booth || varian.product_varian_qty}
                                                        </span>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <span className="fw-bold text-gray-800 fs-6">No variants</span>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ProductDetail;
