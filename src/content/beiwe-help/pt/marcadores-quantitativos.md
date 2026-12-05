---
title: "Como acompanhar a evolução do paciente com marcadores quantitativos"
key: marcadores-quantitativos
order: 9
group: setup
---

Um **marcador quantitativo** é uma escala numérica que a clínica define, por exemplo "Ansiedade, de 0 a 21" ou "Humor, de 0 a 100". Ao escrever um relatório ou uma entrada de diário, o colaborador dá uma nota para cada marcador. A Beiwe guarda essas notas e mostra, no prontuário de cada paciente, uma tabela e um gráfico da evolução ao longo do tempo.

Os marcadores são vistos apenas por **administradores e colaboradores**. Pacientes e responsáveis não têm acesso a eles.

## 1. Criar um marcador

1. Entre na Beiwe como **administrador** e abra **Parametrização**.
2. Vá até **📈 Marcadores Quantitativos** e abra **➕ Novo marcador**.
3. Preencha:
   - **Nome**, por exemplo "Ansiedade (GAD-7)";
   - **Descrição** (opcional): aparece como dica no formulário;
   - **Escala**:
     - **Discreta**: só valores de passo em passo, por exemplo 0, 1, 2… 21;
     - **Contínua**: qualquer número do intervalo, com até 2 casas decimais, por exemplo 37,5;
   - **De** e **Até**: o intervalo da escala;
   - **Passo** (só na escala discreta): de quanto em quanto a nota anda; o padrão é 1;
   - **Rótulos** (opcional): nomes para alguns valores, por exemplo 0 = "mínima" e 21 = "grave".
4. Clique em **Adicionar Marcador**.

> ⚠️ **Depois que um marcador recebe notas, a escala, o intervalo e o passo não podem mais ser alterados.** Isso evita que o histórico mude de sentido: uma nota 8 de 0 a 10 não é a mesma coisa que um 8 de 0 a 100. O nome, a descrição e os rótulos continuam editáveis. Para usar outra escala, **arquive** o marcador e crie um novo.

Marcadores **não são excluídos**, apenas arquivados. Um marcador arquivado deixa de aparecer nos formulários, mas as notas já dadas continuam no prontuário, e ele pode ser reativado.

## 2. Escolher em quais documentos o marcador aparece

1. Ainda em **Parametrização**, vá até **📋 Estruturas de Documentos**.
2. Abra o relatório ou diário desejado e, em **Usar marcador quantitativo**, marque os marcadores.
3. Clique em **Salvar Marcadores**.

Ao criar um documento novo, a escolha também aparece no passo 2 de 2. Tirar um marcador de um documento não apaga as notas já dadas.

## 3. Dar as notas

Em **Prontuários → Criação de Documentos**, ao escrever um relatório ou uma entrada de diário que usa marcadores, aparece o expansor **📈 Marcadores Quantitativos** (com o número de marcadores ao lado). Abra-o para ver um controle deslizante para cada marcador:

- arraste o controle para dar a nota; o valor e o rótulo aparecem à direita do nome;
- nas escalas contínuas, também dá para digitar o valor exato no campo **Valor**;
- deixe **Não avaliado** marcado para os marcadores que você não avaliou: eles ficam fora do histórico.

As notas vão para o PDF, em um bloco **Marcadores Quantitativos**: no relatório, depois das seções; no diário, abaixo de cada entrada.

- **Relatório:** as notas são guardadas quando você clica em **Salvar** o PDF.
- **Diário:** as notas são guardadas junto com a entrada. Ao editar a entrada, você também pode mudar as notas.

A data de cada nota é a da **consulta** escolhida no formulário. Sem consulta, é a data do documento.

## 4. Ver a evolução

Em **Prontuários → 📁 Documentos Salvos**, a primeira parte é **📈 Marcadores Quantitativos**.

**Gráfico:**

- escolha quais marcadores mostrar (até 8 de cada vez) e, se quiser, o período;
- quando os marcadores escolhidos têm escalas diferentes, o gráfico mostra cada um em **% da sua escala**, para que possam ser comparados;
- **⬇️ Baixar PNG** baixa a imagem do gráfico, como ele está na tela;
- **☁️ Salvar no prontuário** guarda a imagem em uma pasta do prontuário do paciente. Só aparecem pastas que aceitam PNG. Para mostrar o gráfico ao paciente, salve em uma pasta compartilhada com pacientes.

**Tabela de notas:** data, marcador, escala, valor, terapeuta e origem (o relatório ou o diário em que a nota foi dada), com filtros por marcador e por data.

## 5. Excluir e exportar

- Excluir um relatório ou uma entrada de diário também exclui as notas dadas nele.
- Excluir a pasta do prontuário do paciente, ou o cadastro do paciente, exclui todas as notas dele. Os PDFs que você decidir manter continuam com as notas impressas.
- As notas vão no **download do prontuário** (para administradores e colaboradores) e na exportação de **Minha Conta**, em um arquivo `marcadores_quantitativos.csv` na pasta de cada paciente. Veja [Como exportar os dados da sua clínica](/products/beiwe/pt/exportar-dados/).

Voltar para [Como criar a estrutura de um relatório](/products/beiwe/pt/criar-estrutura-de-documento/) · [Primeiros passos](/products/beiwe/pt/primeiros-passos/)

Dúvidas? Fale com a gente em contato@kukaisolutions.com.
