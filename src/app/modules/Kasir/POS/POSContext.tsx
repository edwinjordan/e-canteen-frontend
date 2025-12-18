import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import tempCartApi from '../../Helper/services/api/tempCartApi';
import orderApi from '../../Helper/services/api/orderApi';
import { toast } from 'react-toastify';
import { getAuth } from '../../../modules/auth/core/AuthHelpers';
import { getUserByToken } from '../../../modules/auth/core/_requests';

interface CartItem {
	temp_cart_id: string;
	temp_cart_product_varian_id: string;
	temp_cart_qty: number;
	temp_cart_order_id?: string;
	product_varian?: {
		varian_id: string;
		varian_name: string;
		product_varian_price: number;
		product?: {
			product_id: string;
			product_name: string;
			product_photo?: string;
		};
	};
}

interface CustomerInfo {
	customer_id: string;
	customer_code: string;
	customer_name: string;
	customer_phonenumber: string;
	customer_email: string;
}

interface OrderInfo {
	invoiceNumber: string;
	notes: string;
}

interface POSContextType {
	cartItems: CartItem[];
	cartTotal: number;
	cartSubtotal: number;
	cartDiscount: number;
	isCheckoutModalOpen: boolean;
	isLoading: boolean;
	selectedCustomer: CustomerInfo | null;
	orderInfo: OrderInfo;
	sessionOrderId: string;
	setSelectedCustomer: (customer: CustomerInfo | null) => void;
	setOrderInfo: (info: OrderInfo) => void;
	addToCart: (productVarianId: string, qty: number) => Promise<void>;
	updateCartQty: (productVarianId: string, qty: number) => Promise<void>;
	removeFromCart: (productVarianId: string) => Promise<void>;
	clearCart: () => Promise<void>;
	openCheckoutModal: () => void;
	closeCheckoutModal: () => void;
	processCheckout: (checkoutData: any) => Promise<void>;
	refreshCart: () => Promise<void>;
}

const POSContext = createContext<POSContextType | undefined>(undefined);

export const usePOS = () => {
	const context = useContext(POSContext);
	if (!context) {
		throw new Error('usePOS must be used within a POSProvider');
	}
	return context;
};

interface POSProviderProps {
	children: ReactNode;
}

export const POSProvider: React.FC<POSProviderProps> = ({ children }) => {
	const [cartItems, setCartItems] = useState<CartItem[]>([]);
	const [cartDiscount, setCartDiscount] = useState<number>(0);
	const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState<boolean>(false);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [selectedCustomer, setSelectedCustomer] = useState<CustomerInfo | null>(null);
	const [orderInfo, setOrderInfo] = useState<OrderInfo>({
		invoiceNumber: '',
		notes: '',
	});
	const [userId, setUserId] = useState<string | undefined>(undefined);

	// Fetch user ID from token on mount
	useEffect(() => {
		const fetchUserData = async () => {
			try {
				const auth = getAuth();
				if (auth?.data) {
					const { data } = await getUserByToken(auth.data);
					if (data?.data?.user_id) {
						setUserId(data.data.user_id);
						console.info('User Data fetched from token:', data);
						console.info('User ID:', data.data.user_id);
					}
				}
			} catch (error) {
				console.error('Error fetching user data:', error);
			}
		};

		fetchUserData();
	}, []);

	// Generate unique session order ID
	const generateSessionOrderId = (currentUserId?: string) => {
		const timestamp = Date.now();
		const random = Math.random().toString(36).substring(2, 9);
		const userIdForSession = currentUserId || 'guest';
		return `ORDER-${random}`.toUpperCase();
	};

	// Session order ID - generated once per session or reset after checkout
	const [sessionOrderId, setSessionOrderId] = useState<string>(() => generateSessionOrderId());

	// Regenerate session order ID when userId is available
	useEffect(() => {
		if (userId) {
			setSessionOrderId(generateSessionOrderId(userId));
		}
	}, [userId]);
	// Calculate cart totals
	const cartSubtotal = cartItems.reduce((total, item) => {
		const price = item.product_varian?.product_varian_price || 0;
		return total + price * item.temp_cart_qty;
	}, 0);

	const cartTotal = cartSubtotal - cartDiscount;

	// Fetch cart items on mount and when session changes
	useEffect(() => {
		if (userId && sessionOrderId) {
			refreshCart();
		}
	}, [userId, sessionOrderId]);

	const refreshCart = async () => {
		try {
			setIsLoading(true);
			const response = await tempCartApi.getCartItems(userId);
			if (response.error === false) {
				const allItems = response.data || [];
				// Filter items by current session order ID
				const filteredItems = allItems.filter(
					(item: CartItem) => item.temp_cart_order_id === sessionOrderId
				);
				setCartItems(filteredItems);
				console.log(`Cart refreshed: ${filteredItems.length} items for session ${sessionOrderId}`);
			}
		} catch (error: any) {
			console.error('Error fetching cart:', error);
			toast.error('Failed to load cart items');
		} finally {
			setIsLoading(false);
		}
	};

	const addToCart = async (productVarianId: string, qty: number) => {
		try {
			setIsLoading(true);
			const response = await tempCartApi.addToCart({
				temp_cart_product_varian_id: productVarianId,
				temp_cart_user_id: userId,
				temp_cart_qty: qty,
				temp_cart_order_id: sessionOrderId,
			});

			if (response.error === false) {
				toast.success('Item added to cart');
				await refreshCart();
			}
		} catch (error: any) {
			console.error('Error adding to cart:', error);
			toast.error(error.response?.data?.message || 'Failed to add item to cart');
		} finally {
			setIsLoading(false);
		}
	};

	const updateCartQty = async (productVarianId: string, qty: number) => {
		if (qty <= 0) {
			await removeFromCart(productVarianId);
			return;
		}

		try {
			setIsLoading(true);
			const response = await tempCartApi.updateCartItem(
				productVarianId,
				userId,
				qty,
				sessionOrderId
			);

			if (response.error === false) {
				console.log(`Cart item ${productVarianId} quantity updated to ${qty} for session ${sessionOrderId}`);
				await refreshCart();
			}
		} catch (error: any) {
			console.error('Error updating cart:', error);
			toast.error('Failed to update cart item');
		} finally {
			setIsLoading(false);
		}
	};

	const removeFromCart = async (productVarianId: string) => {
		try {
			setIsLoading(true);
			const response = await tempCartApi.removeFromCart(productVarianId, userId);

			if (response.error === false) {
				toast.success('Item removed from cart');
				await refreshCart();
			}
		} catch (error: any) {
			console.error('Error removing from cart:', error);
			toast.error('Failed to remove item from cart');
		} finally {
			setIsLoading(false);
		}
	};

	const clearCart = async () => {
		try {
			setIsLoading(true);
			const response = await tempCartApi.clearCart(userId);

			if (response.error === false) {
				setCartItems([]);
				// Generate new session order ID for next transaction
				setSessionOrderId(generateSessionOrderId());
				toast.success('Cart cleared');
			}
		} catch (error: any) {
			console.error('Error clearing cart:', error);
			toast.error('Failed to clear cart');
		} finally {
			setIsLoading(false);
		}
	};

	const openCheckoutModal = () => {
		if (cartItems.length === 0) {
			toast.warning('Cart is empty');
			return;
		}
		setIsCheckoutModalOpen(true);
	};

	const closeCheckoutModal = () => {
		setIsCheckoutModalOpen(false);
	};

	const processCheckout = async (checkoutData: any) => {
		try {
			setIsLoading(true);

			// Prepare order details from cart items
			const orderDetails = cartItems.map((item) => ({
				order_detail_product_varian_id: item.temp_cart_product_varian_id,
				order_detail_qty: item.temp_cart_qty,
				order_detail_price: item.product_varian?.product_varian_price || 0,
				order_detail_subtotal: (item.product_varian?.product_varian_price || 0) * item.temp_cart_qty,
			}));

			// Merge customer and order info with checkout data
			const completeCheckoutData = {
				...checkoutData,
				order_customer_id: checkoutData.order_customer_id || selectedCustomer?.customer_id,
				order_inv_number: orderInfo.invoiceNumber,
				order_notes: checkoutData.order_notes || orderInfo.notes,
				temp_cart_order_id: sessionOrderId,
				order_details: orderDetails,
			};

			// Remove order_address_id if delivery type is pickup
			if (completeCheckoutData.order_delivery_type === 'pickup') {
				delete completeCheckoutData.order_address_id;
			}

			console.log('Processing checkout with data:', completeCheckoutData);
			console.log('Order details:', orderDetails);
			const response = await orderApi.createOrder(completeCheckoutData);

			if (response.error === false) {
				toast.success(`Order created successfully! Invoice: ${response.data.order_inv_number}`);
				await clearCart();
				// Reset customer and order info
				setSelectedCustomer(null);
				setOrderInfo({ invoiceNumber: '', notes: '' });
				// Generate new session ID for next order (already done in clearCart)
				closeCheckoutModal();
				return response.data;
			}
		} catch (error: any) {
			console.error('Error processing checkout:', error);
			toast.error(error.response?.data?.message || 'Failed to process checkout');
			throw error;
		} finally {
			setIsLoading(false);
		}
	};

	const value: POSContextType = {
		cartItems,
		cartTotal,
		cartSubtotal,
		cartDiscount,
		isCheckoutModalOpen,
		isLoading,
		selectedCustomer,
		orderInfo,
		sessionOrderId,
		setSelectedCustomer,
		setOrderInfo,
		addToCart,
		updateCartQty,
		removeFromCart,
		clearCart,
		openCheckoutModal,
		closeCheckoutModal,
		processCheckout,
		refreshCart,
	};

	return <POSContext.Provider value={value}>{children}</POSContext.Provider>;
};
