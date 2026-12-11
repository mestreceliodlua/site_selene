'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Contador de acessos anônimo.
 *
 * - Grava 1 acesso por sessão do navegador (sessionStorage), evitando inflar
 *   os números a cada recarregamento ou navegação interna.
 * - "Acessos no site" conta uma única vez por sessão.
 * - "Nesta página" conta uma única vez por sessão, para cada rota.
 * - Nenhum cookie, nenhum dado pessoal, nenhuma informação enviada além do
 *   nome da página.
 */

const BASE = 'https://abacus.jasoncameron.dev';
const ESPACO_SITE = 'clinica-selene';
const ESPACO_PAGINAS = 'clinica-selene-paginas';
const CHAVE_SITE = 'selene-contador-site';
const TEMPO_LIMITE = 7000;
const VALIDADE_CACHE = 5 * 60 * 1000;

interface ContadorAcessosProps {
  className?: string;
}

interface Numeros {
  site: number;
  pagina: number;
}

interface CacheNumeros extends Numeros {
  salvoEm: number;
}

const formatador = new Intl.NumberFormat('pt-BR');

function slugDaPagina(pathname: string): string {
  const limpo = pathname.replace(/^\/+|\/+$/g, '');
  return limpo === '' ? 'inicio' : limpo.replace(/\//g, '-');
}

function lerSessao(chave: string): boolean {
  try {
    return sessionStorage.getItem(chave) === '1';
  } catch {
    return false;
  }
}

function marcarSessao(chave: string): void {
  try {
    sessionStorage.setItem(chave, '1');
  } catch {
    /* modo privado ou armazenamento bloqueado: segue contando normalmente */
  }
}

function limparSessao(chave: string): void {
  try {
    sessionStorage.removeItem(chave);
  } catch {
    /* ignora */
  }
}

function lerCache(slug: string): Numeros | null {
  try {
    const bruto = sessionStorage.getItem(`selene-contador-cache-${slug}`);
    if (!bruto) return null;
    const dados = JSON.parse(bruto) as CacheNumeros;
    if (typeof dados?.site !== 'number' || typeof dados?.pagina !== 'number') return null;
    if (Date.now() - dados.salvoEm > VALIDADE_CACHE) return null;
    return { site: dados.site, pagina: dados.pagina };
  } catch {
    return null;
  }
}

function salvarCache(slug: string, numeros: Numeros): void {
  try {
    const dados: CacheNumeros = { ...numeros, salvoEm: Date.now() };
    sessionStorage.setItem(`selene-contador-cache-${slug}`, JSON.stringify(dados));
  } catch {
    /* ignora */
  }
}

async function consultar(caminho: string, incrementar: boolean, signal: AbortSignal): Promise<number | null> {
  const acao = incrementar ? 'hit' : 'get';
  try {
    const resposta = await fetch(`${BASE}/${acao}/${caminho}`, {
      method: 'GET',
      cache: 'no-store',
      signal,
      headers: { Accept: 'application/json' },
    });
    if (!resposta.ok) return null;
    const dados = (await resposta.json()) as { value?: unknown };
    return typeof dados?.value === 'number' ? dados.value : null;
  } catch {
    return null;
  }
}

export default function ContadorAcessos({ className = '' }: ContadorAcessosProps) {
  const pathname = usePathname() || '/';
  const [numeros, setNumeros] = useState<Numeros | null>(null);
  const montado = useRef(true);

  useEffect(() => {
    montado.current = true;
    const controle = new AbortController();
    const limite = setTimeout(() => controle.abort(), TEMPO_LIMITE);

    const slug = slugDaPagina(pathname);
    const chavePagina = `selene-contador-pagina-${slug}`;

    // Resultado recente já disponível: evita nova requisição ao serviço externo.
    const emCache = lerCache(slug);
    if (emCache) {
      setNumeros(emCache);
      clearTimeout(limite);
      return () => {
        montado.current = false;
        controle.abort();
      };
    }

    const jaContouSite = lerSessao(CHAVE_SITE);
    const jaContouPagina = lerSessao(chavePagina);

    // Marca antes da requisição: evita contagem dupla em navegações rápidas
    // ou em execuções repetidas do efeito. É desfeito caso a requisição falhe.
    if (!jaContouSite) marcarSessao(CHAVE_SITE);
    if (!jaContouPagina) marcarSessao(chavePagina);

    (async () => {
      const [resultadoSite, resultadoPagina] = await Promise.all([
        consultar(`${ESPACO_SITE}/site`, !jaContouSite, controle.signal),
        consultar(`${ESPACO_PAGINAS}/${slug}`, !jaContouPagina, controle.signal),
      ]);

      clearTimeout(limite);
      if (!montado.current) return;

      if (resultadoSite === null && !jaContouSite) limparSessao(CHAVE_SITE);
      if (resultadoPagina === null && !jaContouPagina) limparSessao(chavePagina);

      if (resultadoSite === null && resultadoPagina === null) return;

      const valores: Numeros = {
        site: resultadoSite ?? 0,
        pagina: resultadoPagina ?? 0,
      };
      setNumeros(valores);
      salvarCache(slug, valores);
    })();

    return () => {
      montado.current = false;
      clearTimeout(limite);
      controle.abort();
    };
  }, [pathname]);

  if (!numeros) return null;

  return (
    <p
      className={`text-[11px] leading-relaxed ${className}`.trim()}
      title="Contagem anônima e agregada de acessos: sem cookies e sem dados pessoais."
    >
      <span aria-hidden="true">👁️</span>{' '}
      <span className="tabular-nums font-semibold">{formatador.format(numeros.site)}</span> acessos no site
      <span className="mx-1.5 opacity-60" aria-hidden="true">·</span>
      <span className="tabular-nums font-semibold">{formatador.format(numeros.pagina)}</span> nesta página
    </p>
  );
}
