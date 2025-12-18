import React, { useEffect, useState } from 'react';
import { usePOS } from './POSContext';
import customerApi from '../../Helper/services/api/customerApi';

interface Customer {
	customer_id: string;
	customer_code: string;
	customer_name: string;
	customer_phonenumber: string;
	customer_email: string;
}

const CustomerInfoPanel: React.FC = () => {
	const { selectedCustomer, setSelectedCustomer, orderInfo, setOrderInfo } = usePOS();
	const [customers, setCustomers] = useState<Customer[]>([]);
	const [isLoadingCustomers, setIsLoadingCustomers] = useState<boolean>(false);
	const [searchTerm, setSearchTerm] = useState<string>('');

	// Fetch customers
	useEffect(() => {
		fetchCustomers();
	}, []);

	const fetchCustomers = async () => {
		try {
			setIsLoadingCustomers(true);
			const response = await customerApi.getCustomers(1, 1000);
			if (response.code === 200) {
				setCustomers(response.data || []);
			}
		} catch (error) {
			console.error('Error fetching customers:', error);
		} finally {
			setIsLoadingCustomers(false);
		}
	};

	const handleCustomerChange = (customerId: string) => {
		const customer = customers.find(c => c.customer_id === customerId);
		if (customer) {
			setSelectedCustomer({
				customer_id: customer.customer_id,
				customer_code: customer.customer_code,
				customer_name: customer.customer_name,
				customer_phonenumber: customer.customer_phonenumber,
				customer_email: customer.customer_email,
			});
		} else {
			setSelectedCustomer(null);
		}
	};

	const handleInvoiceNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setOrderInfo({
			...orderInfo,
			invoiceNumber: e.target.value,
		});
	};

	const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
		setOrderInfo({
			...orderInfo,
			notes: e.target.value,
		});
	};

	// Generate invoice number based on date
	const generateInvoiceNumber = () => {
		const now = new Date();
		const year = now.getFullYear();
		const month = String(now.getMonth() + 1).padStart(2, '0');
		const day = String(now.getDate()).padStart(2, '0');
		const hours = String(now.getHours()).padStart(2, '0');
		const minutes = String(now.getMinutes()).padStart(2, '0');
		const seconds = String(now.getSeconds()).padStart(2, '0');
		
		const invoiceNumber = `INV-${year}${month}${day}-${hours}${minutes}${seconds}`;
		setOrderInfo({
			...orderInfo,
			invoiceNumber: invoiceNumber,
		});
	};

	// Filter customers based on search
	const filteredCustomers = customers.filter(customer => 
		customer.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
		customer.customer_code.toLowerCase().includes(searchTerm.toLowerCase()) ||
		customer.customer_phonenumber.includes(searchTerm) ||
		customer.customer_email.toLowerCase().includes(searchTerm.toLowerCase())
	);

	return (
		<div className="card mb-4">
			<div className="card-header">
				<h3 className="card-title">Informasi Pesanan</h3>
			</div>
			<div className="card-body">
				<div className="row g-3">
					{/* Customer Selection */}
					<div className="col-12">
						<label className="form-label fw-bold required">Pilih Customer</label>
						<select
							className="form-select"
							value={selectedCustomer?.customer_id || ''}
							onChange={(e) => handleCustomerChange(e.target.value)}
							disabled={isLoadingCustomers}
						>
							<option value="">Pilih Customer...</option>
							{customers.map((customer) => (
								<option key={customer.customer_id} value={customer.customer_id}>
									{customer.customer_code} - {customer.customer_name} ({customer.customer_phonenumber})
								</option>
							))}
						</select>
					</div>

					{/* Customer Details Display */}
					{selectedCustomer && (
						<div className="col-12">
							<div className="bg-light-primary p-4 rounded">
								<div className="row g-2">
									<div className="col-md-6">
										<div className="d-flex align-items-center">
											<i className="bi bi-person-badge fs-4 text-primary me-2"></i>
											<div>
												<div className="text-muted small">Kode Customer</div>
												<div className="fw-bold">{selectedCustomer.customer_code}</div>
											</div>
										</div>
									</div>
									<div className="col-md-6">
										<div className="d-flex align-items-center">
											<i className="bi bi-person fs-4 text-primary me-2"></i>
											<div>
												<div className="text-muted small">Nama Customer</div>
												<div className="fw-bold">{selectedCustomer.customer_name}</div>
											</div>
										</div>
									</div>
									<div className="col-md-6">
										<div className="d-flex align-items-center">
											<i className="bi bi-telephone fs-4 text-primary me-2"></i>
											<div>
												<div className="text-muted small">No. Telepon</div>
												<div className="fw-bold">{selectedCustomer.customer_phonenumber}</div>
											</div>
										</div>
									</div>
									<div className="col-md-6">
										<div className="d-flex align-items-center">
											<i className="bi bi-envelope fs-4 text-primary me-2"></i>
											<div>
												<div className="text-muted small">Email</div>
												<div className="fw-bold">{selectedCustomer.customer_email}</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					)}

					{/* Invoice Number */}
					<div className="col-md-8">
						<label className="form-label fw-bold required">No. Invoice</label>
						<input
							type="text"
							className="form-control"
							placeholder="Masukkan nomor invoice"
							value={orderInfo.invoiceNumber}
							onChange={handleInvoiceNumberChange}
						/>
					</div>
					<div className="col-md-4 d-flex align-items-end">
						<button
							type="button"
							className="btn btn-light-primary w-100"
							onClick={generateInvoiceNumber}
						>
							<i className="bi bi-arrow-repeat me-1"></i>
							Generate
						</button>
					</div>

					{/* Notes */}
					<div className="col-12">
						<label className="form-label fw-bold">Catatan</label>
						<textarea
							className="form-control"
							rows={3}
							placeholder="Tambahkan catatan pesanan..."
							value={orderInfo.notes}
							onChange={handleNotesChange}
						/>
					</div>
				</div>
			</div>
		</div>
	);
};

export default CustomerInfoPanel;
