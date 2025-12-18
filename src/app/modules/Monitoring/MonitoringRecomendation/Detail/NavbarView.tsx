import React from 'react';

type Props = {
	discardButton?: boolean;
};

const NavbarView: React.FC<Props> = ({ discardButton }) => {
	return (
		<div>
			<div className="position-sticky bottom-0 right-0 d-flex justify-content-end gap-5 py-3 bg-white">
				{!discardButton ? (
					<></>
				) : (
					<button
						className="w-100px btn btn-outline btn-sm btn-outline-danger"
						type="button"
						data-bs-toggle="modal"
						data-bs-target="#discardModal"
					>
						Discard
					</button>
				)}
				<button
					className="w-100px btn btn-outline btn-sm btn-outline-primary"
					type="button"
					data-bs-toggle="modal"
					data-bs-target="#saveDraftModal"
				>
					Save Draft
				</button>
				<button
					className="w-100px btn btn-outline btn-sm btn-primary"
					type="button"
					data-bs-toggle="modal"
					data-bs-target="#submitModal"
				>
					Submit
				</button>
			</div>
		</div>
	);
};

export default NavbarView;
