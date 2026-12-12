-- Silk.web no sistema de certificados da Code Fauna (tabelas e funções em supabase/certificados.sql do hub).
-- Regra: o certificado completo sai quando a conta tem as 76 lições em progresso_web.dados.done.
-- Quando o número de lições mudar, atualize o mínimo aqui e no hub, na mesma entrega.
insert into public.certificado_cursos (jogo, sigla, curso_pt, curso_en, tabela, chave, campo_ok, minimo)
values ('web', 'SWB', 'Silk.web · HTML, CSS e JavaScript', 'Silk.web · HTML, CSS and JavaScript', 'progresso_web', 'done', null, 76)
on conflict (jogo) do update set sigla = excluded.sigla, curso_pt = excluded.curso_pt, curso_en = excluded.curso_en,
  tabela = excluded.tabela, chave = excluded.chave, campo_ok = excluded.campo_ok, minimo = excluded.minimo;
