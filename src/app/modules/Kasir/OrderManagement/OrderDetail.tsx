import React, { useState } from 'react';

interface OrderDetailProps {
	order: any;
	onProcessOrder: (orderId: string) => void;
	onFinishOrder: (orderId: string) => void;
	onCancelOrder: (orderId: string, cancelNotes: string) => void;
}

const OrderDetail: React.FC<OrderDetailProps> = ({
	order,
	onProcessOrder,
	onFinishOrder,
	onCancelOrder,
}) => {
	const [showCancelModal, setShowCancelModal] = useState<boolean>(false);
	const [cancelNotes, setCancelNotes] = useState<string>('');

	if (!order) {
		return (
			<div className="card shadow-sm">
				<div className="card-body text-center py-20">
					<i className="bi bi-file-earmark-text fs-1 text-muted"></i>
					<p className="text-muted mt-3">
						Select an order to view details
					</p>
				</div>
			</div>
		);
	}

	const getStatusBadge = (status: number) => {
		switch (status) {
			case 1:
				return <span className="badge badge-success fs-6">Completed</span>;
			case 2:
				return <span className="badge badge-info fs-6">Processing</span>;
			case 3:
				return <span className="badge badge-danger fs-6">Cancelled</span>;
			case 4:
				return <span className="badge badge-warning fs-6">Pending</span>;
			default:
				return <span className="badge badge-secondary fs-6">Unknown</span>;
		}
	};

	const formatDate = (dateString: string) => {
		if (!dateString) return '-';
		const date = new Date(dateString);
		return date.toLocaleString('id-ID', {
			day: '2-digit',
			month: 'long',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		});
	};

	const handleCancelOrder = () => {
		if (!cancelNotes.trim()) {
			alert('Please provide a cancellation reason');
			return;
		}
		onCancelOrder(order.order_id, cancelNotes);
		setShowCancelModal(false);
		setCancelNotes('');
	};

	return (
		<>
			<div className="card shadow-sm">
				<div className="card-header bg-light">
					<div className="d-flex justify-content-between align-items-center">
						<div>
							<h3 className="card-title mb-0">{order.order_inv_number}</h3>

						</div>
						{getStatusBadge(order.order_status)}
					</div>
				</div>
				<div className="card-body">
					{/* Customer Information */}
					<div className="mb-7">
						<h5 className="mb-4">
							<i className="bi bi-person-circle me-2"></i>
							Customer Information
						</h5>
						<div className="row mb-3">
							<div className="col-4 text-muted">Name:</div>
							<div className="col-8 fw-semibold">{order.customer.customer_name}</div>
						</div>
						{order.customer.customer_phone && (
							<div className="row mb-3">
								<div className="col-4 text-muted">Phone:</div>
								<div className="col-8">{order.customer.customer_phone}</div>
							</div>
						)}
						{order.customer.customer_email && (
							<div className="row mb-3">
								<div className="col-4 text-muted">Email:</div>
								<div className="col-8">{order.customer.customer_email}</div>
							</div>
						)}
					</div>

					{/* Delivery Information */}
					<div className="mb-7">
						<h5 className="mb-4">
							<i className="bi bi-truck me-2"></i>
							Delivery Information
						</h5>
						<div className="row mb-3">
							<div className="col-4 text-muted">Type:</div>
							<div className="col-8">
								<span className="badge badge-light-info">
									<i
										className={`bi ${order.order_delivery_type === 'delivery'
											? 'bi-truck'
											: 'bi-shop'
											} me-1`}
									></i>
									{order.order_delivery_type}
								</span>
							</div>
						</div>
						{order.address && (
							<div className="row mb-3">
								<div className="col-4 text-muted">Address:</div>
								<div className="col-8">
									{order.address.address_detail}, {order.address.address_city},{' '}
									{order.address.address_province}
								</div>
							</div>
						)}
						{order.order_notes && (
							<div className="row mb-3">
								<div className="col-4 text-muted">Notes:</div>
								<div className="col-8 fst-italic">{order.order_notes}</div>
							</div>
						)}
					</div>

					{/* Order Items */}
					<div className="mb-7">
						<h5 className="mb-4">
							<i className="bi bi-bag-check me-2"></i>
							Order Items
						</h5>
						<div className="table-responsive">
							<table className="table table-row-bordered">
								<thead>
									<tr className="fw-bold text-muted bg-light">
										<th>Product</th>
										<th>Variant</th>
										<th className="text-end">Price</th>
										<th className="text-center">Qty</th>
										<th className="text-end">Subtotal</th>
									</tr>
								</thead>
								<tbody>
									{order.order_detail?.map((item: any) => (
										<tr key={item.order_detail_id}>
											<td>{item.product_name || '-'}</td>
											<td>
												<span className="badge badge-light-primary">
													{item.varian_name || '-'}
												</span>
											</td>
											<td className="text-end">
												Rp {item.order_detail_price.toLocaleString('id-ID')}
											</td>
											<td className="text-center">{item.order_detail_qty}</td>
											<td className="text-end fw-bold">
												Rp {item.order_detail_subtotal.toLocaleString('id-ID')}
											</td>
										</tr>
									))}
								</tbody>
								<tfoot>
									<tr className="border-top">
										<td colSpan={4} className="text-end fw-bold">
											Subtotal:
										</td>
										<td className="text-end">
											Rp {order.order_subtotal.toLocaleString('id-ID')}
										</td>
									</tr>
									{order.order_discount > 0 && (
										<tr>
											<td colSpan={4} className="text-end text-danger">
												Discount:
											</td>
											<td className="text-end text-danger">
												- Rp {order.order_discount.toLocaleString('id-ID')}
											</td>
										</tr>
									)}
									<tr className="fw-bold fs-5 border-top">
										<td colSpan={4} className="text-end">
											Total:
										</td>
										<td className="text-end text-success">
											Rp {order.order_total.toLocaleString('id-ID')}
										</td>
									</tr>
								</tfoot>
							</table>
						</div>
					</div>

					{/* Order Timeline */}
					<div className="mb-7">


						{/* Action Buttons */}
						<div className="card-footer">
							<div className="d-flex justify-content-end gap-2">
								{order.order_status === 4 && (
									<>
										<button
											className="btn btn-info"
											onClick={() => onProcessOrder(order.order_id)}
										>
											<i className="bi bi-arrow-repeat me-2"></i>
											Process Order
										</button>
										<button
											className="btn btn-danger"
											onClick={() => setShowCancelModal(true)}
										>
											<i className="bi bi-x-circle me-2"></i>
											Cancel Order
										</button>
									</>
								)}
								{order.order_status === 2 && (
									<button
										className="btn btn-success"
										onClick={() => onFinishOrder(order.order_id)}
									>
										<i className="bi bi-check-circle me-2"></i>
										Complete Order
									</button>
								)}
							</div>
						</div>
					</div>

					{/* Cancel Modal */}
					{showCancelModal && (
						<div
							className="modal fade show d-block"
							tabIndex={-1}
							style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
						>
							<div className="modal-dialog modal-dialog-centered">
								<div className="modal-content">
									<div className="modal-header bg-danger">
										<h5 className="modal-title text-white">Cancel Order</h5>
										<button
											type="button"
											className="btn-close btn-close-white"
											onClick={() => setShowCancelModal(false)}
										></button>
									</div>
									<div className="modal-body">
										<p>Please provide a reason for cancelling this order:</p>
										<textarea
											className="form-control"
											rows={4}
											value={cancelNotes}
											onChange={(e) => setCancelNotes(e.target.value)}
											placeholder="Enter cancellation reason..."
										></textarea>
									</div>
									<div className="modal-footer">
										<button
											type="button"
											className="btn btn-light"
											onClick={() => setShowCancelModal(false)}
										>
											Close
										</button>
										<button
											type="button"
											className="btn btn-danger"
											onClick={handleCancelOrder}
										>
											Confirm Cancellation
										</button>
									</div>
								</div>
							</div>
						</div>
					)}
				</div>
			</div>
		</>
	);
};

export default OrderDetail;
