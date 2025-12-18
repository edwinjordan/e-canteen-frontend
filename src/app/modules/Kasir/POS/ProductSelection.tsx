import React, { useState, useEffect } from 'react';
import productApi from '../../Helper/services/api/productApi';
import categoryApi from '../../Helper/services/api/categoryApi';
import { usePOS } from './POSContext';
import { toast } from 'react-toastify';

interface Product {
	product_id: string;
	product_code: string;
	product_name: string;
	product_photo?: string;
	product_category?: {
		category_name: string;
	};
	varian: Array<{
		product_varian_id: string;
		varian_name: string;
		product_varian_price: number;
		product_varian_qty_booth: number;
	}>;
}

const ProductSelection: React.FC = () => {
	const { addToCart, isLoading: cartLoading } = usePOS();
	const [products, setProducts] = useState<Product[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [searchTerm, setSearchTerm] = useState<string>('');
	const [selectedCategory, setSelectedCategory] = useState<string>('');
	const [categories, setCategories] = useState<any[]>([]);

	// Fetch categories on mount
	useEffect(() => {
		fetchCategories();
	}, []);

	// Fetch products
	useEffect(() => {
		fetchProducts();
	}, [searchTerm, selectedCategory]);

	const fetchCategories = async () => {
		try {
			const response = await categoryApi.getCategories(1, 100);
			if (response.success === true) {
				setCategories(response.data || []);
			}
		} catch (error) {
			console.error('Error fetching categories:', error);
		}
	};

	const fetchProducts = async () => {
		try {
			setIsLoading(true);
			const response = await productApi.getProducts(
				1,
				50,
				searchTerm,
				selectedCategory
			);

			if (response.code === 200) {
				setProducts(response.data || []);
			}
		} catch (error) {
			console.error('Error fetching products:', error);
			toast.error('Failed to load products');
		} finally {
			setIsLoading(false);
		}
	};

	const handleAddToCart = async (varianId: string, productName: string) => {
		try {
			await addToCart(varianId, 1);
		} catch (error) {
			console.error('Error adding to cart:', error);
		}
	};

	return (
		<div>
			{/* Search and Filter */}
			<div className="row mb-5">
				<div className="col-md-8">
					<div className="input-group">
						<span className="input-group-text">
							<i className="bi bi-search"></i>
						</span>
						<input
							type="text"
							className="form-control"
							placeholder="Search products..."
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
						/>
					</div>
				</div>
				<div className="col-md-4">
					<select
						className="form-select"
						value={selectedCategory}
						onChange={(e) => setSelectedCategory(e.target.value)}
					>
						<option value="">All Categories</option>
						{categories.map((category) => (
							<option key={category.category_id} value={category.category_id}>
								{category.category_name}
							</option>
						))}
					</select>
				</div>
			</div>

			{/* Products Grid */}
			{isLoading ? (
				<div className="text-center py-10">
					<div className="spinner-border text-primary" role="status">
						<span className="visually-hidden">Loading...</span>
					</div>
				</div>
			) : (
				<div className="row g-4">
					{products.length === 0 ? (
						<div className="col-12 text-center py-10">
							<i className="bi bi-inbox fs-1 text-muted"></i>
							<p className="text-muted mt-3">No products found</p>
						</div>
					) : (
						products.map((product) => (
							<div key={product.product_id} className="col-md-6 col-sm-6">
								<div className="card h-100 shadow-sm hover-elevate-up">
									{/* Product Image */}
									<div
										className="card-img-top bg-light d-flex align-items-center justify-content-center"
										style={{ height: '200px', overflow: 'hidden' }}
									>
										{product.product_photo ? (
											<img
												src={product.product_photo}
												alt={product.product_name}
												className="img-fluid"
												style={{ maxHeight: '100%', objectFit: 'cover' }}
											/>
										) : (
											<i className="bi bi-image fs-1 text-muted"></i>
										)}
									</div>

									<div className="card-body d-flex flex-column">
										{/* Product Info */}
										<div className="mb-3">
											<span className="badge badge-light-primary mb-2">
												{product.product_category?.category_name || 'Uncategorized'}
											</span>
											<h5 className="card-title mb-1">{product.product_name}</h5>
											<p className="text-muted small mb-0">{product.product_code}</p>
										</div>

										{/* Variants */}
										<div className="mt-auto">
											{product.varian && product.varian.length > 0 ? (
												<div className="d-grid gap-2">
													{product.varian.map((varian) => (
														<div
															key={varian.product_varian_id}
															className="d-flex justify-content-between align-items-center p-2 border rounded"
														>
															<div>
																<span className="fw-semibold">{varian.varian_name}</span>
																<br />
																<span className="text-primary fw-bold">
																	Rp {varian.product_varian_price.toLocaleString('id-ID')}
																</span>
																<span className="text-muted small ms-2">
																	(Stock: {varian.product_varian_qty_booth})
																</span>
															</div>
															<button
																className="btn btn-sm btn-primary"
																onClick={() =>
																	handleAddToCart(varian.product_varian_id, product.product_name)
																}
																disabled={
																	cartLoading || varian.product_varian_qty_booth === 0
																}
															>
																<i className="bi bi-plus-circle"></i>
															</button>
														</div>
													))}
												</div>
											) : (
												<p className="text-muted small">No variants available</p>
											)}
										</div>
									</div>
								</div>
							</div>
						))
					)}
				</div>
			)}
		</div>
	);
};

export default ProductSelection;
