import { useState } from 'react';
import { useInfiniteQuery } from 'react-query';
import notificationApi, { NotificationResponse } from '../../../../../app/modules/Helper/services/api/notificationApi';

const useNotificationQuery = (queryKey: string) => {
	return useInfiniteQuery<NotificationResponse>(
		queryKey,
		({ pageParam = 1 }) =>
			notificationApi.getNotificationApi(pageParam),
		{
			getNextPageParam: (lastPage) => {
				const maxPages = lastPage?.page?.totalPage || 1;
				const nextPage = (lastPage?.page?.currentPage || 1) + 1;
				return nextPage <= maxPages ? nextPage : undefined;
			},
			refetchOnWindowFocus: false,
			enabled: true, // Enable by default or manage as needed
		}
	);
};

export const useNotification = () => {
	/*
		Note: Gunakan useStete untuk semua data notifikasi, supaya data notifikasi mutable / bisa di modifikasi
		Ref: https://stackoverflow.com/questions/57577102/store-data-from-usequery-with-usestate
	*/
	const [data, setData] = useState<any>([]);

	const {
		data: notificationApiData,
		hasNextPage: hasNextPageNotification,
		fetchNextPage: fetchNextPageNotification,
		refetch: refetchNotification,
		isLoading: isLoadingNotification,
		isFetched: isFetchedNotification,
	} = useNotificationQuery('listNotifications');

	return {
		notificationApiData,
		hasNextPageNotification,
		fetchNextPageNotification,
		refetchNotification,
		isLoadingNotification,
		isFetchedNotification,

		data,
		setData,
	};
};
