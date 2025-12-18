export const formProduct = {
	product_id: '',
	product_code: '',
	product_name: '',
	product_category_id: '',
	product_desc: '',
	product_photo: '',
	varians: [
		{
			varian_id: '',
			varian_name: '',
			product_varian_price: 0,
			product_varian_qty_booth: 0,
		},
	],
};

export const initialValues = formProduct;

export const headersMultipart = {
	'Content-Type': 'multipart/form-data',
};
