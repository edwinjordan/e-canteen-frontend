import React from 'react';
import { usePOS } from './POSContext';

const CartPanel: React.FC = () => {
	const {
		cartItems,
		cartSubtotal,
		cartDiscount,
		cartTotal,
		updateCartQty,
		removeFromCart,
		clearCart,
		openCheckoutModal,
		isLoading,
		sessionOrderId,
	} = usePOS();

	const handleQtyChange = (productVarianId: string, newQty: number) => {
		if (newQty < 0) return;
		updateCartQty(productVarianId, newQty);
	};

	return (
		<div className="card shadow-sm sticky-top" style={{ top: '20px' }}>
			<div className="card-header bg-success">
				<h3 className="card-title text-white mb-0">
					<i className="bi bi-cart-fill me-2"></i>
					Shopping Cart
				</h3>
			</div>
			
			{/* Session Order ID Badge */}
			<div className="card-body bg-light-info py-2 border-bottom">
				<div className="d-flex align-items-center justify-content-between">
					
				</div>
			</div>

			<div className="card-body" style={{ maxHeight: '600px', overflowY: 'auto' }}>
				{cartItems.length === 0 ? (
					<div className="text-center py-10">
						<i className="bi bi-cart-x fs-1 text-muted"></i>
						<p className="text-muted mt-3">Cart is empty</p>
					</div>
				) : (
					<div className="d-flex flex-column gap-3">
						{cartItems.map((item) => (
							<div
								key={item.temp_cart_id}
								className="border rounded p-3 position-relative"
							>
								{/* Remove Button */}
								<button
									className="btn btn-icon btn-sm btn-light-danger position-absolute top-0 end-0 mt-2 me-2"
									onClick={() =>
										removeFromCart(item.temp_cart_product_varian_id)
									}
									disabled={isLoading}
								>
									<i className="bi bi-trash-fill"></i>
								</button>

								{/* Product Info */}
								<div className="mb-3">
									<h6 className="mb-1">
										{item.product_varian?.product?.product_name}
									</h6>
									<span className="badge badge-light-info">
										{item.product_varian?.varian_name}
									</span>
								</div>

								{/* Price */}
								<div className="d-flex justify-content-between align-items-center mb-2">
									<span className="text-muted">Price:</span>
									<span className="fw-bold text-primary">
										Rp{' '}
										{(
											item.product_varian?.product_varian_price || 0
										).toLocaleString('id-ID')}
									</span>
								</div>

								{/* Quantity Controls */}
								<div className="d-flex justify-content-between align-items-center">
									<span className="text-muted">Quantity:</span>
									<div className="input-group input-group-sm" style={{ width: '120px' }}>
										<button
											className="btn btn-outline-secondary"
											onClick={() =>
												handleQtyChange(
													item.temp_cart_product_varian_id,
													item.temp_cart_qty - 1
												)
											}
											disabled={isLoading}
										>
											<i className="bi bi-dash"></i>
										</button>
										<input
											type="number"
											className="form-control text-center"
											value={item.temp_cart_qty}
											onChange={(e) =>
												handleQtyChange(
													item.temp_cart_product_varian_id,
													parseInt(e.target.value) || 0
												)
											}
											min="1"
											disabled={isLoading}
										/>
										<button
											className="btn btn-outline-secondary"
											onClick={() =>
												handleQtyChange(
													item.temp_cart_product_varian_id,
													item.temp_cart_qty + 1
												)
											}
											disabled={isLoading}
										>
											<i className="bi bi-plus"></i>
										</button>
									</div>
								</div>

								{/* Subtotal */}
								<div className="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
									<span className="fw-semibold">Subtotal:</span>
									<span className="fw-bold text-success">
										Rp{' '}
										{(
											(item.product_varian?.product_varian_price || 0) *
											item.temp_cart_qty
										).toLocaleString('id-ID')}
									</span>
								</div>
							</div>
						))}
					</div>
				)}
			</div>

			{/* Cart Summary */}
			{cartItems.length > 0 && (
				<div className="card-footer">
					<div className="d-flex flex-column gap-2 mb-4">
						<div className="d-flex justify-content-between">
							<span className="text-muted">Subtotal:</span>
							<span className="fw-semibold">
								Rp {cartSubtotal.toLocaleString('id-ID')}
							</span>
						</div>
						<div className="d-flex justify-content-between">
							<span className="text-muted">Discount:</span>
							<span className="text-danger">
								- Rp {cartDiscount.toLocaleString('id-ID')}
							</span>
						</div>
						<div className="d-flex justify-content-between border-top pt-2">
							<span className="fw-bold fs-5">Total:</span>
							<span className="fw-bold fs-5 text-success">
								Rp {cartTotal.toLocaleString('id-ID')}
							</span>
						</div>
					</div>

					{/* Action Buttons */}
					<div className="d-grid gap-2">
						<button
							className="btn btn-success btn-lg"
							onClick={openCheckoutModal}
							disabled={isLoading}
						>
							<i className="bi bi-check-circle me-2"></i>
							Checkout
						</button>
						<button
							className="btn btn-light"
							onClick={clearCart}
							disabled={isLoading}
						>
							<i className="bi bi-trash me-2"></i>
							Clear Cart
						</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default CartPanel;
