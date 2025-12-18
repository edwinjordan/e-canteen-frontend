import { getBaseUrl, headersDefault } from '../utils/index';
import axios from 'axios';

const tempCartApi = (() => {
	const BASE_URL = getBaseUrl();

	// Get all items in cart for a user
	const getCartItems = async (userId: string) => {
		const response = await axios({
			method: 'GET',
			url: `${BASE_URL}/tempcart/${userId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	// Add item to cart
	const addToCart = async (data: {
		temp_cart_product_varian_id: string;
		temp_cart_user_id: string;
		temp_cart_qty: number;
		temp_cart_order_id?: string;
	}) => {
		const response = await axios({
			method: 'POST',
			url: `${BASE_URL}/tempcart`,
			headers: headersDefault,
			data,
		});
		return response.data;
	};

	// Update cart item quantity
	const updateCartItem = async (
		productVarianId: string,
		userId: string,
		qty: number,
		sessionOrderId: string
	) => {
		const response = await axios({
			method: 'PUT',
			url: `${BASE_URL}/tempcart/${productVarianId}/${userId}`,
			headers: headersDefault,
			data: {
				temp_cart_qty: qty,
				temp_cart_order_id: sessionOrderId,
			},
		});
		return response.data;
	};

	// Remove item from cart
	const removeFromCart = async (productVarianId: string, userId: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/tempcart/${productVarianId}/${userId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	// Clear all cart items for a user
	const clearCart = async (userId: string) => {
		const response = await axios({
			method: 'DELETE',
			url: `${BASE_URL}/tempcart/clear/${userId}`,
			headers: headersDefault,
		});
		return response.data;
	};

	return {
		getCartItems,
		addToCart,
		updateCartItem,
		removeFromCart,
		clearCart,
	};
})();

export default tempCartApi;
