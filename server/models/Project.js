//to create the API for project feature,we will store the project data in databse, & to store any data in database,we need to
//create the model(so let's create the project model => Project.js)

//In this Project.js file let's create the model(Project model),& for creating the model first we have to create the schema(Project schema)
import mongoose, {Schema} from "mongoose"  //& from this mongoose let's get the schema

const MessageSchema=new Schema({//so here let's provide const MessageSchema equal to new Schema({}),so here we will add the object
    //in this object{} we will add the first property,so the first property will be role(for the message),in this role first 
    //we will add the type,& the type will be string,then we will add the enum,in this enum we will add the accepted values
    //so it could be user or assistant,& then we will add the required,it will be true,
    role: {type: String, enum: ["user", "assistant"], required:true},
    content: {type: String, required:true},//after that we have to add the message(content),so the content type will be string, & required true
    //after this content we will add the timestamp
    timestamp: {type: Date, default: Date.now },//so the timestamp will be, type=> Date, & default=>value will be Date.now
},{_id: false})//now here we don't have to generate the id,so just add one object{} here,& in this object{} provide _id & provide
// false, so it will not generate id for this message

//now after that let's me complete this filesPlannedproperty,for this we will create PlannedFileSchema
const PlannedFileSchema=new Schema({//here we will add const PlannedFileSchema equal to new Schema(),in this new Schema add one object{},
    //in this object{} we will add the path,we will add the path property,& in this path property provide the type string,& required true,so for the files there will be a path
    path: {type: String, required: true},
    description: {type: String, required: true},//& after that we will add the description,in the description just add type string,& required true
    //so there will be a path & description for the files
},{_id: false})//now here we will add the comma here & provide another object{},where we will add _id & make it false
//so it will not generate the id for this PlannedFileSchema

//& after getting the Schema,here just add const Project schema equal to new Schema(),& in this Schema we have to define all 
//the properties that we will store for this Project data(so just add the name & in this name we will add the type,type will be
//string, & then we will add the required,& the required will be true,to store the Project data this name field will be required),
//then we add the email,then we will add the password

//Schema:
const ProjectSchema=new Schema({//now in this ProjectSchema we have to define all the properties,so first we will add the name
    name: {type: String, required: true, default: "Untitled Project"},//so it will be the name of project & then we will add the default value,it will be: Untitled Project
    //so if we are not providing the name,the project name will be untitled project
    description: {type: String, default: ""},//then we have to add the description
    //we will add the property name,so the property name will be description,the type will be string,& the default value will be empty string ""
    files: {type: Schema.Types.Mixed, default: {} },//then add next property,next property will be files,so let's add files
    //so the type will be our Schema.Types.Mixed , so this is the type for this file property & then we will add the default value 
    //here,in this default we will add the empty object{}
    messages: { type: [MessageSchema], default: [] },//now after that we have to add the messages (& provide this MessageSchema here in this this message type)
    //we will add the property name,so it will be messages,then we will add the type,so in this type we have to create another
    //schema,so let's add the empty arr[] here & here we will provide the another schema,& then we will add the default,so in
    //this default we will add the empty arr[]   (now let's add the schema for this message type)
    version: {type: Number, default: 0},//after that we have to add the version(in this ProjectSchema),so it will be project version
    //so the type will be number, & default value will be 0
    owner: {type: Schema.Types.ObjectId, ref: "User", required: true},//after that we have to add the owner,(so it will be project owner)
    //so just add owner,in this owner property let's provide the type,& the type will be our user data,so just add type property,
    //& in this one just add Schema.Types.ObjectId & then we will add the reference,& in this ref we will add the User model, then we will add the required,so the required property will be true
    published: {type: Boolean, default: false},//next we will add the another property,that is published,so just add published
    //the type will be boolean & default value will be false,(so by default the published will be false),& user can make the
    //project published,so it will be accessible by any user without authentication
    status: {type: String, enum: ["pending", "generating", "revising", "completed", "failed"], default: "pending"},//then we
    //will add the project status,so let's add status,in this status we will add type string,& then we will add the enum,in
    //this enum we have to add all the accepted values in arr[],so the project status could be pending,generating,revising,completed or failed & here we will add the default value for the status,so the default value will be pending
    filesPlanned: {type: [PlannedFileSchema], default: []},//next we will add the filesPlanned,so let's add the property name filesPlanned
    //for this filesPlanned add the type,& in this type we have to add the schema only(schema of the filesPlanned),so let's 
    //add the type & provide the arr[],& then add default,& default value will be empty arr[]
    filesGenerated: {type: [String], default: []},//& let's add the next property that will be filesGenerated,in this filesGenerated
    //just add the object{} with the type,in this type we will add the arr[] with string,then we will add the default,& in this default we will add the empty arr[]
    currentFile: {type: String, default: null},//next we will add currentFile,so in this currentFile let's add the type string,
    //& default value will be null
    error: {type: String, default: null},//now we will add error,in this error property we will add the type string,& default is null
},{timestamps: true})//then we will add comma & provide one object in {},in this one provide the timestamps true,so it will
//automatically add the time & date when this data was created or modified

//now after that here we will add a function(Hash password => it means we will encrypt the user's password,before we save the password in database)



//now after that we can create the user model [so just add export const User equal to mongoose.model(),& provide the model name User,then add the schema that is UserSchema]
export const Project=mongoose.model('Project',ProjectSchema)//created this Project model using ProjectSchema & save it in Project

//so we have created the Project model & using this Project model we can store the data in database,now we can create our controllers(projectController.js)



//so after creating the APIs for authentication,next we have to create the APIs for the project,so that we can create the
//project using AI,we can create the website using AI.