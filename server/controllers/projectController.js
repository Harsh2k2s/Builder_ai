//now in this controller file, we have to create multiple controller function for different APIs (for different functionality)
import {Project} from "../models/Project.js"
import crypto from "crypto"; //import crypto from crypto package
import { generateProject } from "../services/ai.js";

function hashContent(content){ //& here we will create a function,so just add hashContent function,in this function get the content as parameter(& provide the crypto)
    return crypto.createHash("md5").update(content).digest("hex").slice(0,12)//& provide the return,then we will add crypto.createHash()
    //& provide md-5 then .update() & provide content then .digest() then let's add hex then .slice() & provide 0,12
}

// POST: /api/projects                   => add one comment,that will be method type or API type(so type:POST),& then API endpoint & path will be: /api/projects
//Create a new project from an AI prompt.   => & let's add the description(so the first controller function will be used for creating a new project using AI prompt)
export async function createProject(req,res){//so let's create a function(createProject) & export it, in this function parameter 
    //we will get the req & res

    //for this createProject we need a prompt & we will get the prompt from the req body
    const {prompt}=req.body; //so let's add const {prompt} =req.body
    //now after getting the prompt let's add if statement 
    if(!prompt || typeof prompt !== 'string'){//let's add if not of prompt,so if the prompt is not available or(||) type of prompt not equal to string
        res.status(400).json({error: "prompt is required"});//in this case just add res.status,it will be 400,then we will add .json with the error & error message will be: prompt is required
        return;//then we will add return
    }
    //now suppose the prompt is available,& type of prompt is string,in this case we will check the user is available or not
    if(!req.user){ //so just add if not of req.user (this user property will be added using the middleware)& we are checking the user property is available or not
        //if it(user) is not available then add res.status 401 then json(),& provide the error,& the error message is "Unauthorized"
        res.status(401).json({error: "Unauthorized"});
        return; //then return
    }
    //now suppose the user is authenticated: (in this case we can create a project in the database with the pending status)
    //Create project in DB immediately with "pending" status
    const project=await Project.create({ //for creating the project we will add const project equal to await then use the Project model,so add Project.create(),this create method will help us to create a new project in the database
        name: "Planning Project...",  //now add the details in this object{}, so first we will add the name,so in this name let's add: Planning Project...
        description: prompt,//then we will add description,so in the description let's add the prompt that we have received from the request body
        files: {},//then we will add the files,so initially the files will be empty object
        messages: [   //then we will add the messages,now in this messages let's add the arr[],& in this arr let's add the
            {role: "user", content: prompt}, //first object where we will add the role,it will be user,& then we will add the content,& in the content we will add the prompt
            {role: "assistant", content: 'Planning project structure...'},//then we will add the 2nd message,here we will add the role: assistant,in this one we will add the content,& the content will be: Planning project structure...
        ],
        version: 0,//now we will add the next property,i.e. version,so the version will be 0
        owner: req.user.userId,//next we will add the owner,& in this owner we will add the req.user.userId
        status: "pending",//then we will add the status,so status will be pending
        filesPlanned: [],//then we will add filesPlanned,it will be empty arr[]
        filesGenerated: [],//then add filesGenerated,it will be empty arr[]
        currentFile: null,//then we will add the currentFile,so the currentFile will be null
        error: null, //then we will add the error,& the error is null
    })//so using this information we will create a new project in the database

    //after adding this data in database,we can start generating our project:(for that we have added this function runBackgroundGeneration(),
    //so it will start generating the project in the background,& it will store the data in database)

    //start background generation  & call this function here: [runBackgroundGeneration()]
    runBackgroundGeneration(project._id.toString(),prompt).catch((err)=>{//now in this function we have to provide 2 arguments
        //that will be projectId & prompt [to provide it simply add this project that we have,then ._id & after that we have
        //to add the prompt also,so let's add the prompt, after that you can see we have the project._id so let's convert it
        //into a string,so just add .toString()],now at the end here we will add .catch(),so it will catch all errors,& in this one we will add arrow fubnction()=>{},now let's catch the error here in this parameter
        console.error(`[Background AI] Fatal generation error for project ${project._id}:`, err)//after that let's provide console.error()
        //in this console.error() provide `` & insert the Background AI  Fatal generation error for project,& then insert the
        //details using ${} & provide  project._id then : & then add comma & then err
    })
    //now it will keep generating the project in the backgrond, & after that we can send the response here
    res.status(201).json({ //so just add res.status(), & in this status we will add 201 then we will add .json(),in this json add the object in{}
        _id: project._id, //where we will add _id,so it will be our project._id
        name: project.name,//then we will add the name,in this name we will add the project.name
        description: project.description,//after that we will add description,it will be project.description
        files: {},  //then we will add files,it will be empty object{}
        messages: project.messages, //then we will add the messages,it will be project.messages
        version: project.version,//then we will provide version,it will be project.version
        status: project.status, //then we will add the status,it will be project.status
        filesPlanned: project.filesPlanned, //then we will add the filesPlanned,it will be project.filesPlanned
        filesGenerated: project.filesGenerated, //then we will add the filesGenerated,it will be project.filesGenerated
        currentFile: project.currentFile, //then we will add the currentFile,it will be project.currentFile
        error: project.error, //then we will add the error,it will be project.error
        createdAt: project.createdAt,   //then add createdAt property,it will be project.createdAt
    })//so, we are sending these data in the response:    [& it will execute our function i.e. runBackgroundGeneration() ]
}
//so the type will be post & path will be: /api/projects

//next function will work in the Background,when the project is generating,so it will update the generated project file in the database

//Background worker to progressive generate files and update database in real-time      => description
async function runBackgroundGeneration(projectId, prompt){//in this function parameter we will get the projectId & prompt
    //this function will be used here only(so not exported this function)(we will generate the project,or generate the 
    //website using AI,so we have to implement our AI feature)

    //& in this one, we will use the AI to generate our project

    //to add the AI functionality first we need the keys for AI APIs[so let me just open the web browser & search for open router,we will use the open router keys]
    try{
        console.log(`[Background AI] Starting generation for project ${projectId}`);
        const result=await generateProject(prompt, {
            onPlan: async (plan)=>{
                console.log(`[Background AI] Plan created for project ${projectId}. Planned ${plan.files.length} files.`);
                const fileList=plan.files.map((f)=>`- \`${f.path}\`: ${f.description}`).join("\n");

                await Project.findByIdAndUpdate(projectId, {
                    name: plan.projectName || "Generated Project",
                    status: "generating",
                    filesPlanned: plan.files,
                    $push: {
                        messages: {
                            role: "assistant",
                            content: `Planned website structure:\n${fileList}`,
                            timestamp: new  Date(),
                        }
                    }
                })
            },
            onFileStart: async (path)=>{
                console.log(`[Background AI] Starting file ${path} for project ${projectId}`);
                await Project.findByIdAndUpdate(projectId, {
                    currentFile: path,
                })
            },
            onFileComplete: async (path,code)=>{
                console.log(`[Background AI] Finished file ${path} for project ${projectId}`);
                const project=await Project.findById(projectId);
                if(project){
                    project.files=project.files || {};
                    project.files[path]={ content: code, hash: hashContent(code) };
                    project.filesGenerated= [...(project.filesGenerated || []), path];
                    project.messages.push({
                        role: "assistant",
                        content: `Created file "${path}"`,
                        timestamp: new Date(),
                    });
                    project.currentFile=null;
                    project.markModified("files");
                    await project.save();
                }
            }

        })
        console.log(`[Background AI] Successfully generated project ${projectId}`);

        const project=await Project.findById(projectId);
        if(project){
            project.status="completed";
            project.version=1;
            if(result.description){
                project.name=result.description;
            }
            project.messages.push({
                role: "assistant",
                content: `Website generation complete! You can view and edit the files.`,
                timestamp: new Date(),
            })
            await project.save();
        }
    }
    catch(err){
        console.error(`[Background AI] Fatal generation error for project ${projectId}:`,err);
        await Project.findByIdAndUpdate(projectId, {
            status: "failed",
            error: err.message,
            $push: {
                messages:{
                    role: "assistant",
                    content: `❌ Generation failed: ${err.message}`,
                    timestamp: new Date(),
                }
            }
        })
    }

}
//now we can generate the content in the background,when we enter the prompt(by creating this function  runBackgroundGeneration)


//now after that we will create the controller function here,for that we will add the method,it will be GET & path: /api/projects    

// GET: /api/projects                                                => API type/method:(GET)  & endpoint(path): /api/projects    for this function(listProject)
//List all projects owned by the user(summary only,no file contents).    => description(comment)
export async function listProjects(req,res){
    //we will use this function to display the list of all project owned by single user
    //in this listProjects we will add if statement,in this if we will add, if not of req.user
    if(!req.user){//so if the user is not available in the request,it means the user is not authenticated
        res.status(401).json({error: "Unauthorized"}) //so just add res.status(401).json({}) error will be Unauthorized
        return;//then we will add the return
    }
    //now suppose if the user is authenticated:
    //in this case just add const projects equal to await & then use Project model,so add project.find(),so just add find method
    const projects=await Project.find(//& in this find method add the object in {},ehere we will add the owner property,
        {owner: req.user.userId},//so this owner property will be the req.user.userId , then we will add next property
        {name: 1, description: 1, version: 1, createdAt: 1, updatedAt: 1},
    ).sort({updatedAt: -1}); //then we will add .sort(), in this sort provide the object{},where we will add updatedAt -1

    //now we can send the response here,so let's add the res.json(),& in this one provide the projects 
    res.json(projects)//so here we will get list of projects owned by a single user

}

//now we will create another function

// GET: /api/projects/:id                  method(type): GET   path(endpoint): /api/projects/:id   
//Get full project details.             =>description:(complete details of the individual project)
export async function getProject(req,res){//here we will get the deatials of a single project
    //we will add if not of req.user
    if(!req.user){//so if the user is not available in the request,it means the user is not authenticated
        res.status(401).json({error: "Unauthorized"}) //so just add res is res.status(401).json({}) error will be Unauthorized
        return;//then we will add the return
    }
    //after that we have to find the project details,so just add const project equal to await,& here we will use the Project model
    const project=await Project.findOne({_id: req.params.id, owner: req.user.userId})//& in this Project model we will add
    //findOne() method,now in this findOne() add the object{},where we will add _id & in this _id just add the req.params.id
    //bcoz in this req params(we are getting the id i.e. :id),so we will add the req.params.id,after that we will provide the
    //owner,so the owner property will be: req.user.userId

    if(!project){//now after that let's add if statement,if not of project[if we could not find the project(data) ]
        res.status(404).json({error: "Project not found"});//in this case just add the res.status() 404 then json with the error message: Project not found
        return; //& return
    }
    //now suppose the project data is available,
    const filesObj ={};//then we will add the const filesObj,it will be empty object{}
    for(const [path, entry] of Object.entries(project.files)){ //then we will add for off loop,in this for of we will add const path & entry then of Object.entries() then add the project.files
        filesObj[path]=entry.content;//then we will add filesObj then add the path equal to entry.content
    }
    //now after that we can send the response,so let's add res.json() & in this json let's provide the details 
    res.json({
        _id: project._id, //in this res.json we will add _id property,so it will be our project._id
        name: project.name,//then we will add the name,in this name we will add the project.name
        description: project.description,//after that we will add description,it will be project.description
        files: filesObj,  //then we will add files,in this files simply add this: filesObj
        messages: project.messages, //then we will add the messages,it will be project.messages
        version: project.version,//then we will provide version,it will be project.version
        status: project.status, //then we will add the status,it will be project.status
        filesPlanned: project.filesPlanned, //then we will add the filesPlanned,it will be project.filesPlanned
        filesGenerated: project.filesGenerated, //then we will add the filesGenerated,it will be project.filesGenerated
        currentFile: project.currentFile, //then we will add the currentFile,it will be project.currentFile
        error: project.error, //then we will add the error,it will be project.error
        createdAt: project.createdAt,   //then add createdAt property,it will be project.createdAt
        updatedAt: project.updatedAt  //then add next property,i.e. updatedAt property,it will be project.updatedAt
    })
}//so we have completed our function,to get the details of individual project 

//now we will create next function (i.e. eleteProject)

// DELETE: /api/projects/:id                      => method(type): DELETE   path(endpoint): /api/projects/:id   
//Delete a project.                             =>description:  we will use this function to delete a project
export async function deleteProject(req,res){
    //we will add if not of req.user    [in this deleteProject we will check the user is authenticated or not]
    if(!req.user){//so if the user is not available in the request,it means the user is not authenticated
        res.status(401).json({error: "Unauthorized"}) //so just add res is res.status(401).json({}) error will be Unauthorized
        return;//then we will add the return
    }
    //now if the user is authenticated(available), in this case we will add const result equal to await & use the Project model
    const result=await Project.findOneAndDelete({_id: req.params.id,owner: req.user.userId})//so add Project.findOneAndDelete(),in this one find the project with this id(project id) & delete the project
    //in this one we will add the obj{} where we will add _id,it will be req.params.id then we will add owner it will be req.user.userId

    if(!result){//now after that we will add if statement,if not of result,
        res.status(404).json({error: "Project not found"});//so in this case let's add res.status(),it will be 404 & provide the error i.e. : Project not found
        return;
    }
    //& if the result is available in this case,let's add res.json(),& simply add the message,that will be success message,it will be true
    res.json({success: true})
}//so the project will get deleted with this function

//now we will create another function

// PUT: /api/projects/:id/files                  => method(type): PUT   path(endpoint): /api/projects/:id/files 
//Update project files(manual edits).         =>description:(so it will update the project file when we will edit the code manually)
export async function updateProjectFiles(req,res){//so when we will make changes in the code file,it should update the project files in the database
    //so here let's add const files equal to & get this files from the req.bod
    const {files}=req.body;
    if(!files || typeof files!='object'){//after that we will add if statement,if not of files or(||) type of files not equal to object
        res.status(400).json({error: "files object is required"})//in this case just add res.status() 400,& json error will be: files object is required
        return;//then we will add the return
    }
    //now add if statement,if not of req.user in this case we will add the message that is res.status() 401 & json error will be unauthorized
    if(!req.user){
        res.status(401).json({error: "Unauthorized"});
        return;
    }
    //now if user is authenticated(available) then add const project equal to await & use Project model.so let's add Project.findOne()
    const project=await Project.findOne({_id: req.params.id, owner: req.user.userId});//& in this findOne add the _id it will be req.params.id & add owner & provide req.user.userId
    //so here we will find the project

    if(!project){//now let's add if statement,if not of project(so if the project is not available,in this case just add the message)
        res.status(404).json({error: "Project not found"})//so add res.status() 404 .json error & the message is: Project not found
        return;
    }
    //& suppose if the project is available,in this case:

    //Rebuild project files map with content & hashes
    const newFiles={}; //so let's const newFiles,it will be empty object{}
    for(const [path,content] of Object.entries(files)){//then we will add for of,const path & content of Object.entries() & provide project.files
        if(typeof content === "string"){//now in this for of we will add if statement,if type of content equal to string
            newFiles[path]={content, hash: hashContent(content)}//in this case add new files,& add path equal to object{} & provide the content,then provide hash property
            //in this one(hash) we will add hashContent & inside it provide content(& we have to hash our content using crypto)
        }//& we are using this hashContent here, in this for of
    }
    //now after that let's come here & provide the project.files equal to newFiles
    project.files=newFiles;
    project.markModified("files");
    await project.save();//then we will add await project.save()

    const filesObj={};//& after that let's add const filesObj,it will be empty obj{}
    for(const [path,entry] of Object.entries(newFiles)){//then we will add for of,const path & entry of Object.entries() & provide the files
        if(entry && typeof entry.content === "string"){//now in this for of we will add if statement,if type of content equal to string
            filesObj[path]=entry.content;//in this case add filesObj,& add path it will be entry.content
        }
    }
    //& after that we can simply add the response,so just add res.json() & provide one object{}
    res.json({//in this object,we have to provide the project details
        _id: project._id, //in this res.json we will add _id property,so it will be our project._id
        name: project.name,//then we will add the name,in this name we will add the project.name
        description: project.description,//after that we will add description,it will be project.description
        files: filesObj,  //then we will add files,in this files simply add this: filesObj
        messages: project.messages, //then we will add the messages,it will be project.messages
        version: project.version,//then we will provide version,it will be project.version
        createdAt: project.createdAt,   //then add createdAt property,it will be project.createdAt
        updatedAt: project.updatedAt  //then add next property,i.e. updatedAt property,it will be project.updatedAt
    })
}


//now we will create another function

// POST: /api/projects/:id/publish           => method(type): POST   path(endpoint): /api/projects/:id/publish 
//Mark a project as publically published         => description: using this we can publish a project,we can mark it as public so it can be visible to anyone
export async function publishProject(req,res){
    //user authentication check: (if the user is available or not in req body)
    //add if statement,if not of req.user in this case we will add the message that is res.status() 401 & json error will be unauthorized
    if(!req.user){//user is not available
        res.status(401).json({error: "Unauthorized"});
        return;
    }
    //now if user is authenticated(available) then we will add const project equal to await & use the Project model,
    const project=await Project.findOneAndUpdate( //so just add Project.findOneAndUpdate(),
        //now in this one add our first object,in this one just add _id it will be req.params.id then we will add owner it will be req.user.userId
        {_id: req.params.id, owner: req.user.userId},//we have to update the published property,so we are providing the method findOneAndUpdate 
        //& it will help us to find the record
        {published: true},//then we will provide next object,where we will add published property,& make it true,so it will be publically available
        {returnDocument: "after"}//& after that we will add next object,where we will add return document & provide after
        //so it will return the updated document
    );
    //now after that here we will add if statement,
    if(!project){//if not of project(means if we didn't get the project after update),so in this case we will add res.status() 404 & then we will add the error message
        res.status(404).json({error: "Project not found"});
        return;
    }
    //& if the project is available after update then we will add res.json(),with the success true & we will add the 
    res.json({success: true, published: project.published});//published property it will be project.published
}

//now we will create another function

// GET: /api/projects/public/:id                             => add method type will be GET,then we will add the endpoint: /api/projects/public/:id  
//Get a publically published project details (without auth).   => (then we will add the description)
//(it means using this function we can display the details of individual project & it can be visible to anyone who is not authenticated )
export async function getPublicProject(req,res){//so here we will add the function name getPublicProject
    const project=await Project.findById(req.params.id); //so in this one we will add const project equal to await 
    //Project.findById(),& we will get the id from req.params.id [here we are not checking the authentication]
    //then we will add the if statement,if not of project(suppose we could not find the project,using this id provided in the params)
    if(!project){//then we will add res.status() 404 & the error message
        res.status(404).json({error: "Project not found"});
        return;//& add return
    }
    //then we will add another if statement,we will add if not of project.published,(suppose the project is available but 
    if(!project.published){//the published property is false) then we will add res.status() 403,& then add error message
        res.status(403).json({error: "Project is not published yet"});//it means project is available but it is not public
        return;
    }
    //now suppose it(project) is public,then in this case we will add const filesObj will be empty obj{}
    const filesObj={};//then we have to add for of
    for(const [path, entry] of Object.entries(project.files)){ //then we will add for off loop,in this for of we will add const path & entry then of Object.entries() then add the project.files
        filesObj[path]=entry.content;//then we will add filesObj then add the path equal to entry.content
    }
    //& after that we can send the response,for sending the response 
    //so, we can simply add the response,so just add res.json() & provide one object{}
    res.json({//in this object,we have to provide the project details
        _id: project._id, //in this res.json we will add _id property,so it will be our project._id
        name: project.name,//then we will add the name,in this name we will add the project.name
        description: project.description,//after that we will add description,it will be project.description
        files: filesObj,  //then we will add files,in this files simply add this: filesObj
        version: project.version,//then we will provide version,it will be project.version
    })
    
}
//get the details of publically published project:(so here we will get the entire details of the project,& it will be visible
//to all user without authentication)


//so we have added all empty functions for this project controller(now we will add the functionality in each function one by one)


//after creating these controllers,we will create the API routes[for that we have to create the route file(i.e. projectRoutes.js)]



//now we have to add the functionality for the chat,(it means we can enter the prompt in the chat to revise the website or
// again edit the website,for that we will create a seperate file
//[now let's create the chat controller for creating the chat APIs,using that we will update our generated project=>chatController.js] )