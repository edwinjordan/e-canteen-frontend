import React from 'react';
import { Order } from './index';

interface OrderListProps {
	orders: Order[];
	selectedOrder: Order | null;
	onSelectOrder: (orderId: string) => void;
	isLoading: boolean;
}

const OrderList: React.FC<OrderListProps> = ({
	orders,
	selectedOrder,
	onSelectOrder,
	isLoading,
}) => {
	const getStatusBadge = (status: number) => {
		switch (status) {
			case 1:
				return <span className="badge badge-success">Completed</span>;
			case 2:
				return <span className="badge badge-info">Processing</span>;
			case 3:
				return <span className="badge badge-danger">Cancelled</span>;
			case 4:
				return <span className="badge badge-warning">Pending</span>;
			default:
				return <span className="badge badge-secondary">Unknown</span>;
		}
	};

	const formatDate = (dateString: string) => {
		const date = new Date(dateString);
		return date.toLocaleString('id-ID', {
			day: '2-digit',
			month: 'short',
			year: 'numeric',
			hour: '2-digit',
			minute: '2-digit',
		});
	};

	if (isLoading) {
		return (
			<div className="text-center py-10">
				<div className="spinner-border text-primary" role="status">
					<span className="visually-hidden">Loading...</span>
				</div>
			</div>
		);
	}

	if (orders.length === 0) {
		return (
			<div className="text-center py-10">
				<i className="bi bi-inbox fs-1 text-muted"></i>
				<p className="text-muted mt-3">No orders found</p>
			</div>
		);
	}

	return (
		<div style={{ maxHeight: '600px', overflowY: 'auto' }}>
			{orders.map((order) => (
				<div
					key={order.order_id}
					className={`order-item p-4 border-bottom cursor-pointer ${
						selectedOrder?.order_id === order.order_id ? 'bg-light-primary' : ''
					}`}
					onClick={() => onSelectOrder(order.order_id)}
					style={{ cursor: 'pointer' }}
				>
					<div className="d-flex justify-content-between align-items-start mb-2">
						<div>
							<h6 className="mb-1 fw-bold">{order.order_inv_number}</h6>
							<p className="text-muted mb-0 small">
								<i className="bi bi-person me-1"></i>
								{order.customer.customer_name}
							</p>
						</div>
						{getStatusBadge(order.order_status)}
					</div>
					<div className="d-flex justify-content-between align-items-center mt-3">
						<span className="text-primary fw-bold">
							Rp {order.order_total.toLocaleString('id-ID')}
						</span>
						<span className="text-muted small">
							<i className="bi bi-clock me-1"></i>
							{formatDate(order.order_create_at)}
						</span>
					</div>
					<div className="mt-2">
						<span className="badge badge-light-info me-2">
							<i className="bi bi-box me-1"></i>
							{order.order_total_item} items
						</span>
						<span className="badge badge-light-secondary">
							<i
								className={`bi ${
									order.order_delivery_type === 'delivery'
										? 'bi-truck'
										: 'bi-shop'
								} me-1`}
							></i>
							{order.order_delivery_type}
						</span>
					</div>
				</div>
			))}
		</div>
	);
};

export default OrderList;
