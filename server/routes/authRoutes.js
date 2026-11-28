//here we will add all the routes for authentication feature(so in this one we have to create the router)

import {Router} from "express"; //let's add import Router from the express pasckage
import {login, logout, me, register} from "../controllers/authController.js"
import {authMiddleware} from "../middleware/authMiddleware.js"

const authRouter=Router();//just add const authRouter equal to this Router

//now in this authRouter we will add different endpoints(paths):

authRouter.post('/register',register);//so just add authRouter.post() method, & provide the endpoint path(it will be "/register")
//& at this endpoint('/register) we will execute the user registration function,so just add the register function from the /controllers/authController.js
authRouter.post('/login',login);//in the 2nd one we will add the path,it will be '/login', & provide the function that is login & import this function(login) from /controllers/authController.js
authRouter.post('/logout',logout);//here we will add path: '/logout' & here also we will add the controller function that is logout,it has been imported
authRouter.get('/me', authMiddleware, me);//& here we will change the method,it will be get method,just add authRouter.get(),
//& then provide the path,it will be '/me' & then provide the middleware that is authMiddleware,this authMiddleware has been imported from /middleware/authMiddleware.js 
//then provide the comma & function that is me & import this function(me) from controllers

//now let's export this router from here(i.e authRouter)
export default authRouter;

//now we can add this authRouter in our main file, that is server.js file (so let's add our authentication route)