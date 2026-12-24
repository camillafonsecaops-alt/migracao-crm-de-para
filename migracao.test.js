'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { migrar, conciliar } = require('./migracao');

const origem = [
  { Nome: ' Pessoa   Um ', 'E-mail': 'UM@exemplo.com', Telefone: '(00) 0000-0001', Fase: 'Em contato' },
  { Nome: 'Pessoa Um', 'E-mail': 'um@exemplo.com', Fase: 'Ganho' },
  { Nome: 'Pessoa Dois', 'E-mail': 'sem-arroba', Fase: 'Fase antiga' },
];

test('limpa e converte o registro válido', () => {
  assert.deepStrictEqual(migrar(origem).aceitos, [{ nome: 'Pessoa Um', email: 'um@exemplo.com', telefone: '0000000001', etapa: 'contato' }]);
});

test('rejeita com motivo, sem descartar em silêncio', () => {
  const { rejeitados } = migrar(origem);
  assert.strictEqual(rejeitados.length, 2);
  assert.deepStrictEqual(rejeitados[1].erros, ['E-mail: formato inválido', 'Fase: ausente ou sem correspondência']);
});

test('conciliação acusa o que não chegou ao destino', () => {
  const { aceitos, rejeitados } = migrar(origem);
  assert.strictEqual(conciliar(origem, aceitos, rejeitados, aceitos).fecha, true);
  assert.deepStrictEqual(conciliar(origem, aceitos, rejeitados, []).faltando, ['um@exemplo.com']);
});
