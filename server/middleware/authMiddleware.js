import jwt from "jsonwebtoken";  //in this authMiddleware we will import jwt from jsonwebtoken package

//then we will create a function,
export function authMiddleware(req,res,next){//so just add export function & the function name is authMiddleware,& in this
    //function parameter we will get the req,res & next function
    const token=req.cookies.token;//let me find the token from req,so just add const token equal to req.cookies.token

    if(!token){//now let's add if statement,now we will check the token availablity,so just add if not of token(if token is not available)
        return res.status(401).json({error: "Access denied. No session token provided."});//then simply add the res with a status 401,& provide the json with the error message
    }
    //& if suppose the token is available,then we will add the try-catch statement

    try{ //in this try block we will decode the token,so just add const decodeed equal to jwt.verify(),& provide the token,
        const decoded=jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');//& then provide the process.env.JWT_SECRET or(||) fallback_secret
        req.user=decoded;//now after that let's add the req.user equal to decoded,
        //so we have added the req.user property, & in this one we will store the decoded value,& then we will execute the controller using the next() function
        next()
    }
    catch(err){//now here come in the catch block,we will add the err & provide res.status() 401 & then provide the json with the error
        res.status(401).json({error: "Session expired or invalid. Please sign in again."});
    }
}

//so we have created the middleware,that will get executed before executing our controller

//now after creating the controller & middleware,we will create the route



//now we have to add this req.user using a middleware => (so let's me create the middleware also, that will get executed
// before our controller function)