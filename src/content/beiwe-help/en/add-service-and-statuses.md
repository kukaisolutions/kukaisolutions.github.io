---
title: "How to add a service and its statuses"
key: cadastrar-servico-e-status
order: 4
group: setup
---

**Services** are what the clinic offers: Occupational Therapy, Speech Therapy, Psychotherapy, Assessment. Each service has **statuses**, which tell you where each appointment stands: scheduled, completed, cancelled, no-show. The schedule and the finances depend on the services.

🎬 Video: [How to set up services](https://www.youtube.com/watch?v=LpNsFz1vfvo) (in Portuguese)

## Step by step

1. Sign in to Beiwe as an **administrator** and open **Settings**.
2. Go to **🛠️ Services provided**.
3. Fill in:
   - **Service name** (*Nome do serviço*), for example "Occupational Therapy".
   - **Ideal price adjustment interval (in months)** (*Intervalo ideal de ajuste de preço (em meses)*): after this time, Beiwe reminds you to review the service's price (for inflation, costs, salaries). The default is 12 months.
   - **Appointment frequency alert (months)** (*Alerta de periodicidade de atendimento (meses)*): if a patient's last appointment in this service was longer ago than this, a notice appears in their record. Useful for periodic reassessments. Leave it at 0 to turn it off.
4. Click **Next: register statuses**.
5. **Step 2 of 2** (*Passo 2 de 2*): Beiwe already suggests two statuses, **Agendado** (scheduled, not final) and **Realizado** (completed, final, 100% of the price). Adjust the list. For each new status:
   - type the status name;
   - tick **Final status?** (*Status final?*) if the appointment ends in this status;
   - in **% of the price charged** (*% do preço cobrado*), enter how much of the price it charges (100 = full price, 0 = nothing);
   - click **Add status**.

   Remove the ones you don't want with 🗑️.
6. Click **Save service**.

The suggested statuses come in Portuguese. You can remove them and add your own, such as "Scheduled" and "Completed".

## Final status and % of the price

Each status is **final** or **not final**:

- **Final status**: the appointment is over and goes to **Finance**, where it is charged at that status's **% of the price**. The full price is the patient's price for the service, set in **Finance → Valores praticados → Cadastro e ajuste de valores cobrados** (prices charged: register and adjust).
- **Not final**: the appointment isn't over yet (for example, Scheduled). There is nothing to charge yet.

An example, for a patient whose price is R$ 200:

| Status | Final status? | % of the price | In Finance |
|---|---|---|---|
| Scheduled | no | — | nothing yet |
| Completed | yes | 100 | R$ 200 |
| No-show | yes | 50 | R$ 100 |
| Cancelled | yes | 0 | R$ 0, settled automatically |

In practice, an appointment starts as **Scheduled** and, after the session, moves to **Completed**: from that moment it counts as an amount receivable. The video [Cash flow as seen from the platform](https://www.youtube.com/watch?v=R_wjvddsbJM) (in Portuguese) shows what happens in Finance. Agreements, discounts and overpayments are covered in [Final status, discounts and patient credit](/products/beiwe/en/final-status-discount-and-credit/).

## After it is created

Open the service in **Registered services and statuses** to change the name or the intervals (then **Save service**). The statuses are there too, one per row: change **Final status** (*Status final*) and **% of the price** (*% do preço*) and click **💾 Save** (*Salvar*) on the same row. To add a status, use **New status** (*Novo status*) below the list; to remove one, 🗑️. The service's storage folder stays the same.

Changing a status's % **doesn't change appointments already charged**: each appointment keeps the % it had when it reached the status. The new % applies to appointments that reach this status after the change.

Next step: [How to register a collaborator](/products/beiwe/en/add-collaborator/) · Back to [Getting started](/products/beiwe/en/getting-started/)

Questions? Write to us at contato@kukaisolutions.com.
