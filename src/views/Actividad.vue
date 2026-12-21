<template lang="pug">
  .curso-main-container.pb-3
    BannerInterno(icono="far fa-question-circle" titulo="Actividad didáctica")
    .container.tarjeta.tarjeta--blanca.p-4.p-md-5
      // Para cuestionario usar: <ActividadController :cuestionario="cuestionario"/>
      // Para parrafo usar: <ActividadController :parrafo="parrafo"/>
      #Actividad                
      <ActividadController :cuestionario="cuestionario"/>
  
  </template>

<script>
import ActividadController from '@ecored-sena/boulder-kit/plugin/components/actividad/ActividadController.vue'

export default {
  name: 'ActividadDidactica',
  components: {
    ActividadController,
  },
  data: () => ({
    cuestionario: {
      tema: 'Decisiones para procesar y verificar especímenes de audio',
      titulo: 'Cuestionario',
      introduccion:
        '<b> Objetivo:</b> seleccionar procedimientos de procesamiento, documentación y preservación, y reconocer controles de calidad e integridad mediante el análisis de conceptos y situaciones, para preparar registros acústicos trazables para su incorporación a colecciones biológicas. ',
      barajarPreguntas: true,
      titulo_aprobado: '¡BUEN TRABAJO!',
      titulo_reprobado: 'VUELVA A INTENTARLO',
      preguntas: [
        {
          id: 1,
          texto:
            '¿Qué conjunto permite interpretar y rastrear un espécimen de audio?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'El nombre del archivo y una imagen del equipo.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'El audio, sus anotaciones y los metadatos vinculados con su origen y procesamiento.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'El audio convertido a un formato más pequeño, sin su información de campo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La identificación propuesta, sin necesidad de conservar la grabación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Relaciona el audio con su información y sus anotaciones. Mantenga los identificadores que permiten reconstruir el registro.',
          mensaje_incorrecto:
            'Revise los componentes del registro: la grabación debe conservar su contexto y el vínculo con las anotaciones y los metadatos.',
        },
        {
          id: 2,
          texto:
            'Dos tarjetas contienen archivos con el mismo nombre. ¿Qué debe hacer antes de copiarlos a una carpeta común?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Sobrescribir los archivos para conservar solo la última copia.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Eliminar los de menor tamaño sin revisar su contenido.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Asignarles el nombre de una especie que parezca probable.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Identificar su procedencia y resolver los nombres repetidos sin sobrescribir capturas.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que nombres iguales no demuestran contenido ni procedencia idénticos. Documente la relación entre tarjeta, equipo y archivos.',
          mensaje_incorrecto:
            'Revise la procedencia antes de copiar. Un nombre repetido puede corresponder a otro equipo o evento y no autoriza la sobrescritura.',
        },
        {
          id: 3,
          texto:
            '¿Qué aporta la coincidencia de SHA-256 con una referencia confiable después de copiar un archivo?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'La confirmación de la especie emisora.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'La validación de las coordenadas de campo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Evidencia de que los bytes comparados no cambiaron.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'La aceptación automática por la colección.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Distingue la comparación de integridad digital de la validación científica y curatorial del registro.',
          mensaje_incorrecto:
            'Revise qué se compara: el resumen se calcula sobre el archivo. No verifica por sí solo especie, ubicación ni aceptación curatorial.',
        },
        {
          id: 4,
          texto:
            '¿Qué práctica permite procesar una grabación sin poner en riesgo el original?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Conservar el original y editar una copia con sus operaciones documentadas.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Editar directamente la única copia y borrar el historial.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Reemplazar el original por cada exportación nueva.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Eliminar los archivos de origen cuando el editor abre el sonido.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Conserva la evidencia de captura y documenta los productos de trabajo.',
          mensaje_incorrecto:
            'Revise la separación entre original y copia de trabajo. Evite sobrescribir la evidencia de origen durante la edición.',
        },
        {
          id: 5,
          texto:
            'Un archivo coincide con su referencia digital, pero carece de fecha verificable. ¿Cuál conclusión es adecuada?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La coincidencia digital demuestra que la fecha registrada es correcta.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'La integridad digital no resuelve el dato faltante; debe revisar la documentación.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'El sonido debe eliminarse sin consultar otras fuentes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La fecha puede asignarse usando el día en que se abrió el archivo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Diferencia la integridad digital de la integridad documental. Busque evidencia y mantenga explícitos los datos no recuperados.',
          mensaje_incorrecto:
            'Revise ambas dimensiones: el hash no comprueba la fecha del evento. Contraste bitácoras y registros antes de corregir un dato.',
        },
        {
          id: 6,
          texto:
            'Una grabación presenta ruido que limita una medición. ¿Cómo debe registrar esa condición?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Ocultar el ruido en la descripción para facilitar la aceptación.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Cambiar el nombre del archivo y considerarlo corregido.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Documentar la limitación y evaluar la aptitud para el uso previsto.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Asignarle valores de otra grabación de la misma especie.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que la aptitud depende del uso y de limitaciones documentadas.',
          mensaje_incorrecto:
            'Revise el propósito del análisis. Describa la limitación y determine qué usos admite el registro; no invente datos ni oculte fallas.',
        },
        {
          id: 7,
          texto:
            'Un detector automático señala una posible vocalización. ¿Cuál debe ser el siguiente paso?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Publicar de inmediato una identificación confirmada.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Asignar la especie con mayor presencia en la región.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Eliminar todos los segmentos no detectados.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Validar la detección según los criterios y evidencias del estudio.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Distingue una detección candidata de una identificación confirmada y revisa posibles errores.',
          mensaje_incorrecto:
            'Revise el alcance del detector: una coincidencia automática requiere validación y puede contener falsos positivos u omisiones.',
        },
        {
          id: 8,
          texto:
            '¿Qué diferencia debe conservar entre un portal de datos y la custodia de audio?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Publicar un registro no garantiza por sí solo el depósito y la preservación de todos sus archivos.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Consultar un registro implica que todos sus archivos están respaldados localmente.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Un enlace público elimina la necesidad de conservar originales.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La publicación de metadatos equivale a aceptar cualquier licencia de uso.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que publicación, custodia y preservación tienen funciones y responsabilidades diferenciadas.',
          mensaje_incorrecto:
            'Revise qué mantiene cada sistema. Un registro visible o una URL no demuestran por sí solos la preservación de todos los componentes.',
        },
        {
          id: 9,
          texto:
            'Después de una revisión cambia el nombre científico de un registro. ¿Qué debe conservar?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Solo el nombre nuevo, eliminando la determinación anterior.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Un código nuevo sin relación con el registro original.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'El identificador estable y el historial de la determinación con responsable, fecha y evidencia.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'El nombre anterior en todos los campos, sin registrar el cambio.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Mantiene la identidad del registro y permite reconstruir la revisión taxonómica.',
          mensaje_incorrecto:
            'Revise el control de cambios: actualice la determinación sin perder el identificador ni la evidencia de versiones anteriores.',
        },
        {
          id: 10,
          texto:
            'La colección recibió una carpeta, pero no ha terminado su revisión. ¿Qué estado debe documentar?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Aceptado y publicado sin restricciones.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Recibido o en revisión, según la constancia disponible.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: 'Eliminado porque aún no tiene identificación curatorial.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'Validado taxonómicamente por el solo hecho de enviarlo.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Diferencia la recepción de la aceptación definitiva y conserva evidencia del estado real.',
          mensaje_incorrecto:
            'Revise la constancia de la colección. Una transferencia no demuestra aceptación ni publicación; registre el estado comprobado.',
        },
        {
          id: 11,
          texto:
            'Un audio puede descargarse desde un portal. ¿Qué necesita revisar antes de reutilizarlo?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Su licencia, créditos y condiciones específicas de uso.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto: 'Únicamente si el nombre del archivo es corto.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Solo la marca del equipo utilizado.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: 'La cantidad de veces que otras personas lo escucharon.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que la disponibilidad del archivo no autoriza cualquier uso y revisa sus condiciones.',
          mensaje_incorrecto:
            'Revise los derechos y condiciones declarados. Poder descargar no equivale a disponer de autorización para cualquier reutilización.',
        },
        {
          id: 12,
          texto: '¿Qué describe correctamente a Darwin Core?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Un formato obligatorio de audio con extensión .DwC.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Un programa que confirma automáticamente especies.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Una técnica para reducir el ruido de las grabaciones.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Un estándar de términos para organizar y compartir datos de biodiversidad.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce el estándar como una estructura de información, no como una extensión de audio.',
          mensaje_incorrecto:
            'Revise la función de Darwin Core: aporta términos para describir datos. El formato de entrega depende del sistema y la colección.',
        },
        {
          id: 13,
          texto:
            'Se generalizaron coordenadas antes de publicar por una decisión sobre datos sensibles. ¿Qué corresponde hacer?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Presentarlas como si conservaran la precisión original.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Documentar la generalización y mantener la información íntegra bajo los controles definidos.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto:
                'Borrar toda evidencia de la ubicación original sin seguir la política institucional.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Reemplazar la localidad por una ubicación inventada sin explicación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Mantiene explícitas las limitaciones del dato compartido y la custodia de la información original.',
          mensaje_incorrecto:
            'Revise la documentación de datos sensibles. La generalización debe quedar indicada y no presentarse como una medición original precisa.',
        },
        {
          id: 14,
          texto:
            'La señal permite reconocer el género, pero no la especie. ¿Cuál decisión es pertinente?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Elegir la especie más conocida del género para completar la ficha.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto:
                'Copiar la identificación de otro archivo con un sonido parecido.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Registrar el nivel sustentado y la incertidumbre, y solicitar revisión cuando corresponda.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto: 'Confirmar la especie a partir del nombre de la carpeta.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Ajusta la precisión taxonómica a la evidencia y conserva la posibilidad de revisión.',
          mensaje_incorrecto:
            'Revise la evidencia de identificación. Mantenga un nivel justificable y documente la incertidumbre; no complete la especie por suposición.',
        },
        {
          id: 15,
          texto:
            '¿Qué debe comprobar si la colección solicita WAV sin compresión?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Que cualquier archivo tenga las letras WAV en su nombre.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Que el audio haya sido convertido previamente desde MP3.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Que el archivo presente el tamaño más pequeño posible.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Que la codificación del contenido corresponda al PCM solicitado, además de su extensión.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Distingue el contenedor de su codificación y verifica el contenido solicitado.',
          mensaje_incorrecto:
            'Revise el formato real: la extensión WAV no basta para confirmar la codificación. Cambiar el nombre no convierte el archivo.',
        },
        {
          id: 16,
          texto: '¿Qué ocurre al convertir un archivo MP3 con pérdida a WAV?',
          imagen: '@/assets/actividad/imagen1.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'La conversión no recupera la información descartada en la compresión anterior.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'Se reconstruyen automáticamente las frecuencias que nunca se capturaron.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Se corrigen todas las fallas de saturación de la grabación.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La identificación taxonómica queda validada por el nuevo formato.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que un cambio de contenedor no restituye información perdida ni sustituye el control de calidad.',
          mensaje_incorrecto:
            'Revise el efecto de la conversión: conserve el original y documente el cambio. La información descartada no reaparece al exportar a WAV.',
        },
        {
          id: 17,
          texto:
            'En PCM sin compresión, ¿cuántos bytes de datos de audio estima para 60 s a 48.000 Hz, 24 bits y un canal?',
          imagen: '@/assets/actividad/imagen2.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: '1.440.000 bytes.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: '8.640.000 bytes.',
              esCorrecta: true,
            },
            {
              id: 'c',
              texto: '17.280.000 bytes.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto: '69.120.000 bytes.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Aplica 48.000 × 24 × 1 × 60 ÷ 8. El archivo completo incluye además cabeceras y metadatos.',
          mensaje_incorrecto:
            'Revise la fórmula: multiplique tasa, bits, canales y segundos y divida entre ocho. El resultado del ejemplo es 8.640.000 bytes de audio.',
        },
        {
          id: 18,
          texto:
            'Se recorta el inicio del audio después de crear sus anotaciones. ¿Qué debe revisar?',
          imagen: '@/assets/actividad/imagen3.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto: 'Solo la fecha en que se encendió el computador.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Únicamente el color utilizado para el espectrograma.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Solo el tamaño del icono del archivo.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'La correspondencia de tiempos, archivo y versión en la tabla de anotaciones.',
              esCorrecta: true,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Reconoce que una modificación temporal puede desplazar las referencias de las selecciones.',
          mensaje_incorrecto:
            'Revise el vínculo con las anotaciones. Cambiar el inicio o la duración puede invalidar sus tiempos relativos y requiere una nueva comprobación.',
        },
        {
          id: 19,
          texto:
            '¿Qué evidencia demuestra que una copia de respaldo puede cumplir su función?',
          imagen: '@/assets/actividad/imagen4.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una prueba de recuperación registrada, además de su conservación independiente.',
              esCorrecta: true,
            },
            {
              id: 'b',
              texto:
                'El nombre de una carpeta que contiene la palabra respaldo.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto: 'Un acceso directo al mismo archivo que se está editando.',
              esCorrecta: false,
            },
            {
              id: 'd',
              texto:
                'Una sincronización sin comprobar cambios ni recuperación.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Relaciona el respaldo con la posibilidad comprobada de recuperar la información.',
          mensaje_incorrecto:
            'Revise la función del respaldo: necesita comprobar la recuperación. Una etiqueta o una sincronización, por sí solas, no demuestran esa capacidad.',
        },
        {
          id: 20,
          texto:
            '¿Qué conjunto sustenta el cierre de una incorporación a una colección?',
          imagen: '@/assets/actividad/imagen5.png',
          barajarRespuestas: true,
          opciones: [
            {
              id: 'a',
              texto:
                'Una carpeta enviada y una especie asignada por suposición.',
              esCorrecta: false,
            },
            {
              id: 'b',
              texto: 'Un archivo que suena bien, sin inventario ni constancia.',
              esCorrecta: false,
            },
            {
              id: 'c',
              texto:
                'Paquete verificado, documentación coherente y aceptación registrada con sus identificadores.',
              esCorrecta: true,
            },
            {
              id: 'd',
              texto:
                'Metadatos publicados antes de atender las observaciones curatoriales.',
              esCorrecta: false,
            },
          ],
          mensaje_correcto:
            '¡Correcto! Integra la revisión técnica y documental con la aceptación curatorial comprobada.',
          mensaje_incorrecto:
            'Revise el cierre: requiere verificar el conjunto y conservar la aceptación de la colección. Un envío o una escucha satisfactoria no bastan.',
        },
      ],
      mensaje_final_aprobado:
        '¡Muy bien! Ha alcanzado al menos el 70 % de respuestas correctas. Ha fortalecido sus criterios para procesar, documentar y verificar registros acústicos. Revise la retroalimentación y los temas que aún necesite afianzar.',
      mensaje_final_reprobado:
        'Continúe fortaleciendo sus conocimientos. Revise la retroalimentación, retome los apartados relacionados con sus respuestas incorrectas y vuelva a realizar la actividad para afianzar sus decisiones. ',
    },
  }),
}
</script>
