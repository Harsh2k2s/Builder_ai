//in this aiSchema we will use zod
import {z} from "zod";//so just add import z from zod (we will use this zod for creating the schema)

//& let's add export const GenerationResultSchema equal to z.object()
export const GenerationResultSchema=z.object({//here we will add the files,
    files:z.record(z.string(),z.string()),//& in this files just add z.record() & then z.string() then comma again add z.string()
    //next we will add the description,& in this description we will add z.string().default() & in this default provide generated project
    description: z.string().default('Generated project')
})
//so we have added GenerationResultSchema (so this generationResults will contain files)

//now after that we will create the next schema(in this one we will add the name i.e. FileOpSchema) equal to z.object()
const FileOpSchema=z.object({//& here we will add the details,so let's add operation(op), it will be z.enum()
    op:z.enum(["create", "update", "delete"]),//& in this one z.enum() add arr[] that will contains: create,update & delete (so these are the files operations)
    path: z.string(), //and after that we will add the path,& in this path let's add z.string()
    content: z.string().nullable().optional(), //then we will add content,so in this content provide z.string().nullable().optional()
    search: z.string().nullable().optional(), //then we will add search,& in this search add z.string().nullable().optional(), 
    replace: z.string().nullable().optional(),//then we will add replace,& in this search add z.string().nullable().optional(), 
})


//now after that we will create the next schema(in this one we will add the name i.e. RevisionResultSchema) equal to z.object()
export const RevisionResultSchema=z.object({//& here we will add the details,so let's add operation(op)
    operations: z.array(FileOpSchema), //here we will add the operations, it will be z.array() & provide the FileOpSchema (which is above schema that we had created)
    description: z.string().default('Applied revisions')//then let's add the description, it will be z.string().default() & here we will add: Applied revisions 
})

//now after that we will create the next schema(in this one we will add the name i.e. FilePlanSchema) equal to z.object()
export const FilePlanSchema=z.object({//& here we will provide the files
    files: z.array( //so let's files property, it will be z.array(), in this arr() let's add z.object() 
        z.object({//now in this one we will add the path,it will be z.string()
            path: z.string(),
            description: z.string(), //then we will add the description,it will be z.string()
            exports: z.string().optional().default(""),//then we will add exports,in this exports we will add z.string().optional().default("") & in this provide empty string ""
            imports: z.array(z.string()).optional().default([]),//then we will add imports,in this imports just provide z.array() it will be z.string() then add .optional().default(),& in this add empty arr[]
        })
    ),
    projectName: z.string().default('Generated Project'),//we will add the project name,in the project name we will add z.string().default() & then we will add the value i.e. Generated Project
    projectDescription: z.string().default('A React project')//then add project description,it will be z.string().default() & data will be: A React project
})//so we have created the FilePlanSchema


//now after that we will create the next schema(in this one we will add the name i.e. FileCodeSchema) equal to z.object()
export const FileCodeSchema=z.object({//& here we will add the details
    code: z.string(), //then add code, it will be z.string()
})

//so we have created all these schemas

