import React, { useState, useEffect } from 'react';
import { POSProvider } from './POSContext';
import ProductSelection from './ProductSelection';
import CartPanel from './CartPanel';
import CheckoutModal from './CheckoutModal';
import CustomerInfoPanel from './CustomerInfoPanel';
import './style.css';

const POSKasir: React.FC = () => {
	return (
		<POSProvider>
			<div className="pos-container">
				{/* Customer Info Panel - Top */}
				{/* <div className="row mb-5">
					<div className="col-12">
						<CustomerInfoPanel />
					</div>
				</div> */}

				<div className="row g-5">
					{/* Product Selection Area - Left Side */}
					<div className="col-lg-8">
						<div className="card shadow-sm">
							<div className="card-header bg-primary">
								<h3 className="card-title text-white mb-0">
									<i className="bi bi-bag-fill me-2"></i>
									Product Selection
								</h3>
							</div>
							<div className="card-body">
								<ProductSelection />
							</div>
						</div>
					</div>

					{/* Cart Panel - Right Side */}
					<div className="col-lg-4">
						<CartPanel />
					</div>
				</div>

				{/* Checkout Modal */}
				<CheckoutModal />
			</div>
		</POSProvider>
	);
};

export default POSKasir;
