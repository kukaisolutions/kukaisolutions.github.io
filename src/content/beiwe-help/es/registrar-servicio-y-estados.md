---
title: "Cómo registrar un servicio y sus estados"
key: cadastrar-servico-e-status
order: 4
group: setup
---

Los **servicios** son lo que ofrece la clínica: Terapia Ocupacional, Fonoaudiología, Psicoterapia, Evaluación. Cada servicio tiene **estados**, que indican en qué situación está cada cita: agendada, realizada, cancelada, inasistencia. La agenda y las finanzas dependen de los servicios.

🎬 Video: [Cómo configurar servicios](https://www.youtube.com/watch?v=xIgpcRgh0qw) (en portugués)

## Paso a paso

1. Entre en Beiwe como **administrador** y abra **Configuración**.
2. Vaya a **🛠️ Servicios prestados**.
3. Complete:
   - **Nombre del servicio** (*Nome do serviço*), por ejemplo "Terapia Ocupacional".
   - **Intervalo ideal de ajuste de precio (en meses)** (*Intervalo ideal de ajuste de preço (em meses)*): pasado ese tiempo, Beiwe le recuerda revisar el precio del servicio (por inflación, costos, salarios). El valor predeterminado es 12 meses.
   - **Alerta de periodicidad de atención (meses)** (*Alerta de periodicidade de atendimento (meses)*): si la última atención de un paciente en este servicio fue hace más tiempo que eso, aparece un aviso en su expediente. Útil para reevaluaciones periódicas. Déjelo en 0 para desactivarlo.
4. Haga clic en **Siguiente: registrar estados**.
5. **Paso 2 de 2** (*Passo 2 de 2*): Beiwe ya sugiere dos estados, **Agendado** (no final) y **Realizado** (final, 100% del precio). Ajuste la lista. Para cada estado nuevo:
   - escriba el nombre del estado;
   - marque **¿Estado final?** (*Status final?*) si la cita termina en ese estado;
   - en **% del precio cobrado** (*% do preço cobrado*), indique cuánto del precio cobra (100 = precio completo, 0 = nada);
   - haga clic en **Agregar estado**.

   Quite con 🗑️ los que no quiera.
6. Haga clic en **Guardar servicio**.

Los estados sugeridos vienen en portugués. Puede quitarlos y agregar los suyos.

## Estado final y % del precio

Cada estado es **final** o **no final**:

- **Estado final**: la cita terminó y pasa a **Finanzas**, donde se cobra según el **% del precio** de ese estado. El precio completo es el del paciente para el servicio, definido en **Finanzas → Valores praticados → Cadastro e ajuste de valores cobrados** (registro y ajuste de valores cobrados).
- **No final**: la cita aún no terminó (por ejemplo, Agendado). Todavía no hay nada que cobrar.

Un ejemplo, para un paciente cuyo precio es R$ 200:

| Estado | ¿Estado final? | % del precio | En Finanzas |
|---|---|---|---|
| Agendado | no | — | nada todavía |
| Realizado | sí | 100 | R$ 200 |
| Inasistencia | sí | 50 | R$ 100 |
| Cancelado | sí | 0 | R$ 0, saldado automáticamente |

En la práctica, una cita nace **Agendado** y, después de la atención, pasa a **Realizado**: en ese momento empieza a contar como valor por cobrar. El video [Flujo de caja visto desde la plataforma](https://www.youtube.com/watch?v=R_wjvddsbJM) (en portugués) muestra lo que pasa en Finanzas. Los acuerdos, descuentos y pagos de más están en [Estado final, descuentos y crédito del paciente](/products/beiwe/es/estado-final-descuento-y-credito/).

## Después de creado

Abra el servicio en **Servicios y estados registrados** para cambiar el nombre o los intervalos (después, **Guardar servicio**). Allí están también los estados, uno por fila: cambie **Estado final** (*Status final*) y **% del precio** (*% do preço*) y haga clic en **💾 Guardar** (*Salvar*) en la misma fila. Para incluir un estado, use **Nuevo estado** (*Novo status*) debajo de la lista; para quitarlo, 🗑️. La carpeta del servicio en el almacenamiento es fija.

Cambiar el % de un estado **no altera las citas ya cobradas**: cada cita guarda el % que tenía cuando llegó al estado. El nuevo % vale para las citas que lleguen a ese estado después del cambio.

Próximo paso: [Cómo registrar un colaborador](/products/beiwe/es/registrar-colaborador/) · Volver a [Primeros pasos](/products/beiwe/es/primeros-pasos/)

¿Dudas? Escríbanos a contato@kukaisolutions.com.
