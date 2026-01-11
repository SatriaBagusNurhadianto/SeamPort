export type PackageManager = "npm" | "pnpm" | "yarn"

export type ReactProjectType =
    | "cra"
    | "vite"
    | "next"
    | "unknown"

export interface projectInfo {
    rootPath: string
    packageManager: PackageManager
    projectType: ReactProjectType
    isTypeScript: boolean
}