import React from 'react';

type Props = {
	menuName?: string;
};

const LoaderTable3: React.FC<Props> = ({ menuName }) => {
	return (
		<div className="container-fluid px-0">
			<div className="row">
				<div className="col-12">
					<div className="card">
						<div className="card-header d-flex align-items-center justify-content-between">
							<span className="fs-4 fw-bold">{menuName}</span>
							<div className="skeleton w-100 h-35px w-100px"></div>
						</div>
						<div className="card-body px-3 py-0">
							<div className="row ">
								<table>
									<thead>
										<tr>
											<td className="w-10px h-30px text-center border border-1 p-2 ">
												<p className="skeleton w-100 p-3 h-20px"></p>
											</td>
											<td className="w-35px h-30px text-center border border-1 p-2">
												<p className="skeleton w-100 p-3 h-20px"></p>
											</td>
											<td className="w-75 t h-30pxext-center border border-1 p-2">
												<p className="skeleton w-100 p-3 h-20px"></p>
											</td>
											<td className="w-25px h-30px text-center border border-1 p-2">
												<p className="skeleton w-100 p-3 h-20px"></p>
											</td>
										</tr>
									</thead>
									<tbody>
										<tr>
											<td className="w-10px text-center border border-1 align-top">
												<p className="skeleton w-100 px-0 h-20px"></p>
											</td>
											<td className="w-25px text-center border border-1 align-top">
												<p className="skeleton w-100 px-0 h-20px"></p>
											</td>
											<td className="w-75  border border-1">
												<p className="skeleton w-100 px-0 h-20px"></p>
												<p className="skeleton w-100 px-0 h-20px"></p>
												<p className="skeleton w-100 px-0 h-20px"></p>
												<p className="skeleton w-100 px-0 h-20px"></p>
												<p className="skeleton w-100 px-0 h-20px"></p>
											</td>
											<td className="w-25px text-center border border-1 align-top">
												<p className="skeleton w-100 px-0 h-20px"></p>
											</td>
										</tr>
										<tr>
											<td className="w-10px text-center border border-1 align-top">
												<p className="skeleton w-100 px-0 h-20px"></p>
											</td>
											<td className="w-25px text-center border border-1 align-top">
												<p className="skeleton w-100 px-0 h-20px"></p>
											</td>
											<td className="w-75  border border-1">
												<p className="skeleton w-100 px-0 h-20px"></p>
												<p className="skeleton w-100 px-0 h-20px"></p>
												<p className="skeleton w-100 px-0 h-20px"></p>
												<p className="skeleton w-100 px-0 h-20px"></p>
												<p className="skeleton w-100 px-0 h-20px"></p>
											</td>
											<td className="w-25px text-center border border-1 align-top">
												<p className="skeleton w-100 px-0 h-20px"></p>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default LoaderTable3;
