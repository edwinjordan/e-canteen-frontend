export interface Response {
	success: boolean;
	message: string;
	data: UserModel;
}

export interface AuthModel {
	message: string;
	error: boolean;
	data: string;
	// refreshToken?: string;
}

export interface UserAddressModel {
	addressLine: string;
	city: string;
	state: string;
	postCode: string;
}

export interface UserCommunicationModel {
	email: boolean;
	sms: boolean;
	phone: boolean;
}

export interface UserEmailSettingsModel {
	emailNotification?: boolean;
	sendCopyToPersonalEmail?: boolean;
	activityRelatesEmail?: {
		youHaveNewNotifications?: boolean;
		youAreSentADirectMessage?: boolean;
		someoneAddsYouAsAsAConnection?: boolean;
		uponNewOrder?: boolean;
		newMembershipApproval?: boolean;
		memberRegistration?: boolean;
	};
	updatesFromKeenthemes?: {
		newsAboutKeenthemesProductsAndFeatureUpdates?: boolean;
		tipsOnGettingMoreOutOfKeen?: boolean;
		thingsYouMissedSindeYouLastLoggedIntoKeen?: boolean;
		newsAboutStartOnPartnerProductsAndOtherServices?: boolean;
		tipsOnStartBusinessProducts?: boolean;
	};
}

export interface UserSocialNetworksModel {
	linkedIn: string;
	facebook: string;
	twitter: string;
	instagram: string;
}

export interface UserModel {
	error: boolean;
	message: string;
	data: {
		has_access_cashier: number;
		pegawai: {
			pegawai_code: string;
			pegawai_gender : string;
			pegawai_id : string;
			pegawai_name : string;
			pegawai_phonenumber : string;
		};
		user_email: string;
		user_id : string;
		user_name : string;
	};
}
