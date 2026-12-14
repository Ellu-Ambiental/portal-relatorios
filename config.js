// Configuração do Portal de Relatórios
// Preencha com os dados do seu projeto Supabase (Project Settings > API).
// Deixe SUPABASE_URL vazio para abrir em MODO DEMONSTRAÇÃO (dados fictícios, sem backend).
window.PORTAL_CONFIG = {
  SUPABASE_URL: "https://mrdpttqhpjuzuafcmoha.supabase.co",
  SUPABASE_ANON_KEY: "sb_publishable_y_2BPKR7YBaytH7ZGcIMQg_YlVb8Dxg",
  EMPRESA: "Éllu Ambiental",
  CONTATO_EMAIL: "relatorios@elluambiental.com.br",
  // URL pública do portal (usada no link/QR de validação). Vazio = usa a URL atual.
  URL_PUBLICA: "https://ellu-ambiental.github.io/portal-relatorios/",
  ITENS_POR_PAGINA: 25,
  // Limites do plano Supabase (para o indicador de espaço no admin).
  // Gratuito: 1024 MB de arquivos / 500 MB de banco. Pro: 102400 / 8192.
  // Plano atual: Pro (100 GB de arquivos / 8 GB de banco). Se voltar ao gratuito, use 1024 / 500.
  LIMITE_ARQUIVOS_MB: 102400,
  LIMITE_BANCO_MB: 8192,
};
