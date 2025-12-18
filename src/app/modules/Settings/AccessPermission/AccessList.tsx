import React, { useState } from 'react';
// eslint-disable-next-line import/no-unresolved
import '/node_modules/react-checkbox-tree/lib/react-checkbox-tree.css';
// eslint-disable-next-line import/default
import CheckboxTree from 'react-checkbox-tree';

type Props = {
	values: any;
	checked: any;
	setChecked: any;
	expanded: any;
	setExpanded: any;
	loadMenuList: any;
};

const AccessList: React.FC<Props> = ({
	values,
	loadMenuList,
	checked,
	setChecked,
	expanded,
	setExpanded,
}) => {
	return (
		<div className="row">
			{!loadMenuList ? (
				<></>
			) : (
				<CheckboxTree
					nodes={loadMenuList}
					checked={checked?.lists}
					expanded={expanded}
					onCheck={(checked) => setChecked('lists', checked)}
					onExpand={(expanded) => setExpanded(expanded)}
				/>
			)}
		</div>
	);
};

export default AccessList;
