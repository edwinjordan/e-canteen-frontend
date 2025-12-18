import React, { useState } from 'react';
import View from './View';
import { UserModel, useAuth } from '../../../modules/auth';
import { useQuery } from 'react-query';
import employeesApi from '../../../modules/Helper/services/api/employeesApi';

const Index = () => {
	const { currentUser } = useAuth();
	const [dataProfile, setDataProfile] = useState<any>(
		currentUser?.data.Pegawai
	);

	const {
		data: profile,
		isLoading: profileLoading,
		refetch: profileRefetch,
	} = useQuery(
		['profile'],
		() => employeesApi.getUserProfile(dataProfile?.pegawai_id),
		{
			refetchOnWindowFocus: false,
			enabled: !!dataProfile.pegawai_id,
			// onSuccess: (response) => {},
		}
	);

	return <View data={profile?.data} isLoading={profileLoading} />;
};

export default Index;
