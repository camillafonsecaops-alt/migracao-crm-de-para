# Migração de CRM: de-para, limpeza e conciliação

> Método demonstrado com dados fictícios. Não contém base, campos ou regras de nenhuma empresa. Código de demonstração escrito com apoio de IA.

## Método

```mermaid
flowchart LR
  A[Inventário da origem] --> B[De-para aprovado]
  B --> C[Limpeza e validação]
  C --> D[Carga de teste]
  D --> E[Conciliação]
  E -- divergência --> B
  E -- fechou --> F[Carga final]
  F --> G[Treinamento e acompanhamento]
```

## Princípios

- **Migrar não é copiar.** É a hora de decidir o que não vai.
- **De-para legível.** A área dona do dado aprova antes da carga.
- **Rejeição com motivo.** Toda linha que fica para trás aparece em uma lista.
- **A conta fecha.** Origem = aceitos + rejeitados, e todo aceito existe no destino.

## Ordem de carga

Empresas, contatos, negócios e, por último, o histórico de atividades, para que as associações encontrem o registro pai.

## Executar

```bash
node --test migracao.test.js
```
