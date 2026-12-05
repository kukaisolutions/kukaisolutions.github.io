---
title: "Cómo seguir la evolución del paciente con marcadores cuantitativos"
key: marcadores-quantitativos
order: 9
group: setup
---

Un **marcador cuantitativo** es una escala numérica que define la clínica, por ejemplo "Ansiedad, de 0 a 21" o "Estado de ánimo, de 0 a 100". Al escribir un informe o una entrada de diario, el colaborador da una puntuación para cada marcador. Beiwe guarda esas puntuaciones y muestra, en el expediente de cada paciente, una tabla y un gráfico de la evolución a lo largo del tiempo.

Los marcadores solo los ven **administradores y colaboradores**. Los pacientes y responsables no tienen acceso a ellos.

## 1. Crear un marcador

1. Entre en Beiwe como **administrador** y abra **Configuración**.
2. Vaya a **📈 Marcadores Cuantitativos** (*Marcadores Quantitativos*) y abra **➕ Nuevo marcador** (*Novo marcador*).
3. Complete:
   - **Nombre** (*Nome*), por ejemplo "Ansiedad (GAD-7)";
   - **Descripción** (*Descrição*, opcional): aparece como ayuda en el formulario;
   - **Escala** (*Escala*):
     - **Discreta** (*Discreta*): solo valores de paso en paso, por ejemplo 0, 1, 2… 21;
     - **Continua** (*Contínua*): cualquier número del intervalo, con hasta 2 decimales, por ejemplo 37,5;
   - **Desde** y **Hasta** (*De* y *Até*): el intervalo de la escala;
   - **Paso** (*Passo*, solo en la escala discreta): de cuánto en cuánto avanza la puntuación; el valor predeterminado es 1;
   - **Etiquetas** (*Rótulos*, opcional): nombres para algunos valores, por ejemplo 0 = "mínima" y 21 = "grave".
4. Haga clic en **Agregar Marcador** (*Adicionar Marcador*).

> ⚠️ **Una vez que un marcador recibe puntuaciones, la escala, el intervalo y el paso ya no se pueden cambiar.** Así el historial no cambia de sentido: un 8 de 0 a 10 no es lo mismo que un 8 de 0 a 100. El nombre, la descripción y las etiquetas siguen siendo editables. Para usar otra escala, **archive** el marcador y cree uno nuevo.

Los marcadores **no se eliminan**, solo se archivan. Un marcador archivado deja de aparecer en los formularios, pero las puntuaciones ya dadas siguen en el expediente, y se puede reactivar.

## 2. Elegir en qué documentos aparece el marcador

1. Todavía en **Configuración**, vaya a **📋 Estructuras de Documentos** (*Estruturas de Documentos*).
2. Abra el informe o diario deseado y, en **Usar marcador cuantitativo** (*Usar marcador quantitativo*), marque los marcadores.
3. Haga clic en **Guardar Marcadores** (*Salvar Marcadores*).

Al crear un documento nuevo, la elección también aparece en el **Paso 2 de 2** (*Passo 2 de 2*). Quitar un marcador de un documento no borra las puntuaciones ya dadas.

## 3. Dar las puntuaciones

En **Expedientes → Creación de Documentos** (*Prontuários → Criação de Documentos*), al escribir un informe o una entrada de diario que usa marcadores, aparece el desplegable **📈 Marcadores Cuantitativos** (*Marcadores Quantitativos*), con el número de marcadores al lado. Ábralo para ver un control deslizante para cada marcador:

- arrastre el control para dar la puntuación; el valor y la etiqueta aparecen a la derecha del nombre;
- en las escalas continuas, también se puede escribir el valor exacto en el campo **Valor** (*Valor*);
- deje marcado **No evaluado** (*Não avaliado*) en los marcadores que no evaluó: quedan fuera del historial.

Las puntuaciones van al PDF, en un bloque **Marcadores Quantitativos** (*Marcadores Cuantitativos*): en el informe, después de las secciones; en el diario, debajo de cada entrada.

- **Informe:** las puntuaciones se guardan cuando hace clic en **Guardar** (*Salvar*) el PDF.
- **Diario:** las puntuaciones se guardan junto con la entrada. Al editar la entrada, también puede cambiar las puntuaciones.

La fecha de cada puntuación es la de la **cita** elegida en el formulario. Sin cita, es la fecha del documento.

## 4. Ver la evolución

En **Expedientes → 📁 Documentos guardados** (*Prontuários → Documentos Salvos*), la primera parte es **📈 Marcadores Cuantitativos**.

**Gráfico:**

- elija qué marcadores mostrar (hasta 8 a la vez) y, si quiere, el período;
- cuando los marcadores elegidos tienen escalas diferentes, el gráfico muestra cada uno en **% de su escala**, para que se puedan comparar;
- **⬇️ Descargar PNG** (*Baixar PNG*) descarga la imagen del gráfico, tal como está en la pantalla;
- **☁️ Guardar en el expediente** (*Salvar no prontuário*) guarda la imagen en una carpeta del expediente del paciente. Solo aparecen carpetas que aceptan PNG. Para mostrar el gráfico al paciente, guárdelo en una carpeta compartida con pacientes.

**Tabla de puntuaciones:** fecha, marcador, escala, valor, terapeuta y origen (el informe o el diario en que se dio la puntuación), con filtros por marcador y por fecha.

## 5. Eliminar y exportar

- Eliminar un informe o una entrada de diario también elimina las puntuaciones dadas en él.
- Eliminar la carpeta del expediente del paciente, o el registro del paciente, elimina todas sus puntuaciones. Los PDF que decida conservar siguen con las puntuaciones impresas.
- Las puntuaciones van en la **📥 Descarga del expediente** (*Download de prontuário*, para administradores y colaboradores) y en la exportación de **Mi Cuenta**, en un archivo `marcadores_quantitativos.csv` en la carpeta de cada paciente. Vea [Cómo exportar los datos de su clínica](/products/beiwe/es/exportar-datos/).

Volver a [Cómo crear la estructura de un informe](/products/beiwe/es/crear-estructura-de-documento/) · [Primeros pasos](/products/beiwe/es/primeros-pasos/)

¿Dudas? Escríbanos a contato@kukaisolutions.com.
