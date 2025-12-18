import React from 'react';
import View from './View';
import { PageTitle } from '../../../_metronic/layout/core';

type Props = {
	pageTitle: string;
	breadcrumb: any;
};

const PageName: React.FC<Props> = ({ breadcrumb, pageTitle }) => {
	return (
		<>
			<PageTitle breadcrumbs={breadcrumb}>{pageTitle}</PageTitle>
			<View data="Example Data" />
		</>
	);
};

export default PageName;
