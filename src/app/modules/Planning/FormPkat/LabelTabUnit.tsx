import React from 'react';

const LabelTabUnit = (props: any) => {
	return <div className={props.isActive}>{props.unit}</div>;
};

export default LabelTabUnit;
