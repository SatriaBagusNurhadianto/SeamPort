import { Command } from "commander";
import type { AnalysisResult } from "../types";

// command to analyse codebase 
export const analyzeCommand = new Command("analyze")
    .description("Analyze  an existing  codebase")
    .option("-p, --path <path>", "project path", ".")
    .action(async (options) => {
        const result: AnalysisResult = {
            project: {
                framework: "react",
                router: "unknown"
            },
            routes: [],
            warnings: []
        }
        console.log("Analysing project at:", options.path)
        console.log(JSON.stringify(result, null, 2))
    })