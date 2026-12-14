---
title: "Cómo hacer informes con transcripción de voz por IA"
key: relatorio-com-transcricao-por-ia
order: 8
group: setup
---

Con la transcripción por IA, el profesional **dicta** el informe en lugar de escribirlo. Beiwe transcribe el audio y distribuye el texto en las secciones del documento. El profesional lo revisa y genera el PDF.

🎬 Video: [Cómo hacer informes con transcripción de voz por IA](https://www.youtube.com/watch?v=fFzwQqI4u0U) (en portugués)

## Antes de empezar

- El administrador habilita la IA para cada persona marcando **Acceso a herramientas de IA** (*Acesso a ferramentas de IA*) en **Registro → Colaboradores** (vea [Cómo registrar a un colaborador](/products/beiwe/es/registrar-colaborador/)). Sin esa marca, el área de IA aparece bloqueada 🔒.
- El documento necesita una estructura con secciones (vea [Cómo crear la estructura de un informe](/products/beiwe/es/crear-estructura-de-documento/)).
- **Está prohibido usar la transcripción por IA para grabar o transcribir atenciones**, incluso con la autorización del paciente. Sirve para que el profesional dicte el informe.

## Paso a paso

1. Abra **Expedientes** (*Prontuários*), elija al paciente y vaya a **✍️ Crear documentos → Informes de evolución** (*Criar documentos → Relatórios de evolução*).
2. Complete la información básica del documento: servicio, estructura del documento, colaborador y fecha. El video [Cómo finalizar una cita y escribir un informe](https://www.youtube.com/watch?v=Vo3AN5XL-dg) (en portugués) muestra esta parte.
3. Abra **🤖🎙️ Llenado del nuevo registro por voz (IA)** (*Preenchimento de novo registro por voz (IA)*) y, en **Usar la transcripción de voz para completar los siguientes campos** (*Usar transcrição de voz para preencher os seguintes campos*), marque las secciones que la IA debe completar.
4. Grabe el dictado con **🎙️ Grabar audio** (*Gravar áudio*) y deténgalo con **⏹️ Detener** (*Parar*), o envíe un archivo de audio.
5. Marque la confirmación de que el audio es un dictado suyo, y no la grabación de una atención.
6. Haga clic en **🧠 Transcribir y completar** (*Transcrever e preencher*) y espere unos segundos.
7. El texto en bruto aparece en el cuadro **📝 Transcripción en bruto del audio** (*Transcrição bruta do áudio*), y las secciones marcadas se completan.
8. **Revise siempre** el texto de cada sección y corrija lo que haga falta.
9. Haga clic en **📄 Generar PDF** (*Gerar PDF*).

La misma área de IA también aparece en los **diarios**.

## Dictar por partes

Puede grabar o enviar varios audios, uno a la vez. Si una sección ya tiene texto, Beiwe pregunta qué hacer:

- **➕ Agregar al texto actual** (*Acrescentar ao texto atual*): el texto nuevo va después de lo que ya está escrito, y no se borra nada;
- **🔄 Reemplazar por la nueva transcripción** (*Substituir pela nova transcrição*): el texto nuevo ocupa el lugar de lo que estaba escrito en esas secciones.

Así, usted arma el informe de a poco.

## Corregir mientras dicta

Si se equivoca en medio del dictado, no necesita grabar de nuevo: corríjase en voz alta y siga. Por ejemplo: "fueron tres sesiones, **mejor dicho**, cuatro sesiones" o "el martes, **quiero decir**, el miércoles". La IA usa solo la versión corregida en las secciones y no menciona la corrección. El cuadro **📝 Transcripción en bruto del audio** sigue mostrando todo lo que se dijo, con la corrección. Revise siempre el resultado.

## Privacidad: qué se envía a la IA

La transcripción usa los servicios de OpenAI en dos etapas: primero el **audio** se convierte en texto; después ese **texto** se organiza en las secciones del documento.

- **Los dictados no se usan para entrenar modelos de IA.** OpenAI no guarda el audio; puede guardar el texto hasta 30 días, solo para monitoreo de abuso.
- Antes de la segunda etapa, Beiwe **reemplaza el nombre del paciente y de los responsables** por marcadores (como `[PACIENTE]`) y devuelve los nombres cuando el texto regresa. Así, esa etapa recibe menos datos personales.
- Esto es una **minimización, no una anonimización**: el audio de la primera etapa contiene todo lo que se dijo, incluidos los nombres; un nombre transcrito con otra grafía puede no reemplazarse; y otros datos dichos en voz alta (CPF, dirección, escuela) no se reemplazan.
- Por eso, **evite dictar el nombre completo, el CPF, la dirección y otros datos que identifiquen al paciente**. Prefiera "el paciente" o "el niño".

## ¿Transcripción o texto de las secciones?

La IA ajusta el texto para encajarlo en las secciones, por eso el texto de las secciones puede ser distinto de la transcripción en bruto. Si la clínica prefiere conservar las palabras del profesional, copie el fragmento del cuadro **📝 Transcripción en bruto del audio** y péguelo en la sección, editando lo que necesite. La transcripción en bruto también puede tener errores: revise nombres, fechas y términos técnicos.

## Audios aceptados

- Formatos: MP3, M4A, WAV, OGG, FLAC, MP4 y MPGA, hasta 25 MB. El audio grabado en la propia página ya sale en un formato aceptado.
- Duración: hasta 10 minutos por audio. La grabación hecha en la página se detiene sola al llegar a ese tiempo, sin perder el audio. Los archivos WAV ocupan más espacio y solo caben unos pocos minutos. Para dictados más largos, divida el audio en partes y use **➕ Agregar al texto actual**.

## Minutos de transcripción

La clínica tiene **120 minutos por mes incluidos**. El administrador puede aumentar el límite hasta 240 minutos en **Configuración → Límites de transcripción por IA** (*Limites de transcrição por IA*), y elegir si la transcripción se bloquea al alcanzar el límite. Los minutos por encima de los incluidos se cobran (vea [Precios](/products/beiwe/es/precios/)). El área de IA muestra cuánto se usó en el período.

Volver a [Primeros pasos](/products/beiwe/es/primeros-pasos/)

¿Dudas? Escríbanos a contato@kukaisolutions.com.
