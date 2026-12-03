---
title: "How to sign reports and diaries with your own signature (gov.br or digital certificate)"
key: assinar-documentos
order: 10
group: setup
---

The report and diary PDFs generated in Beiwe already come with an electronic signature from the platform and a timestamp. They show whether the file was changed and when it was signed. This signature **is not the professional's signature**.

When a document needs the professional's signature, for example an assessment report, a certificate, or a report delivered to a school, a health plan or another professional, you can add it to the PDF, outside Beiwe. The platform's signature remains valid.

It is up to the professional to check which signature is required in each case, according to the rules of their professional council.

## Before you start

- **Only PDFs signed in Beiwe from 12/03/2026 (December 3, 2026) onwards accept another signature.** Earlier ones are locked against changes. Some programs sign them anyway, but that invalidates the platform's signature. To sign an older document, generate the PDF again (see below).
- Use **your own** signature: the gov.br account in your name, your e-CPF certificate or, where applicable, the clinic's e-CNPJ certificate. Do not use another person's or company's certificate.

## Which signature to use

| Signature | What you need | Where to sign |
|---|---|---|
| **gov.br** (advanced electronic signature) | a gov.br account at **silver** (prata) or **gold** (ouro) level | free of charge, in the [gov.br Signer (Assinador gov.br)](https://assinador.iti.br) |
| **ICP-Brasil digital certificate** (qualified electronic signature) | an e-CPF certificate (or the clinic's e-CNPJ), as a file, card or token | in your certificate's signing program. Choose the **PAdES** format, which signs inside the PDF |

If the program only offers the **CAdES** format, it creates a separate `.p7s` file. The signature is valid, but the recipient needs that file and a validator to check it. Prefer PAdES, which keeps everything in a single PDF.

## Step by step

### 1. Download the PDF signed by Beiwe

**Report:**
1. In **Patient Records** (*Prontuários*), choose the patient and generate the report with **📄 Generate PDF** (*Gerar PDF*).
2. Click **☁️ Save to cloud** (*Salvar na nuvem*). Beiwe signs the PDF at this moment.
3. In **Saved Documents** (*Documentos Salvos*), open the report's date and click **⬇️ Download** (*Baixar*).

The **⬇️ Download** button that appears right after **Generate PDF**, before saving, downloads a draft without the platform's signature. To sign, always download the saved report.

**Diary:**
1. Add the entry with **➕ Add entry and generate PDF** (*Adicionar entrada e gerar PDF*), or use **📄 Generate PDF of existing entries** (*Gerar PDF das entradas existentes*). The diary is signed at this moment.
2. Click **⬇️ Download** below the PDF preview.

### 2. Sign the PDF

**With gov.br:**
1. Go to the [gov.br Signer](https://assinador.iti.br) and log in with your gov.br account.
2. Upload the PDF downloaded from Beiwe.
3. Choose where the signature will appear on the page and ask to sign. gov.br sends a code to your phone: type it on the page to confirm.
4. Download the signed PDF.

**With a digital certificate:** open the PDF in your certificate's signing program, choose the **PAdES** format and sign.

### 3. Check the signatures

Upload the signed PDF to the [ITI Validator](https://validar.iti.gov.br). The expected result is:

- **Signature status: Approved** (*Status de assinatura: Aprovado*) for your signature;
- **Number of signatures: 2** (*Quantidade de assinaturas: 2*): yours and Beiwe's.

The validator counts Beiwe's signature but only shows the details of yours. This is normal: the platform's signature uses Kukai Solutions' own certificate, which is not part of the government chain (ICP-Brasil or gov.br).

### 4. Keep the signed document

The signed PDF stays on your computer. If the clinic wants to keep it in the patient's record, upload it in **Patient Records → Upload New Information** (*Prontuários → Upload de Novas Informações*), in a folder that accepts PDF.

## Documents generated before 12/03/2026

These PDFs are locked against new signatures. To sign:

- **Report:** generate and save the report again, with the same content. The new PDF will have today's signing date.
- **Diary:** click **📄 Generate PDF of existing entries**. The new PDF brings together all the entries.

Then follow the step by step above.

## Diaries: each entry shows who wrote it

In the diary PDF, each entry shows the name of the therapist who wrote it. The header shows who generated the document. Older entries without this record show "Therapist: not recorded" (*Terapeuta: não registrado*).

To fill in the therapist for these entries, open the diary in **Patient Records → Saved Documents** and edit each entry. The administrator can also fill in all entries without a record at once, in **Therapist for entries without a record** (*Terapeuta das entradas sem registro*). Then generate the diary PDF again.

Back to [Getting started](/products/beiwe/en/getting-started/)

Questions? Write to us at contato@kukaisolutions.com.
