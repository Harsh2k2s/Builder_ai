import { createOpenAI } from "@ai-sdk/openai";  //& from here(this package: @ai-sdk/openai) get createOpenAI
import { generateObject } from "ai";
import pMap from "p-map";
import {FileCodeSchema,FilePlanSchema,RevisionResultSchema} from './aiSchema.js'
import {buildFileCodeSystem,FILE_PLAN_SYSTEM,REVISE_SYSTEM} from './prompts.js'
import {normalizeContent} from './contentNormalizer.js'
import { validateAndFixCode,validateRevisionContent } from "./codeValidator.js";

// --- OpenRouter Model Client Setup ---

//for this client setup,let's provide the const model equal to and use the MODEL(from the env variable) using process.env.OPENROUTER_MODEL
const MODEL=process.env.OPENROUTER_MODEL || "openrouter/free";//after that let's add or(||) & provide openrouter/free
const MAX_CONCURRENCY=parseInt(process.env.AI_MAX_CONCURRENCY || "6", 10)//then we will add MAX_CONCURRENCY equal to parseINT(),
//in this parseINT we will add process.env. & let's provide AI_MAX_CONCURRENCY & if it is not available then we will add(||) 6 then comma 10

//after adding it let's provide const openrouter equal to createOpenAI(),in this createOpenAI just add the baseURL
const openrouter=createOpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY, //then we will add the apiKey, so let's provide process.env. then provide OPENROUTER_API_KEY (from the environment variable)
})
//now after that we have to create the model here
const model=openrouter(MODEL);//so just add const model equal to openrouter(), & in this openrouter provide our MODEL

//so let's create the function also that will handle the single file generate
//Generate a single file's code
async function generateSingleFile(file,allFiles,prompt,alreadyGeneratedFiles){//so just add async function & write the function name generateSingleFile()
    //now for generating the singleFile code here we will provide the file,then allFiles,after that we will provide the 
    //prompt,then provide alreadyGeneratedFiles in parameter

    //so in this function just add const system equal to buildFileCodeSystem() here we will add allFiles & provide alreadyGeneratedFiles
    const system= buildFileCodeSystem(allFiles, alreadyGeneratedFiles);
    //then we will add const userMsg equal to `` & provide Project & here provide the prompt,& after this prompt provide message & then we will add the file.path then add the purpose,it will be file.description
    const userMsg=`Project: ${prompt}\n\nWrite the complete code for: ${file.path}\nPurpose: ${file.description}`;
    console.log(`[AI] Creating file: ${file.path}...`); //then we will add console log,
    const {object}=await generateObject({//after that just add const object equal to await & here we will use generateObject
        model, // & in this one provide the model
        schema: FileCodeSchema, //after that we will add the schema,so in this schema just add FileCodeSchema
        system, //then we will add system
        prompt: userMsg, //then we will add prompt,that is the user message
        maxRetries: 2,//then we will add the maxRetries,it will be 2
    })
    //after that here we will add let code equal to normalizeContent & import it
    let code=normalizeContent(object.code);
    if(code.trim().length===0){
        throw new Error("Generated code is empty after normalization");
    }
    //Apply post-generation validation and auto-fixing
    const validation=validateAndFixCode(code,file.path,{allPlannedFiles: allFiles});
    code=validation.code;
    if(validation.warnings.length>0){
        console.log(`[Validator] Code adjustments for ${file.path}:\n  -${validation.warnings.join("\n  - ")}`);
    }
    console.log(`[AI] Created file: ${file.path} (${code.length} chars)`);
    return {path: file.path, code}

}

//now we will create our function,using that we can generate the project,so add the comment below,
//Generate project files: plan first, then build files in order with fallback retries:[means first it will generate the plans,then it will build the files one by one]
export async function generateProject(prompt,callbacks){//so let's add the function,& export the function,so just add export
    // async function & write the function name generateProject(), so it will generate a project & in this project it will 
    //plan the files & then generate the files one by one
    //in this generateProject we have to provide the prompt & then we will add the callbacks in parameter

    // Phase 1: Plan          [so in the phase-1 we will plan the project]
    console.log(`[AI] Phase 1: Planning file structure for: "${prompt.slice(0,80)}..."`);//so let's add the message in console also(that we are plan the project)
    //we will add console.log() & provide a message in `` i.e. [AI] Phase 1: Planning file structure for: & provide the prompt in ${},
    //& in this prompt add the slice(), so it will display only 80 characters(when we add 0 & 80 in slice) & at the end we will add this ...
    //this message will be added in console
    
    //now after that let's add const object as plan equal to await & here we will use generateObject(import from ai)
    const {object: plan}=await generateObject({//now in this generateObject,add one object{} whetre we will add the model,
        model,
        schema: FilePlanSchema, //then add schema,in this schema just add FilePlanSchema
        system: FILE_PLAN_SYSTEM,//after this schema let's add system,in this system property provide the FILE_PLAN_SYSTEM (import from prompts.js)
        prompt: `Plan a React website for: ${prompt}`, //after that let's add prompt,so we will add `` Plan a React website for: & provide our given prompt
        maxRetries: 2, //then we will add our next property i.e. maxRetries, it will be 2
    });
    //now we will add if statement, if not of plan.files.find() in this find method,add the arrow function,& we will get the
    //first file(f or individual file) & then we will add file(f) .path equal to /App.js 
    if(!plan.files.find((f)=>f.path === "/App.js")){
        plan.files.unshift({//so in this case we will add plan.files.unshift(), in this simply add the path,it will be /App.js
            path: "/App.js",
            description: "Main application entry point",//then we will add the description,so the description is: Main application entry point
            exports: "default App",//then we will add exports,it will be default App
            imports: ["./styles.css"], //then add imports,& in the imports let's provide ./styles.css
        })
    }

    //in 2nd if statement,we will add if not of plan.files.find() in this find method,add the arrow function,& we will get the
    //2nd file(f or individual file) & then we will add file(f) .path equal to /style.css
    if(!plan.files.find((f)=>f.path === "/styles.css")){
        plan.files.push({ //so in this case we will add plan.files.push(), in this simply add the path,it will be /styles.css
            path: "/styles.css",
            description: "Global CSS: Google Font import, keyFrame, animations, utility classes",//then we will add the description,so the description is: Global CSS: Google Font import, keyFrame, animations, utility classes
            exports: "none",//then we will add exports,it will be none
            imports: [],//then add imports,it will be empty arr[]
        })
    }
    //now after that here we will add if statement,in this if we will add the callbacks? .onPlan 
    if(callbacks?.onPlan){
        await callbacks.onPlan(plan)//then just add await & here use the callbacks.onPlan() & provide the plan
    }

    //after that we will add console log here, so just add console.log() & in this just add `` & provide [AI] Phase 2: Generating
    //then add the plan.files.length => that will be total no. of files in ${},& then we will add files in parallel (concurrency
    //after that just add this ${MAX_CONCURRENCY} & add : & ${} here just add plan.files.map(),get the individual file(f) & after that it will
    //return file.path & then add .join() & in this join we will add comma(,) & space
    console.log(`[AI] Phase 2: Generating ${plan.files.length} files in parallel (concurrency=${MAX_CONCURRENCY}): ${plan.files.map((f)=>f.path).join(", ")}`);

    const files= {};//after this we will add const files, it will be empty object{}
    let pendingFiles=plan.files.map((f)=>({...f}));//then provide let pendingFiles equal to plan.files.map(),in this map we
    //will add the individual file(f) & after that add() {} & ...spread operator & this file(f)

    const maxRetryRounds=2;//now we will add maxRetryRounds,it will be 2
    for(let round=0;round<=maxRetryRounds;round++){//then we will add for loop,in this we will add let round (0 to maxRetryRounds)
        if(pendingFiles.length === 0) break;//then we will add if pendingFiles.length equal to 0, then simply add break
        //after that we will add if statement, if round>0 in this case we will add console log
        if(round>0){//& in this console log we have added [AI] Retry round & provide the round number,it will be maxRetryRounds
            //for pendingFiles.length then failed files: & insert the pendingFiles.map() then it will return file.path .join() using this comma & space
            console.log(`[AI] Retry round ${round}/${maxRetryRounds} for ${pendingFiles.length} failed files ${pendingFiles.map((f)=>f.path).join(", ")}`,
            );
        }
        //now after that just come here let's add const results equal to await & here we will use the pMap() [let's import it from p-map]
        const results=await pMap(//& in this pMap let's provide pendingFiles
            pendingFiles,
            async(file)=>{ //then add async function,here we will get the file as parameter 
                try{//& after that here we will add try-catch statement
                    if(callbacks?.onFileStart){ //now in this try we will add if callbacks?.onFileStart
                        await callbacks.onFileStart(file.path)//in this just add await callbacks.onFileStart() & in this add file.path
                    }
                    //here after this if statement just add const singleResult equal to await now we will use the function
                    //generateSingleFile(), & in this provide the file,then provide the plan.files, then provide prompt & files
                    const singleResult=await generateSingleFile(file, plan.files, prompt, files)
                    //now just if statement,in this if we will add callbacks?.onFileComplete
                    if(callbacks?.onFileComplete){//in this case we will add await callbacks.onFileComplete() then add the 
                        //file.path, & singleResult.code
                        await callbacks.onFileComplete(file.path,singleResult.code)
                    }//& after that simply add the return, in this return we will add the object{} with success: true & 
                    //provide the file & then we will add the result property, result will be: singleResult
                    return {success: true, file, result: singleResult}
                }
                catch(err){//now come here in this catch block,in this catch block we will add the return 
                    return {success: false, file, error: err};//& provide the object{} with success: false & provide the file & error it will be this err
                }
            }, //now after that here we will provide concurrency, it will be: MAX_CONCURRENCY
            {concurrency:MAX_CONCURRENCY},
        )
        //now after that here let's add const failedFiles, it is empty arr[]
        const failedFiles=[];//then we will add for of loop
        for(const entry of results){//just add const entry of result
            if(entry.success){//then provide if entry.success
                const {path,code}=entry.result;//in this we will add const path & code equal to the entry.result
                files[path.startsWith("/") ? path : "/" + path] = code;//then add files,in this add path.startsWith("/")
                //if it is true then path else "/" + path equal to code
            }
            else{//now we will add the else statement,in this else just add the console.warn() i.e. the warning,so we have added this warning
                console.warn(`[AI] File ${entry.file.path} failed in round ${round}: ${entry.error?.message || entry.error}`);
                failedFiles.push(entry.file);//after that we will add the failedFiles.push() & in thiz just add the entry.file
            }
        }//now after that here we will add the pendingFiles it will be equal to failedFiles
        pendingFiles=failedFiles;    
    }
        //now after that just add if statement,if pendingFiles.length>0
        if(pendingFiles.length>0){//so in this case let me provide const failedPaths equal to pendingFiles.map() & provide the
        //arow function with a single file(f) then it will return the file.path after that we will add .join() & then add comma & space
        const failedPaths=pendingFiles.map((f)=>f.path).join(", ");
        //then we will one message in console,i.e. console.error() 
        console.error(`[AI] Failed to generate ${pendingFiles.length} files after all retry rounds ${failedPaths}`);

        //& after this console just add if pendingFiles.some() & in this provide the individual file(f) with & return file.path equal to:  /App.js
        const appFile = pendingFiles.find((f) => f.path === "/App.js");
        if(appFile){ //in this case here we will add const extension(ext) equal to 
            const ext=appFile.path.split(".").pop()?.toLowerCase(); //files.path.split() & we will split using . then add .pop()?.toLowerCase()
            //now after that let's add if extension equal to css in this case just add file[] & in this add file.path equal to `` & insert /start then insert the file description & generation failed then please retry
            if(ext==="css"){
                files[appFile.path]=`/* ${appFile.description} - Generation failed, please retry */\n`
            }
            //after that we will add the else statement,in this else statement just add the files,& in this provide file.path 
            //equal to provide the string like this: "import React from 'react';\n\n" then we will add + & in the next line 
            else{//we will add the `` & provide this comment & in the next line just add `` & provide Purpose it will be appFile.description then + then we will add export default function,& it is placeholder then we have added + after that we will return,it will return a div with these classes,here we have the message in p tag
                files[appFile.path]= "import React from 'react';\n\n" + `// ⚠️ This file could not be generated. Please retry.\n` + 
                `// Purpose: ${appFile.description}\n\n` + "export default function placeholder() {\n" + 
                " return (\n" + 
                    " <div className='p-8 text-center text-zinc-400'>\n" +
                        " <p>⚠️ Component failed to generate. Please try again.</p>\n" + 
                    " </div>\n" +
                 " );\n" + 
                 " }\n";
            }
        }
    }
    //now after that just come here & we will add if statement,
    if(!files["/App.js"]){//& provide if not of files["/App.js"] , in this case just add throw new error & the error message is
        throw new Error("AI did not generate /App.js entry point");
    }
    //& after that just add the return here, in this return let's add the provide files & description,in this description we will add the plan.projectDescription
    return {files, description: plan.projectDescription};

}

//in this file we have to create one more function,i.e reviseProject function
export async function reviseProject(prompt,manifest,relevantFiles,recentMessages){//so let's add export async function & write the function name reviseProject()
    //in this reviseProject() we will get the prompt,after that we will get the manifest,then relevantFiles,& then recentMessages

    const contextParts=[];
    contextParts.push("## Current Project Files (manifest)");
    contextParts.push("```");
    for(const f of manifest){
        contextParts.push(`${f.path} (${f.hash}, ${f.size}B)`)
    }
    contextParts.push("```");

    if(Object.keys(relevantFiles).length>0){
        contextParts.push("\n## File Contents (for reference)");
        for(const [path, content] of Object.entries(relevantFiles)){
            contextParts.push(`\n### ${path}\n\`\`\`\n${content}\n\`\`\``)
        }
    }

    if(recentMessages?.length>0){
        contextParts.push("\n## Recent Conversation");
        for(const msg of recentMessages.slice(-3)){
            contextParts.push(`${msg.role}: ${msg.content}`)
        }
    }
    contextParts.push(`\n## Revision Request\n${prompt}`);

    console.log("[AI] Revising Project...");

    const {object: rawParsed}=await generateObject({
        model,
        schema: RevisionResultSchema,
        system: REVISE_SYSTEM,
        prompt: contextParts.join("\n"),
        maxRetries: 2
    })

    if(rawParsed && Array.isArray(rawParsed.operations)){
        rawParsed.operations=rawParsed.operations.map((op)=>{
            if(!op || typeof op !== "object") return op;
            let opStr=String(op.op || "").trim().toLowerCase();

            if(["create", "add", "new"].includes(opStr)) op.op= "create";
            else if(["update", "edit", "modify", "patch"].includes(opStr)) op.op= "update";
            else if(["delete", "remove", "del", "rm"].includes(opStr)) op.op= "delete";

            if(op.path && typeof op.path === "string" && !op.path.startsWith("/")){
                op.path="/" + op.path;
            }

            if(op.content) op.content=normalizeContent(op.content);
            if(op.search) op.search=normalizeContent(op.search);
            if(op.replace) op.replace=normalizeContent(op.replace);

            if(op.op === "create" && op.content){
                const validation=validateRevisionContent(op.content, op.path, "create");
                op.content=validation.content;
                if(validation.warnings.length>0){
                    console.log(`[Validator] Revision Create adjustments for ${op.path}:\n  - ${validation.warnings.join("\n  - ")}`);
                }   
            }
            else if(op.op === "update" && op.replace){
                const validation=validateRevisionContent(op.replace, op.path, "update");
                op.replace=validation.content;
                if(validation.warnings.length>0){
                    console.log(`[Validator] Revision Update adjustment for ${op.path}:\n  - ${validation.warnings.join("\n  - ")}`);
                }
            }
            return op;
        })
    }
    return rawParsed

}


//to complete thses functions we need some schemas(in aiSchema.js)