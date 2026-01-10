import { Command } from "commander";
// command to analyse codebase 
export const  analyzeCommand  = new Command("analyze")
.description("Analyze  an existing  codebase")
.option("-p, --path <path>", "project path",".")
.action(async(options)=>{
    console.log("Analysing project at:", options.path)
})