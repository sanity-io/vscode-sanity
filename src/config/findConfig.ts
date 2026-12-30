import vscode from 'vscode'
import path from 'node:path'
import os from 'node:os'
import {promises as fs} from 'node:fs'
import {xdgConfig} from 'xdg-basedir'

export interface Config {
  api: {
    projectId: string
    dataset: string
    token?: string
  }
  schemaExtraction?: {path?: string}
}

interface ParsedJson {
  api?: Config['api']
  authToken?: string
}

export async function loadConfig(basePath: string): Promise<Config['api'] | false> {
  let dir = basePath
  while (!(await hasConfig(dir))) {
    const parent = path.dirname(dir)
    if (!dir || parent === dir) {
      // last ditch effort, check if we are in a studio monorepo
      const folders = vscode?.workspace?.workspaceFolders || []
      dir = (folders.length && folders[0].uri.fsPath + '/studio') || '/'
      if (!(await hasConfig(dir))) {
        return false
      }
    } else {
      dir = parent
    }
  }

  const configContent = await fs.readFile(path.join(dir, 'sanity.json'), 'utf8')
  const config = parseJson(configContent)
  if (!config || !config.api || !config.api.projectId) {
    return false
  }

  const cliConfigContent = await fs.readFile(getGlobalConfigLocation(), 'utf8')
  const cliConfig = parseJson(cliConfigContent)

  return cliConfig ? {...config.api, token: cliConfig.authToken} : config.api
}

async function hasConfig(dir: string): Promise<boolean> {
  return fs
    .stat(path.join(dir, 'sanity.json'))
    .then(() => true)
    .catch(() => false)
}

function isParsedJson(value: unknown): value is ParsedJson {
  return typeof value === 'object' && value !== null
}

function parseJson(content: string): ParsedJson | false {
  try {
    const parsed: unknown = JSON.parse(content)
    return isParsedJson(parsed) ? parsed : false
  } catch {
    return false
  }
}

function getUserName(): string | undefined {
  return process.platform === 'win32'
    ? `${process.env.USERDOMAIN}\\${process.env.USERNAME}`
    : process.env.USER
}

function getGlobalConfigLocation() {
  const user = (getUserName() || 'user').replaceAll('\\', '')
  const configDir = xdgConfig || path.join(os.tmpdir(), user, '.config')
  return path.join(configDir, 'sanity', 'config.json')
}
