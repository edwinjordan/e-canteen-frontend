export interface SaveType {
	url: string;
	dataForm: any;
	method?: 'POST' | 'PUT' | 'PATCH';
	confirm?: boolean;
	multipart?: boolean;
	message?: string;
	callback: (arg: any) => void;
}

export interface DeleteType {
	url: string;
	confirm?: boolean;
	message?: string;
	callback: (arg: any) => void;
}
