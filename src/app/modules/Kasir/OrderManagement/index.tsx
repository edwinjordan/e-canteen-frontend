import React, { useState, useEffect } from 'react';
import orderApi from '../../Helper/services/api/orderApi';
import OrderList from './OrderList';
import OrderDetail from './OrderDetail';
import { toast } from 'react-toastify';
import './style.css';

export interface Order {
	order_id: string;
	order_inv_number: string;
	customer: {
		customer_id: string;
		customer_name: string;
		customer_phone?: string;
	};
	order_total_item: number;
	order_subtotal: number;
	order_discount: number;
	order_total: number;
	order_status: number;
	order_delivery_type: string;
	order_notes?: string;
	order_create_at: string;
	order_processed_datetime?: string;
	order_finished_datetime?: string;
}

const OrderManagement: React.FC = () => {
	const [orders, setOrders] = useState<Order[]>([]);
	const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [filterStatus, setFilterStatus] = useState<number | undefined>(undefined);
	const [searchTerm, setSearchTerm] = useState<string>('');
	const [startDate, setStartDate] = useState<string>('');
	const [endDate, setEndDate] = useState<string>('');

	useEffect(() => {
		fetchOrders();
	}, [filterStatus]);

	const fetchOrders = async (applyFilters = false) => {
		try {
			setIsLoading(true);
			const response = await orderApi.getOrders(
				filterStatus,
				100,
				0,
				applyFilters ? searchTerm : '',
				applyFilters ? startDate : '',
				applyFilters ? endDate : ''
			);
			if (response.error === false) {
				setOrders(response.data || []);
			}
		} catch (error) {
			console.error('Error fetching orders:', error);
			toast.error('Failed to load orders');
		} finally {
			setIsLoading(false);
		}
	};

	const handleApplyFilters = () => {
		fetchOrders(true);
	};

	const handleProcessOrder = async (orderId: string) => {
		try {
			const response = await orderApi.processOrder(orderId);
			if (response.error === false) {
				toast.success('Order processed successfully');
				await fetchOrders();
				if (selectedOrder?.order_id === orderId) {
					const updatedOrder = await orderApi.getOrderById(orderId);
					setSelectedOrder(updatedOrder.data);
				}
			}
		} catch (error: any) {
			console.error('Error processing order:', error);
			toast.error(error.response?.data?.message || 'Failed to process order');
		}
	};

	const handleFinishOrder = async (orderId: string) => {
		try {
			const response = await orderApi.finishOrder(orderId);
			if (response.error === false) {
				toast.success('Order completed successfully');
				await fetchOrders();
				if (selectedOrder?.order_id === orderId) {
					const updatedOrder = await orderApi.getOrderById(orderId);
					setSelectedOrder(updatedOrder.data);
				}
			}
		} catch (error: any) {
			console.error('Error finishing order:', error);
			toast.error(error.response?.data?.message || 'Failed to complete order');
		}
	};

	const handleCancelOrder = async (orderId: string, cancelNotes: string) => {
		try {
			const response = await orderApi.cancelOrder(orderId, cancelNotes);
			if (response.error === false) {
				toast.success('Order cancelled successfully');
				await fetchOrders();
				if (selectedOrder?.order_id === orderId) {
					const updatedOrder = await orderApi.getOrderById(orderId);
					setSelectedOrder(updatedOrder.data);
				}
			}
		} catch (error: any) {
			console.error('Error cancelling order:', error);
			toast.error(error.response?.data?.message || 'Failed to cancel order');
		}
	};

	const handleSelectOrder = async (orderId: string) => {
		try {
			const response = await orderApi.getOrderById(orderId);
			if (response.error === false) {
				setSelectedOrder(response.data);
			}
		} catch (error) {
			console.error('Error fetching order detail:', error);
			toast.error('Failed to load order details');
		}
	};

	const filteredOrders = orders.filter((order) => {
		const matchesSearch =
			order.order_inv_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
			order.customer.customer_name.toLowerCase().includes(searchTerm.toLowerCase());
		return matchesSearch;
	});

	return (
		<div className="order-management-container">
			<div className="row g-5">
				{/* Orders List - Left Side */}
				<div className="col-lg-5">
					<div className="card shadow-sm">
						<div className="card-header bg-primary">
							<h3 className="card-title text-white mb-0">
								<i className="bi bi-list-ul me-2"></i>
								Orders
							</h3>
						</div>
						<div className="card-body p-0">
							{/* Search and Filter */}
							<div className="filter-section p-4 border-bottom bg-light">
								{/* Search Input */}
								<div className="mb-4">
									<label className="form-label fw-bold text-dark">
										<i className="bi bi-search me-2"></i>
										Search
									</label>
									<div className="input-group shadow-sm">
										<span className="input-group-text bg-white">
											<i className="bi bi-search text-muted"></i>
										</span>
										<input
											type="text"
											className="form-control border-start-0"
											placeholder="Search by invoice or customer name..."
											value={searchTerm}
											onChange={(e) => setSearchTerm(e.target.value)}
										/>
									</div>
								</div>

								{/* Status Filter */}
								<div className="mb-4">
									<label className="form-label fw-bold text-dark">
										<i className="bi bi-funnel me-2"></i>
										Order Status
									</label>
									<div className="btn-group w-100 shadow-sm" role="group">
										<button
											type="button"
											className={`btn ${filterStatus === undefined ? 'btn-primary' : 'btn-light'}`}
											onClick={() => setFilterStatus(undefined)}
										>
											All
										</button>
										<button
											type="button"
											className={`btn ${filterStatus === 4 ? 'btn-warning' : 'btn-light'}`}
											onClick={() => setFilterStatus(4)}
										>
											Pending
										</button>
										<button
											type="button"
											className={`btn ${filterStatus === 2 ? 'btn-info' : 'btn-light'}`}
											onClick={() => setFilterStatus(2)}
										>
											Processing
										</button>
										<button
											type="button"
											className={`btn ${filterStatus === 1 ? 'btn-success' : 'btn-light'}`}
											onClick={() => setFilterStatus(1)}
										>
											Completed
										</button>
									</div>
								</div>

								{/* Date Range Filter */}
								<div className="mb-4">
									<label className="form-label fw-bold text-dark">
										<i className="bi bi-calendar-range me-2"></i>
										Date Range
									</label>
									<div className="row g-3">
										<div className="col-md-6">
											<label className="form-label small text-muted">Start Date & Time</label>
											<input
												type="datetime-local"
												className="form-control shadow-sm"
												value={startDate}
												onChange={(e) => setStartDate(e.target.value)}
											/>
										</div>
										<div className="col-md-6">
											<label className="form-label small text-muted">End Date & Time</label>
											<input
												type="datetime-local"
												className="form-control shadow-sm"
												value={endDate}
												onChange={(e) => setEndDate(e.target.value)}
											/>
										</div>
									</div>
								</div>

								{/* Apply Filter Button */}
								<button
									type="button"
									className="btn btn-primary w-100 shadow-sm"
									onClick={handleApplyFilters}
									disabled={isLoading}
								>
									<i className="bi bi-check-circle me-2"></i>
									{isLoading ? 'Applying Filters...' : 'Apply Filters'}
								</button>
							</div>

							{/* Orders List */}
							<OrderList
								orders={filteredOrders}
								selectedOrder={selectedOrder}
								onSelectOrder={handleSelectOrder}
								isLoading={isLoading}
							/>
						</div>
					</div>
				</div>

				{/* Order Detail - Right Side */}
				<div className="col-lg-7">
					<OrderDetail
						order={selectedOrder}
						onProcessOrder={handleProcessOrder}
						onFinishOrder={handleFinishOrder}
						onCancelOrder={handleCancelOrder}
					/>
				</div>
			</div>
		</div>
	);
};

export default OrderManagement;
