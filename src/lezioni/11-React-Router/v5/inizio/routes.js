import React from "react";
import Home from "./screen/Home";
import Profile from "./screen/Profile";
import About from "./screen/About";
import ErrorPage from "./screen/ErrorPage"; 
import SingleProfile from "./screen/SingleProfile";
import MyProfile from "./screen/MyProfile";

export const routes = [
    {
        path:'/',
        element: <Home/>
    },
    {
        path:'/About',
        element: <About/>
    },
    {
        path:'/Profile',
        element: <Profile/>,
        children:[
            {
              path:'me',
              element: <MyProfile/>  
            },
            {
              path:':id',
              element: <SingleProfile/>  
            }
        ]
    },
    {
        path:'*',
        element: <ErrorPage/>
    },
]