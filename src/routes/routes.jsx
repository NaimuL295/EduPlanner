import React from "react";

import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import authentication from "../layouts/authentication";
import Login from "../Page/Login";
import Register from "../Page/Register";
import Home from "../Page/Home";
import Schedule from "../Page/Schedule";
import Budget from "../Page/Budget";
import StudyPlanner from "../Page/StudyPlanner";
import QAGenerator from "../Page/QAGenerator";

// import Dashboard from "../Page/Dashboard";


export  const router = createBrowserRouter([
  {
    path: "/",
   Component:RootLayout,
   children:[
    {index:true ,Component:Home},
    // {  path:"dashboard",Component:Dashboard},
    {  path:"schedule",
      Component:Schedule},
    {  path:"budget",
      Component:Budget},
    {  path:"planner",
      Component:StudyPlanner},
    {  path:"qa",Component:QAGenerator},
    {path:"auth",
        Component:authentication,
      children:[
         {path:"login",Component:Login},
         {path:"register",Component:Register}
      ] }  

   ]
  },
]);
