import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser"; //so first we have to import the cookieParser(from cookie-parser package)
import { connectToDatabase } from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import projectRouter from "./routes/projectRoutes.js";

const app=express();//after that let's create one app using express(server)
app.set("trust proxy", 1);

const envOrigins = (process.env.ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim().replace(/\/+$/, ""))
  .filter(Boolean);

const allowedOrigins = Array.from(
  new Set([
    ...envOrigins,
    "http://localhost:5173",
    "http://localhost:3000",
    "https://builder-ai-one-omega.vercel.app",
  ])
);

await connectToDatabase();//call this function(now it will connect our project with Database)

const corsOptions = {
  origin: (origin, callback) => {
    // Allow non-browser requests (like Postman, curl, or server-to-server health checks)
    if (!origin) return callback(null, true);
    const normalizedOrigin = origin.trim().replace(/\/+$/, "");
    if (allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true);
    }
    return callback(new Error(`CORS blocked for origin: ${origin}`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

//now we will add the middleware
//here we will add app.use(),& provide the cors(),we have to add the object{},
//& in this object we will add the origin,so the origin will be our frontend & backend url,& we can add it in this "",& then
//then we will add the comma & provide the credentials,so just add the credentials true,then only we can pass the cookies using
//the network request[so instead of adding the origins here,we will add it in the environment variables(.env file => here let's store our url),
//"http://localhost:5173"=>this is our frontend url & http://localhost:3000 =>where we will run our backend server,so provide 
//these urls in the ORIGINS in .env],now let's add it in the cors => so in this cors we will add process.env.ORIGINS.split(",") 
//(add process.env. & provide the ORIGINS & then we will add .split(),& we will split using comma)

app.use(cookieParser())//then we will add the cookieParser also(so it will be added in all the requests)
app.use(express.json({ limit: "10mb" })); //parse incoming JSON request bodies
//so just add app.use(),in this app.use just add express.json(),so all the request will be p
app.use(express.urlencoded({ extended: true, limit: "10mb" }));


//after that we will create the first route(or home route)
app.get("/",(req,res)=>res.send("Server is Live!"));//so just add app.get() method,in this get method we will add the home path("/") then we will add comma & 
//provide a arrow function ()=>,in this function parameter we will get the req & res,then we will add the res here,simply
//add res.send() & add a messgae

//so when we will open the home route("/") using the get method,it will display this message => Server is Live!

//now we can add this authRouter in our main file, that is server.js file (so here let's add our authentication route)
app.use('/api/auth', authRouter)//so just add app.use(),provide the path, it will be /api/auth then add comma authRouter (& import authRouter from /routes/authRoutes.js)
//so we have created the APIs for user authentication(where we have created the user registration,login,logout & user data API)
app.use('/api/projects', projectRouter)//here let's add app.use() & provide the path here i.e. /api/projects & then we will provide
//our Router(i.e.  projectRouter)   [so we have created the endpoint for our projects where we can display the list of projects,
//we can get individual project data,we can delete the project,we can update the files,we can publish the project,& we can 
//get the data of published project]

//after creating the basic express server,let's create one global error handler:

//Centralized error handler
app.use((err, _req, res, _next)=>{//just provide app.use(),& create a arrow function,in this function parameter we will get the err, req,res,next
    const statusCode = err.status || err.statusCode || 500;
    console.error(`[Error] (${statusCode}) ${err.message || "Internal Server Error"}`);//after that simply add console.error(),& provide `[Error] ${}` this err.message (ye wo err hai jo props me get kar rahe hai)
    res.status(statusCode).json({ error: err.message || "Internal Server Error" });
    //now in the next line let me provide response,so just add res.status(),so 
    //status is 500, then .json(), in this json we will add the error property it will be error.message
})
//so we have added the global error handler function

//now we have to connect our Backend server with a database(so here we are going to use the mongoDB database)

//now after that let's define the port number to run our app
const port=process.env.PORT || 3000;//so just add const port equal to process.env.PORT if it is available in the environment 
//variable,then it will be used else we will add 3000(if it is not available)


//then we will start our server: [so just add app.listen()]
app.listen(port,()=>{//now for this app.listen() we will provide the port number first,so add the port comma & provide a 
    //function(arrow function) that will get executed 
    console.log(`Server is running at http://localhost:${port}`)//so in this function simply add console.log(),& provide a
    // message that will be displayed in the terminal ,so just add => Server is running at & provide the 
    //localhost(http://localhost) & insert our port number so just add => ${port}
})

//so we have created the basic express server  => [& start our express server using: npm run dev ]


//MONGODB_URI => in the env file let's add the environment variable name(so let's add the name: MONGODB_URI )



//next we have to store the data in Database,for that we have to create the models(& using the models we will store the data in
//MongoDB database,)



//npm install ai @ai-sdk/openai p-map zod       => [here we will add some packages to add the AI functionality]
