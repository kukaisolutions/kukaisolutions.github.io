---
title: "Status final, descontos e crédito do paciente"
key: status-final-desconto-e-credito
order: 11
group: setup
---

Como a Beiwe calcula quanto cada consulta deve, e o que fazer quando o valor combinado é outro: faltas e cancelamentos, acordos com desconto e pagamentos a mais.

## Quanto cada consulta deve

Quando uma consulta chega a um **status final** (veja [Como cadastrar um serviço e os seus status](/products/beiwe/pt/cadastrar-servico-e-status/)), ela entra no **Financeiro** com o valor devido:

**valor devido = preço do paciente para o serviço × % do preço do status**

Por exemplo, preço R$ 200 e status Falta a 50%: R$ 100. Os centavos são truncados, sem arredondar para cima.

A consulta guarda a % de quando chegou ao status: se a clínica mudar depois a % do status, o valor dessa consulta não muda. Se a consulta passar para outro status final, ela passa a usar a % do novo status.

## Consultas com R$ 0 a pagar

Uma consulta com status final a 0% (um cancelamento, por exemplo), ou com preço R$ 0, é quitada sozinha. Para não poluir as tabelas, ela fica oculta no Financeiro. Para vê-la, marque **Mostrar consultas com R$ 0 a pagar**, em **💳 Pagamentos**; ao lado aparece quantas estão ocultas.

## Quitar com desconto (acordos)

Só **administradores**. Use quando a clínica combina com a família um valor menor do que o devido, ou uma isenção:

1. Abra **Financeiro → 💳 Pagamentos → Registrar pagamento** e escolha o paciente.
2. Na linha da consulta, marque **Quitar com desconto**.
3. Em **Motivo**, escreva a razão do desconto (pelo menos 5 caracteres).
4. Em **Valor pago**, digite o valor combinado que está sendo pago agora (pode ser 0) e confira a **Data pagamento**.
5. Clique em **Registrar pagamentos**.

O valor pago entra como pagamento, e o que falta fica registrado como **desconto**, com o motivo, quem deu e quando. A consulta passa a aparecer como **Quitado com desconto**. Recibos e valores recebidos contam só os pagamentos, nunca o desconto. Se o valor digitado cobre todo o restante, não é desconto: registre como pagamento normal, sem marcar a opção.

**Para desfazer:** abaixo, na tabela **Quitadas com desconto**, clique em **↩️ Desfazer**. Sai só o desconto: os pagamentos continuam, e a cobrança volta a ficar em aberto.

Dica: se a clínica cobra sempre a mesma taxa de falta ou de cancelamento, prefira um status final com a % certa, em vez de dar desconto consulta por consulta.

## Crédito do paciente

Quando o paciente pagou **mais do que o devido**, a diferença vira **crédito**. Acontece, por exemplo, quando uma consulta paga como Realizado (R$ 200) depois passa para Cancelado a 0%, ou volta para um status não final.

O crédito aparece:

- no **Financeiro**, ao escolher o paciente em **Registrar pagamento** (💳 Crédito de …), e na linha da consulta ("Pago · crédito R$ …");
- em **Prontuários**, em **Consultas de …**.

Por enquanto, a Beiwe não usa o crédito sozinha: combine com o paciente se o valor será devolvido ou usado em outra consulta (nesse caso, registre-o como pagamento dela).

Voltar para [Primeiros passos](/products/beiwe/pt/primeiros-passos/)

Dúvidas? Fale com a gente em contato@kukaisolutions.com.
