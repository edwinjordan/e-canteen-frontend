import React from 'react';
import { toAbsoluteUrl } from '../../../../_metronic/helpers';
import style from './style.module.css';

type Props = {
	urlPhotoProfile: string | undefined;
};

const ProfileImage: React.FC<Props> = ({ urlPhotoProfile }) => {
	return (
		<div className="w-100px h-100px h-lg-150px w-200px rounded-3 border border-0 d-flex flex-center mx-10 bg-gray-300 position-relative">
			<img
				className="h-100"
				src={
					!urlPhotoProfile
						? `${toAbsoluteUrl('media/avatars/blank.png')}`
						: urlPhotoProfile
				}
			/>
			<div
				className={
					`w-100 h-100 d-flex flex-center ` + style.custom__edit
				}
			>
				<i className="bi bi-pencil-fill"></i>
			</div>
		</div>
	);
};

export default ProfileImage;
