import React from 'react';
import { Toast } from 'react-bootstrap';

type Props = {
	dataNotif: NotificationType;
	active: boolean;
	close: any;
};

const ToastNotifFcm = ({ active, dataNotif, close }: Props) => {
	return (
		<Toast
			onClose={() => close(false)}
			show={active}
			delay={5000}
			autohide
			animation
			className="position-fixed"
			style={{ right: 0, top: '18%', zIndex: 200 }}
		>
			<Toast.Header>
				<img
					src="holder.js/20x20?text=%20"
					className="rounded me-2"
					alt=""
				/>
				<strong className="me-auto">{dataNotif?.title}</strong>
				<small>Now</small>
			</Toast.Header>
			<Toast.Body className="bg-white min-h-75px d-flex align-items-center">
				<span className="fs-7 fw-semibold">{dataNotif?.message}</span>
			</Toast.Body>
		</Toast>
	);
};

export default ToastNotifFcm;
