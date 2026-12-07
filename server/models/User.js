
//In this User.js file let's create the model(user model),& for creating the model first we have to create the schema(user schema)
import mongoose, {Schema} from "mongoose"  //& from this mongoose let's get the schema
import bcrypt from 'bcrypt' //here we will import bcrypt from bcrypt package

//& after getting the Schema,here just add const User schema equal to new Schema(),& in this Schema we have to define all 
//the properties that we will store for this user data(so just add the name & in this name we will add the type,type will be
//string, & then we will add the required,& the required will be true,to store the user data this name field will be required),
//then we add the email,then we will add the password

//Schema:
const UserSchema=new Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true, lowercase: true, trim: true},
    password: {type: String, required: true}//then add the password,for adding the user data
},{timestamps: true})//then we will add comma & provide one object in {},in this one provide the timestamps true,so it will
//automatically add the time & date when this data was created or modified

//now after that here we will add a function(Hash password => it means we will encrypt the user's password,before we save the password in database)

//Hash password before saving
UserSchema.pre('save', async function(){//so just add the UserSchema here, then .pre(),& provide the event save,then add the comma & create the async arrow function()=>{}
    if(!this.isModified('password')) return;//now in this function let's add the if statement & provide if not of 
    //this.isModified(),& provide the password,then simply add return

    //after that we will add const salt, we will generate the salt for encrypting the password,so just add const salt equal to 
    const salt=await bcrypt.genSalt(10)//await & here we will use the bcrypt package,so just add bcrypt.genSalt(),& provide the saltRound 10
    this.password=await bcrypt.hash(this.password,salt)//then we will add this.password equal to await,then add bcrypt.hash(),
    //that will hash the password so just add this.password & provide the salt here,so now we will get the encrypted password
})

//compare password method
UserSchema.methods.comparePassword=async function(password){ //let's add UserSchema.methods.comparePassword equal to async function()=>{} & this function parameter we will get the password
    return bcrypt.compare(password,this.password)//& after that just add return & in the return we will use the bcrypt.compare() here
    //& provide the password then provide this.password
}

//now after that we can create the user model [so just add export const User equal to mongoose.model(),& provide the model name User,then add the schema that is UserSchema]
export const User=mongoose.model('User',UserSchema)

//so we have created the user model here:


//now after that we will create the controller,using that we can create the user account or user can login with the existing account



//unique: true =>email should be unique for creating a new account

//lowercase: true => it will store the data in lowercase (for email)

//trim: true =>so it will remove the extra space from the begining & end (of this email id)



//in this project, first we will create the APIs for user authentication,(it means user can create an account,or login into 
//existing account & the user data will get saved in the model,for that we will create the model & using the model we can
//store the data in MongoDB database)