import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Sem cache incremental em R2: o R2 não está habilitado na conta e todas as
// páginas do app são dinâmicas (sessão do Supabase por cookie).
export default defineCloudflareConfig({});
