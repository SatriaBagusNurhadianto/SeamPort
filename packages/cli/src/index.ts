#!/usr/bin/env node
import { Command } from "commander";


const program = new Command;


program
.name ("portsmith")
.description("Port large codebases  bettween  frameworks  safely")
.version("0.1.0")


program.parse()