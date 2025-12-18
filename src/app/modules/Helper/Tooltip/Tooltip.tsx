import { hide } from '@popperjs/core';
import React from 'react';
import { OverlayTrigger, Tooltip } from 'react-bootstrap';

type TooltipComponentProps = {
	text: string;
	children: React.ReactElement;
};

const TooltipComponent: React.FC<TooltipComponentProps> = ({
	text,
	children,
}) => (
	<OverlayTrigger
		placement="right"
		overlay={<Tooltip className="fw-light">{text}</Tooltip>}
	>
		{children}
	</OverlayTrigger>
);

export default TooltipComponent;
