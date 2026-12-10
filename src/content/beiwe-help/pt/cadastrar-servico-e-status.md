---
title: "Como cadastrar um serviço e os seus status"
key: cadastrar-servico-e-status
order: 4
group: setup
---

Os **serviços** são o que a clínica oferece: Terapia Ocupacional, Fonoaudiologia, Psicoterapia, Avaliação. Cada serviço tem **status**, que dizem em que situação está cada consulta: agendada, realizada, cancelada, falta. A agenda e o financeiro dependem dos serviços.

🎬 Vídeo: [Como parametrizar serviços](https://www.youtube.com/watch?v=xIgpcRgh0qw)

## Passo a passo

1. Entre na Beiwe como **administrador** e abra **Parametrização**.
2. Vá até **🛠️ Serviços prestados**.
3. Preencha:
   - **Nome do serviço** (por exemplo, "Terapia Ocupacional").
   - **Intervalo ideal de ajuste de preço (em meses)**: depois desse tempo, a Beiwe lembra de reavaliar o preço do serviço (por inflação, custos, salários). O padrão é 12 meses.
   - **Alerta de periodicidade de atendimento (meses)**: se o último atendimento de um paciente nesse serviço foi há mais tempo que isso, aparece um aviso no prontuário dele. Útil para reavaliações periódicas. Deixe em 0 para desativar.
4. Clique em **Próximo: registrar status**.
5. **Passo 2 de 2:** a Beiwe já sugere dois status, **Agendado** (não final) e **Realizado** (final, 100% do preço). Ajuste a lista. Para cada status novo:
   - escreva o nome do status;
   - marque **Status final?** se a consulta termina nesse status;
   - em **% do preço cobrado**, informe quanto do preço ela cobra (100 = preço cheio, 0 = nada);
   - clique em **Adicionar status**.

   Remova com 🗑️ os que não quiser.
6. Clique em **Salvar serviço**.

## Status final e % do preço

Cada status é **final** ou **não final**:

- **Status final**: a consulta terminou e vai para o **Financeiro**, onde é cobrada pela **% do preço** daquele status. O preço cheio é o do paciente para o serviço, definido em **Financeiro → Valores praticados → Cadastro e ajuste de valores cobrados**.
- **Não final**: a consulta ainda não terminou (por exemplo, Agendado). Ainda não há o que cobrar.

Um exemplo, para um paciente cujo preço é R$ 200:

| Status | Status final? | % do preço | No Financeiro |
|---|---|---|---|
| Agendado | não | — | nada ainda |
| Realizado | sim | 100 | R$ 200 |
| Falta | sim | 50 | R$ 100 |
| Cancelado | sim | 0 | R$ 0, quitado sozinho |

Na prática, uma consulta nasce **Agendado** e, depois do atendimento, passa para **Realizado**: nesse momento ela passa a contar como valor a receber. O vídeo [Fluxo de caixa visto a partir da plataforma](https://www.youtube.com/watch?v=R_wjvddsbJM) mostra o que acontece no Financeiro. Acordos, descontos e pagamentos a mais estão em [Status final, descontos e crédito do paciente](/products/beiwe/pt/status-final-desconto-e-credito/).

## Depois de criado

Abra o serviço em **Serviços e status cadastrados** para mudar o nome e os intervalos (depois, **Salvar serviço**). Ali também ficam os status, um por linha: mude **Status final** e **% do preço** e clique em **💾 Salvar** na mesma linha. Para incluir um status, use **Novo status**, abaixo da lista; para remover, 🗑️. A pasta do serviço no armazenamento é fixa.

Mudar a % de um status **não altera as consultas já cobradas**: cada consulta guarda a % de quando chegou ao status. A nova % vale para as consultas que chegarem a esse status depois da mudança.

Próximo passo: [Como cadastrar um colaborador](/products/beiwe/pt/cadastrar-colaborador/) · Voltar para [Primeiros passos](/products/beiwe/pt/primeiros-passos/)

Dúvidas? Fale com a gente em contato@kukaisolutions.com.
