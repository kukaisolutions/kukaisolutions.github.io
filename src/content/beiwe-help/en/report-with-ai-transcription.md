---
title: "How to write reports with AI voice transcription"
key: relatorio-com-transcricao-por-ia
order: 8
group: setup
---

With AI transcription, the professional **dictates** the report instead of typing it. Beiwe transcribes the audio and splits the text into the document's sections. The professional reviews it and generates the PDF.

🎬 Video: [How to write reports with AI voice transcription](https://www.youtube.com/watch?v=fFzwQqI4u0U) (in Portuguese)

## Before you start

- The administrator turns AI on for each person by ticking **Access to AI tools** (*Acesso a ferramentas de IA*) in **Registration → Collaborators** (see [How to register a collaborator](/products/beiwe/en/add-collaborator/)). Without it, the AI area shows as locked 🔒.
- The document needs a structure with sections (see [How to create a report structure](/products/beiwe/en/create-document-structure/)).
- **AI transcription must not be used to record or transcribe appointments**, even with the patient's authorization. It is meant for the professional to dictate the report.

## Step by step

1. Open **Patient Records** (*Prontuários*), choose the patient and go to **✍️ Create documents → Evolution reports** (*Criar documentos → Relatórios de evolução*).
2. Fill in the document's basic details: service, document structure, collaborator and date. The video [How to finish an appointment and write a report](https://www.youtube.com/watch?v=Vo3AN5XL-dg) (in Portuguese) shows this part.
3. Open **🤖🎙️ Voice filling of the new entry (AI)** (*Preenchimento de novo registro por voz (IA)*) and, under **Use the voice transcription to fill these fields** (*Usar transcrição de voz para preencher os seguintes campos*), tick the sections the AI should fill in.
4. Record your dictation with **🎙️ Record audio** (*Gravar áudio*) and stop with **⏹️ Stop** (*Parar*), or upload an audio file.
5. Tick the confirmation that the audio is your own dictation, and not a recording of an appointment.
6. Click **🧠 Transcribe and fill** (*Transcrever e preencher*) and wait a few seconds.
7. The raw text appears in the **📝 Raw audio transcription** (*Transcrição bruta do áudio*) box, and the ticked sections are filled in.
8. **Always review** the text of each section and correct whatever needs it.
9. Click **📄 Generate PDF** (*Gerar PDF*).

The same AI area also appears in **diaries**.

## Dictating in parts

You can record or upload several audio files, one at a time. If a section already has text, Beiwe asks what to do:

- **➕ Append to the current text** (*Acrescentar ao texto atual*): the new text goes after what is already written, and nothing is deleted;
- **🔄 Replace with the new transcription** (*Substituir pela nova transcrição*): the new text takes the place of what was written in those sections.

That way, you can build the report bit by bit.

## Correcting yourself while dictating

If you make a mistake mid-dictation, you don't need to record again: correct yourself out loud and carry on. For example: "there were three sessions, **I mean**, four sessions" or "on Tuesday, **sorry**, on Wednesday". The AI uses only the corrected version in the sections and leaves the correction out. The **📝 Raw audio transcription** box still shows everything you said, correction included. Always check the result.

## Privacy: what is sent to the AI

Transcription uses OpenAI's services in two steps: first the **audio** becomes text; then that **text** is organised into the document's sections.

- **Dictations are not used to train AI models.** OpenAI doesn't keep the audio; it may keep the text for up to 30 days, only for abuse monitoring.
- Before the second step, Beiwe **replaces the names of the patient and the guardians** with tags (such as `[PACIENTE]`) and puts the names back when the text returns. That step therefore receives less personal data.
- This is **minimisation, not anonymisation**: the audio in the first step contains everything that was said, names included; a name transcribed with a different spelling may not be replaced; and other details said aloud (CPF, address, school) are not replaced.
- So **avoid dictating the full name, CPF, address or other details that identify the patient**. Say "the patient" or "the child" instead.

## Transcription or section text?

The AI adjusts the text to fit it into the sections, so the section text may differ from the raw transcription. If the clinic prefers to keep the professional's own words, copy the passage from the **📝 Raw audio transcription** box and paste it into the section, editing as needed. The raw transcription can also contain mistakes: check names, dates and technical terms.

## Accepted audio

- Formats: MP3, M4A, WAV, OGG, FLAC, MP4 and MPGA, up to 25 MB. Audio recorded on the page itself is already in an accepted format.
- Length: up to 10 minutes per audio. A recording made on the page stops by itself when it reaches that length, without losing the audio. WAV files take up more space and fit only a few minutes. For longer dictations, split the audio into parts and use **➕ Append to the current text**.

## Transcription minutes

The clinic has **120 minutes per month included**. The administrator can raise the cap to up to 240 minutes in **Settings → AI transcription limits** (*Limites de transcrição por IA*), and choose whether transcription is blocked when the cap is reached. Minutes beyond the included ones are charged (see [Pricing](/products/beiwe/en/pricing/)). The AI area shows how much has been used in the period.

Back to [Getting started](/products/beiwe/en/getting-started/)

Questions? Write to us at contato@kukaisolutions.com.
