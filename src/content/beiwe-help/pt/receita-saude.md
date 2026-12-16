---
title: "Como preparar o arquivo do Receita Saúde"
key: receita-saude
order: 12
group: setup
---

Psicólogos, terapeutas ocupacionais, fonoaudiólogos, fisioterapeutas, médicos e dentistas que recebem como **pessoa física** (no próprio CPF) precisam emitir um recibo no **Receita Saúde** para cada pagamento recebido. Em vez de digitar um por um, você pode gerar na Beiwe um arquivo com todos os pagamentos do período e importá-lo no Carnê-Leão Web.

**A Beiwe prepara o arquivo, mas não envia nada à Receita Federal.** Quem confere, envia e emite os recibos é o profissional, ou alguém com procuração dele.

Somente os **administradores** da clínica podem gerar o arquivo.

## Para quem serve

| Quem recebe o pagamento dos pacientes | Usa o Receita Saúde? |
|---|---|
| O profissional, no próprio CPF | Sim |
| O profissional, pela própria empresa (CNPJ) | Não: a empresa dele emite a nota fiscal |
| A clínica, pelo CNPJ dela | Não: a clínica emite a nota fiscal |

Em dúvida sobre o seu caso, fale com o seu contador.

## Antes do primeiro arquivo

### 1. O profissional

1. Abra **Cadastro → Colaboradores** e escolha a pessoa em **Editar colaborador**.
2. Abra **🧾 Dados fiscais**.
3. Em **Quem recebe o pagamento dos pacientes**, escolha **O profissional, no próprio CPF (Receita Saúde)**.
4. Preencha o CPF e a ocupação e salve.

Se depois você trocar essa opção, os dados da opção anterior são apagados. Se o profissional vai passar a receber pela própria empresa, gere antes os arquivos dos pagamentos feitos no CPF.

### 2. Os pacientes

Para cada paciente, a Receita pede o CPF de quem foi atendido e o CPF de quem pagou.

1. Abra **Cadastro → Pacientes** e escolha o paciente.
2. Abra **🧾 Dados fiscais**.
3. Adicione o CPF do paciente. Se quem paga é um responsável, adicione também o CPF dele.
4. Em **Quem paga as consultas**, escolha a pessoa e salve.

A Receita exige o CPF de quem foi atendido, mesmo que seja criança e outra pessoa pague. Peça o CPF ao responsável e não use o CPF dele no lugar do CPF da criança. Se o paciente não tem CPF, o recibo não pode ser emitido pelo Receita Saúde: o profissional deve lançar o valor no Carnê-Leão Web.

Se quem paga é uma **empresa**, o pagamento não entra no arquivo: o Receita Saúde só aceita pagamentos de pessoas físicas.

Os CPFs ficam guardados com criptografia, e a Beiwe mostra só uma parte dos números.

## Gerar o arquivo

1. Abra **Financeiro → 🏥 Receita Saúde** e clique em **Exportar para o Receita Saúde**.
2. Escolha o profissional e o período. O que conta é a **data do pagamento**, não a da consulta. Cada arquivo aceita até 1.000 pagamentos, todos do mesmo ano.
3. Se aparecer **Falta completar**, clique em **Completar** para preencher o que falta no cadastro do paciente. Sem isso, o pagamento fica fora do arquivo.
4. Confira a lista e desmarque os pagamentos que a clínica recebeu pelo CNPJ dela.
5. Leia o aviso, marque a caixa e clique em **Baixar o arquivo**.

O arquivo contém CPFs: guarde-o em um lugar seguro e apague-o depois do envio. A Beiwe não guarda uma cópia.

## Enviar à Receita

Antes do primeiro envio do ano, o profissional precisa estar cadastrado no Carnê-Leão Web **para aquele ano**.

1. O profissional entra no **e-CAC** com a conta gov.br (nível prata ou ouro) e abre o **Carnê-Leão**.
2. Em **Escrituração**, clica em **Importar Escrituração** e escolhe o arquivo.
3. Clica em **Analisar Arquivo**. Se houver erros, eles aparecem por linha, e nenhum recibo é emitido ainda.
4. Se estiver tudo certo, clica em **Importar**. É nesse momento que os recibos são emitidos.

## Se algo mudar depois

O recibo emitido não acompanha as mudanças feitas na Beiwe. Se um pagamento que já foi para um arquivo mudar (por exemplo, a consulta foi cancelada e o valor virou crédito do paciente), a Beiwe avisa no **Início** e no **Financeiro**. Na página do Receita Saúde, escolha:

- **O recibo foi cancelado**, depois de cancelá-lo na Receita. O pagamento, se ainda existir, pode entrar em outro arquivo.
- **O recibo está certo**, se nada precisa ser corrigido.

A Receita só permite cancelar um recibo até **10 dias** depois da emissão. Passado esse prazo, fale com o seu contador.

**A Beiwe não avisa se você corrigir um CPF ou trocar quem paga** depois de gerar o arquivo. Nesse caso, cancele o recibo na Receita. Depois, em **Arquivos gerados**, clique no número de pagamentos do arquivo e marque **O recibo foi cancelado** na linha certa.

Se você gerou um arquivo e não o enviou, clique em **Não usei este arquivo**: os pagamentos dele voltam para a lista.

## Prazos

- **Regra geral:** o recibo deve ser emitido na data do pagamento.
- **Em atraso:** a Receita aceita a emissão até o último dia de fevereiro do ano seguinte. Para pagamentos de 2026, até 28/02/2027. Se o recibo for de um mês anterior, pode ser preciso ajustar o imposto daquele mês no Carnê-Leão.
- **Multa:** deixar de emitir, ou emitir com erros, pode gerar multa de R$ 100 por mês.

Por isso, sugerimos gerar o arquivo com frequência, e não só no fim do ano. Em caso de dúvida, fale com o seu contador ou consulte o [manual do Receita Saúde](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/orientacao-tributaria/receita-saude-2.1.pdf) (versão 2.1, de outubro de 2025).

Voltar para [Primeiros passos](/products/beiwe/pt/primeiros-passos/)

Dúvidas? Fale com a gente em contato@kukaisolutions.com.
