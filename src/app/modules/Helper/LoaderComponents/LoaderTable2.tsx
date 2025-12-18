import React from 'react';
import './Loader.css';

const LoaderTable2 = () => {
	return (
		<React.Fragment>
			<tr className="border border-1">
				<td className="skeleton h-50px" colSpan={9}></td>
			</tr>
			<tr className="border border-1">
				<td className="skeleton h-50px" colSpan={9}></td>
			</tr>
		</React.Fragment>
	);
};

export default LoaderTable2;
