import React from 'react';
import { Link } from 'react-router-dom';

const FooterBar = () => {
	return (
		<nav className="navbar fixed-bottom navbar-expand-lg bg-white pe-10">
			<div className="w-100 d-flex justify-content-end gap-7 pe-10">
				<Link
					className="btn btn-outline  btn-outline-danger"
					to="/planning/assessments"
				>
					Cancel
				</Link>
				<button
					type="submit"
					className="btn btn-outline btn-outline-primary"
				>
					Save Draft
				</button>
				<button type="submit" className="btn btn-primary">
					Submit
				</button>
			</div>
		</nav>
	);
};

export default FooterBar;
