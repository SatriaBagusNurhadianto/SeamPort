export interface RouteInfo {
  path: string
  component: string
  sourceFile: string
  dynamic: boolean
}

export interface AnalysisWarnings {
  message: string
  file?: string
}

export interface AnalysisResult {
  project: {
    framework: "react"
    router: "react-router" | "none" | "unknown"
  }
  routes: RouteInfo[]
  entryFile?: string
  warnings: AnalysisWarnings[]
}
