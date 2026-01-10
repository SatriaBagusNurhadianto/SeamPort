import { Command } from "commander";
// command to analyse codebase 
export const  analyseCommand  = new Command("analyse")
.description("Analyse  an existing  codebase")
.option("-p, --path <path>", "project path",".")
.action(async(options)=>{
    console.log("Analysing project at:", options.path)
})