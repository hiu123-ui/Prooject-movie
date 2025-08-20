import { Children } from "react";
import HomeTemplate from "../template/HomeTemplate";
import HomePage from "../pages/home";
import MovieDetailPage from "../pages/movie-detail";
import AuthTemplate from "../template/AuthTemplate";
import { Route } from "react-router-dom";
import LoginPage from "../pages/login";
import RegisterPage from "../pages/register";
import React from "react";
import AuthCheck from "../HOC/AuthCheck";
const routers = [
    {
        path: "",
        element: <HomeTemplate />,
        Child: [
            {
                path: "",
                element: <HomePage />
            },
            {

                path: "/detail/:movieId",
                element: < AuthCheck isLogin={true}>
                    <MovieDetailPage />

                </AuthCheck>
            },
        ],
    },
    {
        path: "",
        element: <AuthTemplate />,
        Child: [
            {
                path: "/login",

                element:
                    <AuthCheck isLogin={false}>
                        <LoginPage />

                    </AuthCheck>
            },
            {
                path: "/register",
                element: <AuthCheck isLogin={false}>
                    <RegisterPage />

                </AuthCheck>
            }
        ]
    }
]

export const renderRoutes = () => {
    return routers.map((templet, index) => {
        return (
            <Route key={index} path={templet.path} element={templet.element}>
                {templet.Child.map((item, indexChild) => {
                    return (
                        <Route key={indexChild} path={item.path} element={item.element} />
                    )
                })}
            </Route>
        )
    })
}