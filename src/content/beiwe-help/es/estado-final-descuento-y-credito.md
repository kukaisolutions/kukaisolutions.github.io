---
title: "Estado final, descuentos y crédito del paciente"
key: status-final-desconto-e-credito
order: 11
group: setup
---

Cómo calcula Beiwe cuánto debe cada cita, y qué hacer cuando el valor acordado es otro: inasistencias y cancelaciones, acuerdos con descuento y pagos de más.

Por ahora, las pantallas de Finanzas están solo en portugués; los nombres en portugués van en cursiva.

## Cuánto debe cada cita

Cuando una cita llega a un **estado final** (vea [Cómo registrar un servicio y sus estados](/products/beiwe/es/registrar-servicio-y-estados/)), entra en **Finanzas** con el valor debido:

**valor debido = precio del paciente para el servicio × % del precio del estado**

Por ejemplo, precio de R$ 200 y estado Inasistencia al 50%: R$ 100. Los centavos se truncan, nunca se redondean hacia arriba.

La cita guarda el % que tenía cuando llegó al estado: si la clínica cambia después el % del estado, el valor de esa cita no cambia. Si la cita pasa a otro estado final, usa el % del nuevo estado.

## Citas con R$ 0 por pagar

Una cita con estado final al 0% (una cancelación, por ejemplo), o con precio de R$ 0, se salda sola. Para no llenar las tablas, queda oculta en Finanzas. Para verla, marque **Mostrar citas con R$ 0 por pagar** (*Mostrar consultas com R$ 0 a pagar*) en **💳 Pagos** (*Pagamentos*); al lado aparece cuántas están ocultas.

## Saldar con descuento (acuerdos)

Solo **administradores**. Úselo cuando la clínica acuerda con la familia un valor menor que el debido, o una exención:

1. Abra **Finanzas → 💳 Pagamentos → Registrar pagamento** (registrar pago) y elija el paciente.
2. En la fila de la cita, marque **Saldar con descuento** (*Quitar com desconto*).
3. En **Motivo** (*Motivo*), escriba la razón (al menos 5 caracteres).
4. En **Valor pagado** (*Valor pago*), escriba el valor acordado que se paga ahora (puede ser 0) y revise la **Fecha de pago** (*Data pagamento*).
5. Haga clic en **Registrar pagos** (*Registrar pagamentos*).

El valor pagado se registra como pago, y lo que falta queda registrado como **descuento**, con el motivo, quién lo dio y cuándo. La cita pasa a aparecer como **Saldada con descuento** (*Quitado com desconto*). Los recibos y los valores recibidos cuentan solo los pagos, nunca el descuento. Si el valor escrito cubre todo lo que falta, no es un descuento: regístrelo como pago normal, sin marcar la opción.

**Para deshacerlo:** abajo, en la tabla **Saldadas con descuento** (*Quitadas com desconto*), haga clic en **↩️ Deshacer** (*Desfazer*). Sale solo el descuento: los pagos siguen, y el cobro vuelve a quedar abierto.

Consejo: si la clínica cobra siempre la misma tarifa por inasistencia o cancelación, use un estado final con el % correcto en lugar de dar descuentos cita por cita.

## Crédito del paciente

Cuando el paciente pagó **más de lo debido**, la diferencia se convierte en **crédito**. Pasa, por ejemplo, cuando una cita pagada como Realizado (R$ 200) después pasa a Cancelado al 0%, o vuelve a un estado no final.

El crédito aparece:

- en **Finanzas**, al elegir el paciente en **Registrar pagamento** (💳 *Crédito de …*), y en la fila de la cita (*Pago · crédito R$ …*);
- en **Expedientes**, en **Citas de …** (*Consultas de …*).

Por ahora, Beiwe no usa el crédito por sí sola: acuerde con el paciente si el valor se devuelve o se usa en otra cita (en ese caso, regístrelo como pago de esa cita).

Volver a [Primeros pasos](/products/beiwe/es/primeros-pasos/)

¿Dudas? Escríbanos a contato@kukaisolutions.com.
