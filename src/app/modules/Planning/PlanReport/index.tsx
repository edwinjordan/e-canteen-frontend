import React, { useState } from 'react';
import View from './View';
import { Link } from 'react-router-dom';
import { TableColumn } from 'react-data-table-component';
import { useQuery } from 'react-query';
// import pkatApi from '../../../Helper/services/api/pkatApi';
import axios from 'axios';
// import { getBaseUrl, headersDefault } from '../../../Helper/services/utils';
// import { alertAfterAction } from '../../../Helper/Alert/alertAfterAction';
import { PageTitle } from '../../../../_metronic/layout/core';
type Props = {
	pageTitle?: string;
	breadcrumb?: any;
};

const PlanningReportPage = ({ pageTitle, breadcrumb }: Props) => {
	// const columns: TableColumn<>[] = [];
	// <PageTitle breadcrumbs={breadcrumb}>{pageTitle}</PageTitle>;
	return <View />;
};

export default PlanningReportPage;
