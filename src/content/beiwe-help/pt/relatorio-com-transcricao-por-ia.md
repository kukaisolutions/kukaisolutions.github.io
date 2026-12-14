---
title: "Como fazer relatórios usando transcrição de voz por IA"
key: relatorio-com-transcricao-por-ia
order: 8
group: setup
---

Com a transcrição por IA, o profissional **dita** o relatório em vez de digitá-lo. A Beiwe transcreve o áudio e distribui o texto nas seções do documento. O profissional revisa e gera o PDF.

🎬 Vídeo: [Como fazer relatórios usando transcrição de voz por IA](https://www.youtube.com/watch?v=fFzwQqI4u0U)

## Antes de começar

- O administrador libera a IA para cada pessoa, marcando **Acesso a ferramentas de IA** em **Cadastro → Colaboradores** (veja [Como cadastrar um colaborador](/products/beiwe/pt/cadastrar-colaborador/)). Sem essa marcação, a área de IA aparece bloqueada 🔒.
- O documento precisa ter uma estrutura com seções (veja [Como criar a estrutura de um relatório](/products/beiwe/pt/criar-estrutura-de-documento/)).
- **É proibido usar a transcrição por IA para gravar ou transcrever atendimentos**, mesmo com autorização do paciente. Ela serve para o profissional ditar o relatório.

## Passo a passo

1. Abra **Prontuários**, escolha o paciente e vá até **✍️ Criar documentos → Relatórios de evolução**.
2. Preencha as informações básicas do documento: serviço, estrutura do documento, colaborador e data. O vídeo [Como finalizar uma consulta e escrever um relatório](https://www.youtube.com/watch?v=Vo3AN5XL-dg) mostra essa parte.
3. Abra **🤖🎙️ Preenchimento de novo registro por voz (IA)** e marque, em **Usar transcrição de voz para preencher os seguintes campos**, as seções que a IA deve preencher.
4. Grave o ditado com **🎙️ Gravar áudio** e pare com **⏹️ Parar**, ou envie um arquivo de áudio.
5. Marque a confirmação de que o áudio é um ditado seu, e não a gravação de um atendimento.
6. Clique em **🧠 Transcrever e preencher** e aguarde alguns segundos.
7. O texto bruto aparece na caixa **📝 Transcrição bruta do áudio**, e as seções marcadas são preenchidas.
8. **Revise sempre** o texto de cada seção e corrija o que for preciso.
9. Clique em **📄 Gerar PDF**.

A mesma área de IA aparece também nos **diários**.

## Ditar em partes

Você pode gravar ou enviar vários áudios, um de cada vez. Se uma seção já tiver texto, a Beiwe pergunta o que fazer:

- **➕ Acrescentar ao texto atual**: o texto novo entra depois do que já está escrito, e nada é apagado;
- **🔄 Substituir pela nova transcrição**: o texto novo toma o lugar do que estava escrito nessas seções.

Assim, você monta o relatório aos poucos.

## Corrigir enquanto dita

Se errar no meio do ditado, não precisa gravar de novo: corrija em voz alta e continue. Por exemplo: "foram três sessões, **corrigindo**, quatro sessões" ou "na terça, **quer dizer**, na quarta". Também funcionam "aliás" e "não, na verdade". A IA usa só a versão corrigida nas seções e não menciona a correção. A caixa **📝 Transcrição bruta do áudio** continua mostrando tudo o que foi dito, com a correção. Confira sempre o resultado.

## Privacidade: o que é enviado à IA

A transcrição usa os serviços da OpenAI em duas etapas: primeiro o **áudio** vira texto; depois esse **texto** é organizado nas seções do documento.

- **Os ditados não são usados para treinar modelos de IA.** A OpenAI não guarda o áudio; o texto pode ser guardado por ela por até 30 dias, só para monitoramento de abuso.
- Antes da segunda etapa, a Beiwe **troca o nome do paciente e dos responsáveis** por marcadores (como `[PACIENTE]`) e devolve os nomes quando o texto volta. Assim, essa etapa recebe menos dados pessoais.
- Isso é uma **minimização, não uma anonimização**: o áudio da primeira etapa contém tudo o que foi dito, inclusive os nomes; um nome transcrito com outra grafia pode não ser trocado; e outros dados ditos em voz alta (CPF, endereço, escola) não são trocados.
- Por isso, **evite ditar o nome completo, o CPF, o endereço e outros dados que identifiquem o paciente**. Prefira "o paciente" ou "a criança".

## Transcrição ou texto das seções?

A IA ajusta o texto para encaixá-lo nas seções, por isso o texto das seções pode ser diferente da transcrição bruta. Se a clínica preferir manter as palavras do profissional, copie o trecho da caixa **📝 Transcrição bruta do áudio** e cole-o na seção, editando o que precisar. A transcrição bruta também pode ter erros: confira nomes, datas e termos técnicos.

## Áudios aceitos

- Formatos: MP3, M4A, WAV, OGG, FLAC, MP4 e MPGA, até 25 MB. O áudio gravado na própria página já sai em um formato aceito.
- Duração: até 10 minutos por áudio. A gravação feita na página para sozinha ao chegar a esse tempo, sem perder o áudio. Arquivos WAV ocupam mais espaço e cabem só alguns minutos. Para ditados mais longos, divida o áudio em partes e use **➕ Acrescentar ao texto atual**.

## Minutos de transcrição

A clínica tem **120 minutos por mês incluídos**. O administrador pode aumentar o limite até 240 minutos em **Parametrização → Limites de transcrição por IA**, e escolher se a transcrição é bloqueada ao atingir o limite. Os minutos acima dos incluídos são cobrados (veja [Preços](/products/beiwe/pt/precos/)). A área de IA mostra quanto já foi usado no período.

Voltar para [Primeiros passos](/products/beiwe/pt/primeiros-passos/)

Dúvidas? Fale com a gente em contato@kukaisolutions.com.
