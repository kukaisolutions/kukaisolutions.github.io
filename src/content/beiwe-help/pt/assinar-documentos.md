---
title: "Como assinar relatórios e diários com a sua própria assinatura (gov.br ou certificado digital)"
key: assinar-documentos
order: 10
group: setup
---

Os PDFs de relatórios e diários gerados na Beiwe já saem com uma assinatura eletrônica da plataforma e um carimbo de tempo. Eles servem para verificar se o arquivo foi alterado e quando foi assinado. Essa assinatura **não é a assinatura do profissional**.

Quando um documento precisar da assinatura do profissional, por exemplo um laudo, um atestado ou um relatório entregue à escola, ao convênio ou a outro profissional, você pode acrescentá-la ao PDF, fora da Beiwe. A assinatura da plataforma continua válida.

Cabe ao profissional verificar qual assinatura é exigida em cada caso, conforme as normas do seu conselho profissional.

## Antes de começar

- **Só os PDFs assinados na Beiwe a partir de 03/12/2026 aceitam outra assinatura.** Os anteriores são bloqueados para alterações. Alguns programas assinam mesmo assim, mas isso invalida a assinatura da plataforma. Para assinar um documento antigo, gere o PDF de novo (veja abaixo).
- Use a **sua** assinatura: a conta gov.br no seu nome, o seu certificado e-CPF ou, se for o caso, o certificado e-CNPJ da clínica. Não use o certificado de outra pessoa ou empresa.

## Qual assinatura usar

| Assinatura | Do que você precisa | Onde assinar |
|---|---|---|
| **gov.br** (assinatura eletrônica avançada) | conta gov.br nível **prata** ou **ouro** | gratuitamente, no [Assinador gov.br](https://assinador.iti.br) |
| **Certificado digital ICP-Brasil** (assinatura eletrônica qualificada) | um certificado e-CPF (ou o e-CNPJ da clínica), em arquivo, cartão ou token | no programa de assinatura do seu certificado. Escolha o formato **PAdES**, que assina dentro do PDF |

Se o programa oferecer só o formato **CAdES**, ele cria um arquivo separado `.p7s`. A assinatura é válida, mas quem recebe precisa desse arquivo e de um validador para conferi-la. Prefira o PAdES, que mantém tudo em um só PDF.

## Passo a passo

### 1. Baixe o PDF assinado pela Beiwe

**Relatório:**
1. Em **Prontuários**, escolha o paciente e gere o relatório com **📄 Gerar PDF**.
2. Clique em **☁️ Salvar na nuvem**. A Beiwe assina o PDF nesse momento.
3. Em **Documentos Salvos**, abra a data do relatório e clique em **⬇️ Baixar**.

O botão **⬇️ Baixar** que aparece logo depois de **Gerar PDF**, antes de salvar, baixa um rascunho sem a assinatura da plataforma. Para assinar, baixe sempre o relatório salvo.

**Diário:**
1. Adicione a entrada com **➕ Adicionar entrada e gerar PDF**, ou use **📄 Gerar PDF das entradas existentes**. O diário é assinado nesse momento.
2. Clique em **⬇️ Baixar** abaixo da prévia do PDF.

### 2. Assine o PDF

**Com o gov.br:**
1. Acesse o [Assinador gov.br](https://assinador.iti.br) e entre com a sua conta gov.br.
2. Envie o PDF baixado da Beiwe.
3. Escolha onde a assinatura vai aparecer na página e peça para assinar. O gov.br envia um código ao seu celular: digite-o na página para confirmar.
4. Baixe o PDF assinado.

**Com o certificado digital:** abra o PDF no programa de assinatura do seu certificado, escolha o formato **PAdES** e assine.

### 3. Confira as assinaturas

Envie o PDF assinado ao [Validador do ITI](https://validar.iti.gov.br). O resultado esperado é:

- **Status de assinatura: Aprovado** para a sua assinatura;
- **Quantidade de assinaturas: 2**: a sua e a da Beiwe.

O validador conta a assinatura da Beiwe, mas mostra os detalhes apenas da sua. Isso é normal: a assinatura da plataforma usa um certificado próprio da Kukai Solutions, que não faz parte da cadeia do governo (ICP-Brasil ou gov.br).

### 4. Guarde o documento assinado

O PDF assinado fica no seu computador. Se a clínica quiser guardá-lo no prontuário, envie-o em **Prontuários → Upload de Novas Informações**, em uma pasta que aceite PDF.

## Documento gerado antes de 03/12/2026

Esses PDFs estão bloqueados para novas assinaturas. Para assinar:

- **Relatório:** gere e salve o relatório de novo, com o mesmo conteúdo. O novo PDF terá a data de assinatura de hoje.
- **Diário:** clique em **📄 Gerar PDF das entradas existentes**. O novo PDF reúne todas as entradas.

Depois, siga o passo a passo acima.

## Diários: cada entrada mostra quem a escreveu

No PDF do diário, cada entrada traz o nome do terapeuta que a escreveu. O cabeçalho mostra quem gerou o documento. Em entradas antigas, sem esse registro, aparece "Terapeuta: não registrado".

Para preencher o terapeuta dessas entradas, abra o diário em **Prontuários → Documentos Salvos** e edite cada entrada. O administrador pode também preencher todas as entradas sem registro de uma vez, em **Terapeuta das entradas sem registro**. Depois, gere o PDF do diário de novo.

Voltar para [Primeiros passos](/products/beiwe/pt/primeiros-passos/)

Dúvidas? Fale com a gente em contato@kukaisolutions.com.
