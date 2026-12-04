import * as vscode from 'vscode'
import type { LanguageClient, WorkspaceEdit } from 'vscode-languageclient/node'

type Operation = 'postgreSql' | 'msSql' | 'fields'

export const transformSql = async (
   client: LanguageClient,
   operation: Operation,
   namespace = 'stack',
   dollar = false,
): Promise<void> => {
   const editor = vscode.window.activeTextEditor
   if (!editor) return

   const document = editor.document
   const version = document.version
   const edit = await client.sendRequest<WorkspaceEdit | null>('workspace/executeCommand', {
      command: 'stack.sqlTransform',
      arguments: [{
         uri: document.uri.toString(),
         version,
         ranges: editor.selections.map(selection => client.code2ProtocolConverter.asRange(selection)),
         operation,
         namespace,
         dollar,
      }],
   })
   if (edit) {
      const workspaceEdit = await client.protocol2CodeConverter.asWorkspaceEdit(edit)
      if (document.version === version) {
         await vscode.workspace.applyEdit(workspaceEdit)
      }
   }
}
