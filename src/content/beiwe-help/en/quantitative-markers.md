---
title: "How to track the patient's progress with quantitative markers"
key: marcadores-quantitativos
order: 9
group: setup
---

A **quantitative marker** is a numeric scale the clinic defines, for example "Anxiety, from 0 to 21" or "Mood, from 0 to 100". When writing a report or a diary entry, the collaborator gives a score for each marker. Beiwe stores these scores and shows, in each patient's record, a table and a chart of their progress over time.

Markers are seen only by **administrators and collaborators**. Patients and guardians do not have access to them.

## 1. Create a marker

1. Sign in to Beiwe as an **administrator** and open **Settings**.
2. Go to **📈 Quantitative Markers** (*Marcadores Quantitativos*) and open **➕ New marker** (*Novo marcador*).
3. Fill in:
   - **Name** (*Nome*), for example "Anxiety (GAD-7)";
   - **Description** (*Descrição*, optional): appears as a hint in the form;
   - **Scale** (*Escala*):
     - **Discrete** (*Discreta*): only values step by step, for example 0, 1, 2… 21;
     - **Continuous** (*Contínua*): any number in the range, with up to 2 decimal places, for example 37.5;
   - **From** and **To** (*De* and *Até*): the range of the scale;
   - **Step** (*Passo*, discrete scale only): how much the score moves at a time; the default is 1;
   - **Labels** (*Rótulos*, optional): names for some values, for example 0 = "minimal" and 21 = "severe".
4. Click **Add Marker** (*Adicionar Marcador*).

> ⚠️ **Once a marker has received scores, its scale, range and step can no longer be changed.** This keeps the history from changing meaning: an 8 on a 0 to 10 scale is not the same as an 8 on a 0 to 100 scale. The name, description and labels can still be edited. To use a different scale, **archive** the marker and create a new one.

Markers are **not deleted**, only archived. An archived marker no longer appears in the forms, but the scores already given stay in the patient record, and it can be reactivated.

## 2. Choose which documents the marker appears in

1. Still in **Settings**, go to **📋 Document Structures** (*Estruturas de Documentos*).
2. Open the report or diary you want and, under **Use quantitative marker** (*Usar marcador quantitativo*), tick the markers.
3. Click **Save Markers** (*Salvar Marcadores*).

When creating a new document, this choice also appears in **Step 2 of 2** (*Passo 2 de 2*). Removing a marker from a document does not delete the scores already given.

## 3. Give the scores

In **Patient Records → Document Creation** (*Prontuários → Criação de Documentos*), when writing a report or a diary entry that uses markers, the **📈 Quantitative Markers** (*Marcadores Quantitativos*) box appears, with the number of markers next to it. Open it to see a slider for each marker:

- drag the slider to give the score; the value and the label appear to the right of the name;
- on continuous scales, you can also type the exact value in the **Value** (*Valor*) field;
- leave **Not assessed** (*Não avaliado*) ticked for the markers you did not assess: they stay out of the history.

The scores go into the PDF, in a **Marcadores Quantitativos** (*Quantitative Markers*) block: in a report, after the sections; in a diary, below each entry.

- **Report:** the scores are stored when you click **Save** (*Salvar*) on the PDF.
- **Diary:** the scores are stored together with the entry. When you edit the entry, you can also change the scores.

The date of each score is the date of the **appointment** chosen in the form. Without an appointment, it is the document's date.

## 4. See the progress

In **Patient Records → 📁 Saved Documents** (*Prontuários → Documentos Salvos*), the first part is **📈 Quantitative Markers**.

**Chart:**

- choose which markers to show (up to 8 at a time) and, if you like, the period;
- when the chosen markers have different scales, the chart shows each one as a **% of its scale**, so they can be compared;
- **⬇️ Download PNG** (*Baixar PNG*) downloads the chart image, as it appears on screen;
- **☁️ Save to patient record** (*Salvar no prontuário*) stores the image in a folder of the patient's record. Only folders that accept PNG appear. To show the chart to the patient, save it in a folder shared with patients.

**Score table:** date, marker, scale, value, therapist and source (the report or diary in which the score was given), with filters by marker and by date.

## 5. Deleting and exporting

- Deleting a report or a diary entry also deletes the scores given in it.
- Deleting the patient's record folder, or the patient's registration, deletes all of their scores. The PDFs you decide to keep still have the scores printed on them.
- The scores are included in the **📥 Patient record download** (*Download de prontuário*, for administrators and collaborators) and in the export from **My Account**, in a `marcadores_quantitativos.csv` file in each patient's folder. See [How to export your clinic's data](/products/beiwe/en/export-data/).

Back to [How to create a report structure](/products/beiwe/en/create-document-structure/) · [Getting started](/products/beiwe/en/getting-started/)

Questions? Write to us at contato@kukaisolutions.com.
