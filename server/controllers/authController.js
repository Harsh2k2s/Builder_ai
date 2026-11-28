//in this authController we have to create the controller function
import {User} from "../models/User.js" //imported User model (now with the help of this User model we can generate any user)
import jwt from 'jsonwebtoken' //import jwt from jsonwebtoken package to generate the token

//
const JWT_SECRET=process.env.JWT_SECRET || "fallback_secret"

//Helper to set cookie
const setSessionCookie=(req,payload)=>{//let's add const setSessionCookie equal to arrow function()=>{}, & provide the req & then provide payload
    //we will generate a token[for generating the token => const token = jwt.sign() ]
    const token=jwt.sign(payload, JWT_SECRET, {expiresIn: "30d"})//now in this one we will add const token equal to jwt.sign(),& provide the payload here & add comma & here we have to add one secret key(that we will store in the .env),so provide the secret key(JWT_SECRET)
    //& here we will provide expiry time for this token,so just add expires in 30days
    //after generating the token let me provide,res.cookie(),& in this one just add the token, comma & provide the token,then add comma & provide one object{}
    res.cookie('token', token,{
        httpOnly: true, //in this one provide httpOnly:true,
        secure: process.env.NODE_ENV === "production",//then we will add secure,so let's add secure it will be process.env.NODE_ENV equal to production,if it is production then we will add secure true
        sameSite: "lax", //then we will add samSite,it will be lax
        maxAge: 30*24*60*60*1000, //30 days    [then we will add maxAge: => so just add this maxAge,it means it will be expire in 30 days]
        path: "/", //then we will add the path("/")
    })//so we have to provide these configuration for the cookie
}

export async function register(req,res){ //so just add export async function{},& the function name is register & in this function parameter we will get the req & res
    //in this(registration or user register) one we need some data from the request
    const {name, email, password}=req.body//so just add const {} equal to req.body,so in the request body we will send some 
    //data for user registration,so we need the name,email & password for user registration,so just add name,email & password
    //from req body

    //after getting it from req body,we will add if statement & verify all data is available or not(i.e. for registration of any user these 3 data should be available)
    if(!name || !email || !password){//so just add if not of name or not of email or not of password,if any of these data is missing
        res.status(400).json({error: "Name, email, and password are required"})//then we will add the res,so just add res.status(), & set the status 400,then we will add .json(),& provide object{} where we will add the error & error message
        return;//then we will add the return
    }
    //now suppose all data is available, then we will add const trimmedEmail(or trim) equal to use the email.toLoweCase().trim()
    const trimmedEmail=email.toLowerCase().trim()//after that we will add const existing equal to await,we will find the existing data,
    const existing=await User.findOne({email: trimmedEmail})//so just add User model,here we will add User.findOne(),in this 
    //findOne we will add the email,bcoz the email id is unique,so we have added email & provide this trimmed email,& we will
    //find the existing user
    if(existing){//now we will add if statement if existing is true, it means we have the user existing with this email_id,in this case we cannot create an account
        res.status(400).json({error: "An account with this email already exists"})//then add res.status(400) & then json error so error is: this message that user is already existing with this email id
        return;//then return
    }
    //if the existing is false in this case,we can create the user(data)
    const user=await User.create({ //so just add const user equal to await & use the User model,so add User.create({}) => it will cerate a new user (with help of this User schema & create() method)
        name, //& provide the name,
        email: trimmedEmail, //then add the email,in the email we will store the trimmedEmail
        password //then we will add the password
    })
    //so it will create a new user in the database

    //after creating the user,we have to set the sessions(it means we will set the cookies in the session),using that we will
    //authenticate the user for every request,so for that we will create a new function(helper to set cookie => setSessionCookie)

    //now after generating the user(data),let's add this function set session cookie,in this one just add the response & then add object with user_id(that is the payload)
    setSessionCookie(res, {userId: user._id.toString(), email: user.email})

    //now after that we can send the response to user,so just add res.status(),201 then .json(),& in this response
    res.status(201).json({
        user: { //simply add the user property(in response), in this user property provide the _id,it will be user._id
            _id: user._id, //then we will add the name,so the name will be user.name,then provide email,email will be user.email
            name: user.name,
            email: user.email
        }
    })
}//so we have created our user registration function


//& next we will create the another function,that is login,
export async function login(req,res){ //so just add export async function{},& the function name is login & in this function parameter we will get req & res
     //in this one we need some data from the request(for login we only need the email & password)
    const {email, password}=req.body//so just add const {} equal to req.body,so in the request body we will send some 
    //data for user registration,so we need the email & password for user registration,so just add email & password
    //from req body

    if(!email || !password){//then we will add if not of email or(||) not of password [so we have added either email or password is not available]
        res.status(400).json({error: "email, and password are required"})//in this case we will set the status 400 & json()error & the error message
        return;
    }

    //then we will add the statement to find the user using this email_id 
    const user=await User.findOne({email: email.toLowerCase().trim()})//so let's add const user equal to await User.findOne(),& provide the email,so the email will be the email that we are getting from the request(body.req),then .toLowerCase(),then .trim()
    if(user){//now after that,we will add if user is not available,so add not of user,(suppose we could not find any user with this email_id )
        res.status(401).json({error: "An account with this email already exists"})//then we will add the res with status 401 & then json error & provide the error message
        return;
    }

    //now after that let's add the password check(suppose the user is available with this email_id then add const is_Valid equal to)
    const isValid=await user.comparePassword(password)//await & provide the user.comparePassword() method,& simply add the password here
    //so it will compare the given password with the saved password
    if(!isValid){ //& let's add if not of isValid ,in this case just add the response with a status 401 & json error &  provide error message 
        res.status(401).json({error: "Invalid email or password"});
        return;
    }
    //now suppose the password is valid,in this case we will set the session,so here we will use setSessionCookie(),where we 
    //will add the res then add the object{} with userId

    //now after generating the user data,let's add this function set session cookie,in this one just add the response & then add object with userId & then add email(it will be user.email)
    setSessionCookie(res, {userId: user._id.toString(), email: user.email})

    res.status(201).json({//then we will add res.status(),so let's add the status 201, & then json res(),in the json we will add the user property
        user: { //ijn this user property,we will add the _id,name & email
            _id: user._id,
            name: user.name,
            email: user.email
        }
    })
}
//so we have created the user login function

//next we will create the logout function:
//in this logout function,we don't need anything from the req,so here we will add _req
export async function logout(_req,res){ //so just add export async function{},& the function name is logout & in this function parameter we will get req & res
    //now after that just add the res.cookie(),& in this one just add the cookie name i.e. token & provide the empty string here(as token)
    res.cookie("token", "",{ //logout ke liye token ko empty string set kar do (& then we will add the configuration in this object)
        httpOnly: true, //in this object let's provide httpOnly:true,
        secure: process.env.NODE_ENV === "production",//then we will add secure,so let's add secure it will be process.env.NODE_ENV equal to production,if it is production then we will add secure true
        sameSite: "lax", //then we will add samSite,it will be lax
        maxAge: 0,        //  [then we will add maxAge: => so just add this maxAge,it means it will be expire in 0 days]
        path: "/", //then we will add the path("/")
    })
    res.json({success: true})//now after that simply add res.json(),in this json provide the success property & provide true
}//so we have created the logout function also

//& after that we have the last function,that is me that will return the user's(own data)
//after that let's add one more function, that will return the same user data,so just add the function name me(that will return the own data for the user)
export async function me(req,res){ //so here let's add the if statement,
    if(!req.user){ //if not of req.user[it means we don't have the user(data) in the req] & this user property will be added
        // using a middleware that will create after creating this controller
        res.status(401).json({error: "Not authenticated"})//so here we will add the res.status(),& provide the status 401,then 
        //we will add .json(),in this json provide the error mesaage,that is not authorized
        return;
    }//so if the user property is not available in the req,we will display this message in the return,that is not authorized & then we will add the return

    //now suppose if the user is available,so just add const user equal to await then we will add User model.findById(),& let's add the req.user.userId then we will add .select(),& in this select provide -password
    const user=await User.findById(req.user.userId).select("-password");//so it will exclude the password
    if(!user){//& after that we will add if statement,if not of user,then add res.status(),404 & provide the message "User not found"
        res.status(404).json({error: "User not found"});
        return; //& then return
    }
    res.json(user)//& then finally here we will add the res.json(),& in this json add the user(data)
}


//now we have to add this req.user using a middleware => (so let's me create the middleware also, that will get executed
// before our controller function)














//create the controller,using that we can create the user account or user can login with the existing account