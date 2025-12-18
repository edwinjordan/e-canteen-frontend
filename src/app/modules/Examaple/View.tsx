import React from 'react';
type Props = {
	data: any;
};

const View: React.FC<Props> = ({ data }) => {
	return <div>Thus is Example Page {data}</div>;
};

export default View;
