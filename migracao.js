'use strict';

// De-para declarativo: a regra fica em uma tabela que o negócio consegue ler e aprovar.
const DE_PARA = [
  { de: 'Nome', para: 'nome', tratar: (v) => v.replace(/\s+/g, ' ') },
  { de: 'E-mail', para: 'email', tratar: (v) => v.toLowerCase(), obrigatorio: true, valido: (v) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) },
  { de: 'Telefone', para: 'telefone', tratar: (v) => v.replace(/\D/g, '') },
  { de: 'Fase', para: 'etapa', obrigatorio: true, tratar: (v) => ({ 'em contato': 'contato', 'proposta enviada': 'proposta', ganho: 'ganho', perdido: 'perdido' })[v.toLowerCase()] || '' },
];

function converter(linha, dePara = DE_PARA) {
  const registro = {};
  const erros = [];
  for (const campo of dePara) {
    const bruto = String(linha[campo.de] ?? '').trim();
    const valor = bruto && campo.tratar ? campo.tratar(bruto) : bruto;
    if (campo.obrigatorio && !valor) erros.push(`${campo.de}: ausente ou sem correspondência`);
    else if (valor && campo.valido && !campo.valido(valor)) erros.push(`${campo.de}: formato inválido`);
    registro[campo.para] = valor;
  }
  return { registro, erros };
}

function migrar(linhas) {
  const aceitos = [];
  const rejeitados = [];
  const vistos = new Set();
  linhas.forEach((linha, i) => {
    const { registro, erros } = converter(linha);
    if (!erros.length && vistos.has(registro.email)) erros.push('E-mail: duplicado na origem');
    if (erros.length) rejeitados.push({ linha: i + 1, erros });
    else {
      vistos.add(registro.email);
      aceitos.push(registro);
    }
  });
  return { aceitos, rejeitados };
}

// A conta precisa fechar: nada some entre a origem e o destino.
function conciliar(origem, aceitos, rejeitados, destino) {
  const noDestino = new Set(destino.map((r) => r.email));
  const faltando = aceitos.filter((r) => !noDestino.has(r.email)).map((r) => r.email);
  return { fecha: origem.length === aceitos.length + rejeitados.length && faltando.length === 0, faltando };
}

module.exports = { converter, migrar, conciliar };
