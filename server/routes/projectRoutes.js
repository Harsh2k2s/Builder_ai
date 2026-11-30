//in this project routes,we have to create the router using express
import {Router} from "express";//so just add import Router from express
import { createProject, deleteProject, getProject, getPublicProject, listProjects, publishProject, updateProjectFiles } from "../controllers/projectController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { chat } from "../controllers/chatController.js";

//after that let's add const projectRouter equal to Router()
const projectRouter=Router();

//now in this project router,we will add different endpint(path)

//so let's add projectRouter.get(), & in this one we will add the endpoint
//so first we will added this one because this will be public route,
//Public Route:     (here we don't need any authentication)
projectRouter.get("/public/:id", getPublicProject)//you can see we have added the type: get,& provide the endpoint(so just add
// endpoint for this last controller function(getPublicProject): "public/:id" & the type is get),then we will provide the function(getPublicProject)
//& in this one(getPublicProject) we have to add the middleware,so that only authenticated user can access this route,so 
//instead of adding the middleware here we can add the middleware just before this route creation


//protecting all following routes: (means all the routes(controllers) executed after this middleware executed)
projectRouter.use(authMiddleware)//so here just add projectRouter.use() & in this use method we will add authMiddleware
//now after this authMiddleware use we will create the other routes,& these routes will be protected

//& after that we have to add other routes(path), where we have to add some authentication
projectRouter.post("/",createProject) //so we will add the method post,& then we will add the endpoint,it will be("/") then
//we will add the controller i.e. createProject  [you can see this "/" is the endpoint,& the method is post then we will use the createProject]

projectRouter.get("/",listProjects) 
projectRouter.get("/:id",getProject) 
projectRouter.delete("/:id",deleteProject) //here we will add the method delete, & for this delete we will add the 
//endpoint("/:id") & provide the function that is deleteProject
projectRouter.put("/:id/files",updateProjectFiles) //here we will add the type put,& then we will add the path: it will be(/:id/files) & then we will add the function i.e. updateProjectFiles
projectRouter.post("/:id/publish",publishProject) //so we will use this route to publish the project(so let's add the function: publishProject)

//Chat:
projectRouter.post("/:id/chat", chat)//endpoint for chat function(controller) => /:id/chat

//so we have added all the routes here & after that let's export this router from here(i.e. projectRouter)
export default projectRouter;
//next we have to add this Router(projectRouter) in our main file(i.e. server.js file)