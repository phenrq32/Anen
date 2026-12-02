import "server-only";
import type { ServerClient } from "@/lib/supabase/server";

export const ATTACHMENTS_BUCKET = "attachments";

/**
 * Apaga ficheiros do Storage com a sessão da própria pessoa (as políticas do bucket decidem), em lotes.
 * Uma falha não impede o resto: o pior caso é um ficheiro órfão, nunca um registo sem o seu ficheiro.
 */
export async function removeStoredFiles(supabase: ServerClient, paths: readonly string[]): Promise<void> {
  for (let i = 0; i < paths.length; i += 100) {
    await supabase.storage
      .from(ATTACHMENTS_BUCKET)
      .remove(paths.slice(i, i + 100))
      .catch(() => undefined);
  }
}
