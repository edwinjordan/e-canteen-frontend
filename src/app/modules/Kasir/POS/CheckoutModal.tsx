import React, { useState, useEffect } from 'react';
import { usePOS } from './POSContext';
import customerApi from '../../Helper/services/api/customerApi';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';

interface Customer {
	customer_id: string;
	customer_name: string;
	customer_phone: string;
	customer_email: string;
	addresses?: Array<{
		address_id: string;
		address_detail: string;
		address_city: string;
		address_province: string;
	}>;
}

const CheckoutModal: React.FC = () => {
	const {
		isCheckoutModalOpen,
		closeCheckoutModal,
		processCheckout,
		cartItems,
		cartTotal,
		isLoading,
	} = usePOS();

	const [customers, setCustomers] = useState<Customer[]>([]);
	const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
	const [isLoadingCustomers, setIsLoadingCustomers] = useState<boolean>(false);

	// Fetch customers when modal opens
	useEffect(() => {
		if (isCheckoutModalOpen) {
			fetchCustomers();
		}
	}, [isCheckoutModalOpen]);

	const fetchCustomers = async () => {
		try {
			setIsLoadingCustomers(true);
			const response = await customerApi.getCustomers(1, 100);
			if (response.code === 200) {
				setCustomers(response.data || []);
			}
		} catch (error) {
			console.error('Error fetching customers:', error);
		} finally {
			setIsLoadingCustomers(false);
		}
	};

	const validationSchema = Yup.object().shape({
		order_customer_id: Yup.string().required('Customer is required'),
		order_address_id: Yup.string().when('order_delivery_type', ([deliveryType], schema) => {
			return deliveryType === 'delivery'
				? schema.required('Address is required for delivery')
				: schema.notRequired();
		}),
		order_delivery_type: Yup.string()
			.oneOf(['delivery', 'pickup'], 'Invalid delivery type')
			.required('Delivery type is required'),
		order_notes: Yup.string(),
	});

	const initialValues = {
		order_customer_id: '',
		order_address_id: '',
		order_delivery_type: 'pickup',
		order_notes: '',
	};

	const handleSubmit = async (values: any, { setSubmitting }: any) => {
		try {
			await processCheckout(values);
			setSubmitting(false);
		} catch (error) {
			setSubmitting(false);
		}
	};

	const handleCustomerChange = (customerId: string, setFieldValue: any) => {
		setFieldValue('order_customer_id', customerId);
		const customer = customers.find((c) => c.customer_id === customerId);
		setSelectedCustomer(customer || null);
		// Reset address when customer changes
		setFieldValue('order_address_id', '');
	};

	if (!isCheckoutModalOpen) return null;

	return (
		<div
			className="modal fade show d-block"
			tabIndex={-1}
			style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
		>
			<div className="modal-dialog modal-lg modal-dialog-centered">
				<div className="modal-content">
					<div className="modal-header bg-success">
						<h5 className="modal-title text-white">
							<i className="bi bi-check-circle me-2"></i>
							Checkout
						</h5>
						<button
							type="button"
							className="btn-close btn-close-white"
							onClick={closeCheckoutModal}
							disabled={isLoading}
						></button>
					</div>

					<Formik
						initialValues={initialValues}
						validationSchema={validationSchema}
						onSubmit={handleSubmit}
					>
						{({ values, setFieldValue, isSubmitting }) => (
							<Form>
								<div className="modal-body">
									{/* Order Summary */}
									<div className="alert alert-light border mb-5">
										<h6 className="mb-3">Order Summary</h6>
										<div className="d-flex justify-content-between mb-2">
											<span>Total Items:</span>
											<span className="fw-bold">{cartItems.length}</span>
										</div>
										<div className="d-flex justify-content-between border-top pt-2">
											<span className="fw-bold">Total Amount:</span>
											<span className="fw-bold text-success fs-5">
												Rp {cartTotal.toLocaleString('id-ID')}
											</span>
										</div>
									</div>

									{/* Customer Selection */}
									<div className="mb-5">
										<label className="required form-label">Customer</label>
										<Field
											as="select"
											name="order_customer_id"
											className="form-select"
											onChange={(e: any) =>
												handleCustomerChange(e.target.value, setFieldValue)
											}
											disabled={isLoadingCustomers}
										>
											<option value="">Select Customer</option>
											{customers.map((customer) => (
												<option
													key={customer.customer_id}
													value={customer.customer_id}
												>
													{customer.customer_name} - {customer.customer_phone}
												</option>
											))}
										</Field>
										<div className="text-danger mt-2">
											<ErrorMessage name="order_customer_id" />
										</div>
									</div>

									{/* Delivery Type */}
									<div className="mb-5">
										<label className="required form-label">Delivery Type</label>
										<div className="d-flex gap-3">
											<div className="form-check form-check-custom form-check-solid">
												<Field
													type="radio"
													name="order_delivery_type"
													value="pickup"
													className="form-check-input"
													id="pickup"
												/>
												<label className="form-check-label" htmlFor="pickup">
													<i className="bi bi-shop me-2"></i>
													Pickup
												</label>
											</div>
											<div className="form-check form-check-custom form-check-solid">
												<Field
													type="radio"
													name="order_delivery_type"
													value="delivery"
													className="form-check-input"
													id="delivery"
												/>
												<label className="form-check-label" htmlFor="delivery">
													<i className="bi bi-truck me-2"></i>
													Delivery
												</label>
											</div>
										</div>
										<div className="text-danger mt-2">
											<ErrorMessage name="order_delivery_type" />
										</div>
									</div>

									{/* Address Selection (Only for Delivery) */}
									{values.order_delivery_type === 'delivery' && (
										<div className="mb-5">
											<label className="required form-label">
												Delivery Address
											</label>
											<Field
												as="select"
												name="order_address_id"
												className="form-select"
												disabled={!selectedCustomer}
											>
												<option value="">Select Address</option>
												{selectedCustomer?.addresses?.map((address) => (
													<option
														key={address.address_id}
														value={address.address_id}
													>
														{address.address_detail}, {address.address_city},{' '}
														{address.address_province}
													</option>
												))}
											</Field>
											<div className="text-danger mt-2">
												<ErrorMessage name="order_address_id" />
											</div>
											{selectedCustomer &&
												(!selectedCustomer.addresses ||
													selectedCustomer.addresses.length === 0) && (
													<div className="alert alert-warning mt-2">
														This customer has no saved addresses. Please add
														an address first.
													</div>
												)}
										</div>
									)}

									{/* Order Notes */}
									<div className="mb-5">
										<label className="form-label">Order Notes (Optional)</label>
										<Field
											as="textarea"
											name="order_notes"
											className="form-control"
											rows={3}
											placeholder="Enter any special instructions or notes..."
										/>
										<div className="text-danger mt-2">
											<ErrorMessage name="order_notes" />
										</div>
									</div>
								</div>

								<div className="modal-footer">
									<button
										type="button"
										className="btn btn-light"
										onClick={closeCheckoutModal}
										disabled={isLoading || isSubmitting}
									>
										Cancel
									</button>
									<button
										type="submit"
										className="btn btn-success"
										disabled={isLoading || isSubmitting}
									>
										{isSubmitting ? (
											<>
												<span className="spinner-border spinner-border-sm me-2"></span>
												Processing...
											</>
										) : (
											<>
												<i className="bi bi-check-circle me-2"></i>
												Confirm Order
											</>
										)}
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

export default CheckoutModal;
