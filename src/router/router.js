import { createBrowserRouter } from "react-router";
import frontRoutes from "./frontRoutes";
import MainLayout from "@/layout/MainLayout";
import HomePage from "@/pages/HomePage/HomePage";
import PostForm from "@/pages/PostForm/PostForm";
import PostsPaginationPage from "@/pages/PostsPaginationPage/PostsPaginationPage";
import PostsInfinitePage from "@/pages/PostsInfinitePage/PostsInfinitePage";

export const routes = [
	{
		path: frontRoutes.pages.home,
		Component: MainLayout,
		children: [
			{
				index: true,
				Component: HomePage,
				handler: {
					title: "Головна",
				},
			},
			{
				path: frontRoutes.pages.postsPagination.index,
				handler: {
					title: "Пости 'Pagination'",
				},
				children: [
					{
						index: true,
						Component: PostsPaginationPage,
					},
					{
						path: frontRoutes.pages.postsPagination.add,
						Component: PostForm,
					},
				],
			},
			{
				path: frontRoutes.pages.postsInfinite,
				Component: PostsInfinitePage,
				handler: {
					title: "Пости 'Infinity Scroll'",
				},
			},
		],
	},
];

const router = createBrowserRouter(routes);

export default router;
