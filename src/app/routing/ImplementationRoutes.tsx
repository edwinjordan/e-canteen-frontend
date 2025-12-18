import { Navigate, Routes, Route, Outlet } from 'react-router-dom';
import { PageLink, PageTitle } from '../../_metronic/layout/core';
import KkaPage from '../modules/Implementation/Kka/List';
import DetailKkaPage from '../modules/Implementation/Kka/Detail';
import DetailProcedureKkaPage from '../modules/Implementation/Kka/Procedure/Detail';
import EditProcedureKkaPage from '../modules/Implementation/Kka/Procedure/Form';
import NotisiPage from '../modules/Implementation/Notisi/List';
import DetailNotisiPage from '../modules/Implementation/Notisi/Detail';
import DetailRatlrPage from '../modules/Implementation/Ratlr/Detail';
import PreviewNotisiPage from '../modules/Implementation/Notisi/Preview';
import LhaPage from '../modules/Implementation/Lha/List';
import PreviewLha from '../modules/Implementation/Lha/PreviewReviewer';
import PreviewLhaAuthor from '../modules/Implementation/Lha/PreviewAuthor';
import AddLhaPage from '../modules/Implementation/Lha/Form';
import RatlrPage from '../modules/Implementation/Ratlr/List';
import PreviewRatlrPage from '../modules/Implementation/Ratlr/Preview';
import { useState, useMemo, useEffect } from 'react';
import { ImplementationContext } from '../modules/Implementation/ImplementationContext';

const ImplementationBreadcumbs: Array<PageLink> = [
	{
		title: 'Implementation',
		path: '/implementation/*',
		isSeparator: false,
		isActive: true,
	},
	{
		title: '',
		path: '',
		isSeparator: true,
		isActive: false,
	},
];

const ImplementationRoutes = () => {
	const [isApprovalLha, setIsApprovalLha] = useState<boolean>();
	const providerValue = useMemo(
		() => ({ isApprovalLha, setIsApprovalLha }),
		[isApprovalLha, setIsApprovalLha]
	);

	useEffect(() => {
		if (isApprovalLha !== undefined)
			localStorage.setItem('isAppovalLha', JSON.stringify(isApprovalLha));
	}, [isApprovalLha]);

	useEffect(() => {
		if (localStorage.getItem('isAppovalLha')) {
			const valueApprovalLha =
				localStorage.getItem('isAppovalLha') ?? 'undefined';
			setIsApprovalLha(Boolean(valueApprovalLha));
		}
	}, []);

	useEffect(() => {
		const unloadCallback = (event: any) => {
			event.preventDefault();
			event.returnValue = '';
			return '';
		};

		window.addEventListener('beforeunload', unloadCallback);
		return () => {
			window.removeEventListener('beforeunload', unloadCallback);
		};
	}, []);

	return (
		<ImplementationContext.Provider value={providerValue}>
			<Routes>
				<Route element={<Outlet />}>
					{/* KKA Routes */}
					<Route element={<Outlet />}>
						<Route
							path="kka/*"
							element={
								<Routes>
									<Route element={<Outlet />}>
										<Route
											path=""
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Audit Paper
													</PageTitle>
													<KkaPage />
												</>
											}
										/>

										<Route
											path=":id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Audit Paper
													</PageTitle>
													<DetailKkaPage />
												</>
											}
										/>
										<Route
											path=":id/procedure/:procedureId"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Findings and
														Recommendation
													</PageTitle>
													<DetailProcedureKkaPage />
												</>
											}
										/>

										<Route
											path=":id/procedure/:procedureId/edit"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Working Paper
													</PageTitle>
													<EditProcedureKkaPage />
												</>
											}
										/>
										<Route
											path="*"
											element={
												<Navigate to="/error/404" />
											}
										/>
									</Route>
								</Routes>
							}
						/>
						<Route index element={<Navigate to="" />} />
					</Route>

					{/* Notisi Routes */}
					<Route element={<Outlet />}>
						<Route
							path="notisi/*"
							element={
								<Routes>
									<Route element={<Outlet />}>
										<Route
											path=""
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Notisi
													</PageTitle>
													<NotisiPage />
												</>
											}
										/>
										<Route
											path=":id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Notisi Detail
													</PageTitle>
													<DetailNotisiPage />
													{/* <h1>Detail</h1> */}
												</>
											}
										/>
										<Route
											path=":id/preview"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Preview Notisi
													</PageTitle>
													<PreviewNotisiPage />
												</>
											}
										/>
										<Route
											path="*"
											element={
												<Navigate to="/error/404" />
											}
										/>
									</Route>
								</Routes>
							}
						/>
					</Route>

					{/* Ratlr Routes */}
					<Route element={<Outlet />}>
						<Route
							path="ratlr/*"
							element={
								<Routes>
									<Route element={<Outlet />}>
										<Route
											path=""
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Remediation
													</PageTitle>
													<RatlrPage />
												</>
											}
										/>

										<Route
											path=":id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Remediation Detail
													</PageTitle>
													<DetailRatlrPage />
												</>
											}
										/>
										<Route
											path=":id/preview"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Preview Remediation
													</PageTitle>
													<PreviewRatlrPage />
												</>
											}
										/>
										<Route
											path="*"
											element={
												<Navigate to="/error/404" />
											}
										/>
									</Route>
								</Routes>
							}
						/>
					</Route>

					{/* LHA Routes */}
					<Route element={<Outlet />}>
						<Route
							path="lha/*"
							element={
								<Routes>
									<Route element={<Outlet />}>
										<Route
											path=""
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Final Report
													</PageTitle>
													<LhaPage />
												</>
											}
										/>

										<Route
											path=":id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Final Report Review
													</PageTitle>
													<PreviewLhaAuthor />
													{/* Bikin Halaman Preview Untuk Approve/Reject, bukan pakai Page PerviewLha */}
												</>
											}
										/>

										<Route
											path="edit/:id"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Final Report Review
													</PageTitle>
													<PreviewLha />
													{/* Bikin Halaman Preview Untuk Approve/Reject, bukan pakai Page PerviewLha */}
												</>
											}
										/>

										<Route
											path="/add"
											element={
												<>
													<PageTitle
														breadcrumbs={
															ImplementationBreadcumbs
														}
													>
														Generate Final Report
													</PageTitle>
													<AddLhaPage />
												</>
											}
										/>
										<Route
											path="*"
											element={
												<Navigate to="/error/404" />
											}
										/>
									</Route>
								</Routes>
							}
						/>
					</Route>

					<Route path="*" element={<Navigate to="/error/404" />} />
					<Route index element={<Navigate to="/kka/" />} />
				</Route>
			</Routes>
		</ImplementationContext.Provider>
	);
};

export default ImplementationRoutes;
