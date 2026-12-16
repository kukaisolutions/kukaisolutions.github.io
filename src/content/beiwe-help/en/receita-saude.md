---
title: "How to prepare the Receita Saúde file"
key: receita-saude
order: 12
group: setup
---

**Receita Saúde** is the electronic receipt of Brazil's tax authority (Receita Federal) for health services. Psychologists, occupational therapists, speech therapists, physiotherapists, doctors and dentists who are paid as **individuals** (under their own CPF, the Brazilian taxpayer number) must issue one for each payment received. Instead of typing them one by one, you can have Beiwe create a file with all the payments of a period and import it into Carnê-Leão Web, the Receita Federal's online system.

**Beiwe prepares the file, but sends nothing to the Receita Federal.** The professional, or someone with their power of attorney, checks it, sends it and issues the receipts.

Only the clinic's **administrators** can create the file.

These screens are in Portuguese only for now, so the Portuguese names are given in italics.

## Who it is for

| Who receives the patients' payments | Uses Receita Saúde? |
|---|---|
| The professional, under their own CPF | Yes |
| The professional, through their own company (CNPJ) | No: their company issues the invoice |
| The clinic, under its CNPJ | No: the clinic issues the invoice |

If you aren't sure about your case, ask your accountant.

## Before the first file

### 1. The professional

1. Open **Registration → Collaborators** and choose the person under **Edit collaborator**.
2. Open **🧾 Tax data** (*Dados fiscais*).
3. Under **Who receives the patients' payments** (*Quem recebe o pagamento dos pacientes*), choose **The professional, under their own CPF** (*O profissional, no próprio CPF (Receita Saúde)*).
4. Fill in the CPF and the occupation, and save.

If you change this option later, the previous option's data is erased. If the professional is going to be paid through their own company, first create the files for the payments received under their CPF.

### 2. The patients

For each patient, the Receita asks for the CPF of the person treated and the CPF of the person who paid.

1. Open **Registration → Patients** and choose the patient.
2. Open **🧾 Tax data** (*Dados fiscais*).
3. Add the patient's CPF. If a guardian pays, add the guardian's CPF too.
4. Under **Who pays for the appointments** (*Quem paga as consultas*), choose the person and save.

The Receita requires the CPF of the person treated, even when it's a child and someone else pays. Ask the guardian for it, and don't use the guardian's CPF in place of the child's. If the patient has no CPF, the receipt can't be issued in Receita Saúde: the professional must enter the amount in Carnê-Leão Web.

If a **company** pays, the payment doesn't go into the file: Receita Saúde only accepts payments from individuals.

CPFs are stored encrypted, and Beiwe only shows part of the numbers.

## Create the file

1. Open **Finance → 🏥 Receita Saúde** and click **Export to Receita Saúde** (*Exportar para o Receita Saúde*).
2. Choose the professional and the period. What counts is the **payment date**, not the appointment's. Each file takes up to 1,000 payments, all from the same year.
3. If **Something is missing** (*Falta completar*) appears, click **Complete** (*Completar*) to fill in the patient's registration. Until then, the payment stays out of the file.
4. Check the list and untick the payments the clinic received under its CNPJ.
5. Read the notice, tick the box and click **Download the file** (*Baixar o arquivo*).

The file contains CPFs: keep it somewhere safe and delete it after sending it. Beiwe doesn't keep a copy.

## Send it to the Receita

Before the first file of the year, the professional must be registered in Carnê-Leão Web **for that year**.

1. The professional signs in to **e-CAC** with a gov.br account (silver or gold level) and opens **Carnê-Leão**.
2. Under **Escrituração**, they click **Importar Escrituração** and choose the file.
3. They click **Analisar Arquivo** (analyse file). Any errors are shown line by line, and no receipt is issued yet.
4. If everything is right, they click **Importar** (import). This is when the receipts are issued.

## If something changes later

A receipt already issued doesn't follow the changes made in Beiwe. If a payment that went into a file changes (for example, the appointment was cancelled and the amount became patient credit), Beiwe warns you on **Home** and in **Finance**. On the Receita Saúde page, choose:

- **The receipt was cancelled** (*O recibo foi cancelado*), after cancelling it at the Receita. The payment, if it still exists, can go into another file.
- **The receipt is right** (*O recibo está certo*), if nothing needs correcting.

The Receita only allows a receipt to be cancelled within **10 days** of being issued. After that, ask your accountant.

**Beiwe doesn't warn you if you correct a CPF or change who pays** after creating the file. In that case, cancel the receipt at the Receita. Then, under **Files created** (*Arquivos gerados*), click the file's number of payments and mark **The receipt was cancelled** (*O recibo foi cancelado*) on the right line.

If you created a file and didn't send it, click **I didn't use this file** (*Não usei este arquivo*): its payments go back to the list.

## Deadlines

- **General rule:** the receipt must be issued on the day of the payment.
- **Late:** the Receita accepts receipts until the last day of February of the following year. For payments made in 2026, until 28 February 2027. If the receipt is for an earlier month, that month's tax may have to be adjusted in Carnê-Leão.
- **Fine:** not issuing receipts, or issuing them with errors, can lead to a fine of R$ 100 per month.

This is why we suggest creating the file often, and not only at the end of the year. If in doubt, ask your accountant or see the [Receita Saúde manual](https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/manuais/orientacao-tributaria/receita-saude-2.1.pdf) (in Portuguese, version 2.1, October 2025).

Back to [Getting started](/products/beiwe/en/getting-started/)

Questions? Write to us at contato@kukaisolutions.com.
