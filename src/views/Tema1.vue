<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 1
      h1 Espécimen de audio
      
    img(data-aos="fade-up", src="@/assets/curso/tema1/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 El espécimen de audio reúne una señal sonora y la información que permite interpretar su origen, contenido y tratamiento. Su procesamiento requiere conservar el vínculo entre la grabación original, los productos derivados, las anotaciones y los metadatos. Este capítulo presenta una ruta de organización y revisión que prepara el registro para su análisis y posible incorporación a una colección.

    separador
    
    #t_1_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.1 Características

    .bloque-texto-g.bloque-texto-g--inverso.color-acento-botones.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 En el contexto de una colección de sonidos, el archivo no se interpreta de forma aislada. La fecha, la localidad, el sonidista, el equipo, la señal de interés y las condiciones del evento permiten reconocer qué se registró y valorar para qué análisis resulta útil. La documentación de estas variables forma parte de la gestión científica del audio (Cornell Lab of Ornithology, s. f.-a).

    .row.justify-content-center.mb-4
      .col-lg-10
        .row.justify-content-center.align-items-center
          .col-lg-1.p-0.d-none.d-lg-block
            figure
              img(src='@/assets/curso/tema1/3.svg', alt='')
          .col-lg-11
            p.mb-0 Distinga el registro original del corte preparado para consulta o análisis. El original conserva la captura de campo; el corte corresponde a una selección o transformación documentada. Las anotaciones delimitan eventos y los metadatos describen el registro. Los requisitos concretos de entrega dependen de la colección receptora y de su protocolo vigente. 

    .row.justify-content-center.mb-5
      .col-lg-10
        .bg-primario-p5.p-4.py-3.rounded-4
          p.mb-0 La siguiente tabla muestra los componentes que deben permanecer relacionados durante el procesamiento. Un mismo original puede dar lugar a varios cortes y selecciones, por lo que la relación no siempre es de uno a uno.

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 1.
      span Componentes de un registro acústico documentado
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Componente
            th(colspan="2") Función
            th(colspan="2") Vinculación que debe conservarse
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Original]
            td(colspan="2") Preservar la captura recibida del equipo, sin sobrescribirla. 
            td(colspan="2") Identificador, nombre de origen y evento de grabación. 
          tr(style="background-color: #FFFFFF")
            td #[strong Corte o derivado]
            td(colspan="2") Facilitar una tarea de análisis, consulta o entrega. 
            td(colspan="2") Original de procedencia, intervalo, canal y operaciones aplicadas. 
          tr(style="background-color: #FFFFFF")
            td #[strong Anotaciones]
            td(colspan="2") Delimitar y describir las señales seleccionadas. 
            td(colspan="2") Archivo y versión a los que se refieren los tiempos y frecuencias. 
          tr(style="background-color: #FFFFFF")
            td #[strong Metadatos y bitácora]
            td(colspan="2") Documentar contexto, identificación y procesamiento. 
            td(colspan="2") Identificadores del evento, archivos, responsable y cambios. 

    .row.justify-content-center
      .col-lg-10
        p.mb-0 La conservación de estos vínculos permite reconstruir el recorrido del registro y evita confundir un archivo procesado con la evidencia original. 

    separador
    #t_1_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.2 Protocolos de descarga, estructuración y codificación

    .bg-secundario-s10.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema1/4.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La descarga debe realizarse como una copia controlada desde la tarjeta o el dispositivo hacia el almacenamiento de trabajo. Antes de copiar, identifique la unidad, el proyecto, el equipo y el periodo de despliegue. Verifique que exista espacio suficiente y que los nombres repetidos en diferentes tarjetas no causen sobrescrituras. 

    p.mb-4 El inventario de recepción registra el nombre original, la ruta de destino, el tamaño en #[em bytes] y la fecha de transferencia. Conserve el árbol de origen cuando aporte información sobre sitios o jornadas. La fecha de modificación del archivo no sustituye automáticamente la fecha del evento: puede cambiar por la copia o el procesamiento. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        LineaTiempoE.color-primario
          div(titulo="Paso 1")
            h5.mb-0 Identificar
            p.mb-0 Registre proyecto, sitio, equipo, tarjeta y responsable de la descarga. Relacione la transferencia con la bitácora de campo. 
          div(titulo="Paso 2")
            h5.mb-0 Inventariar
            p.mb-0 Liste los archivos antes de copiarlos y compruebe rutas, nombres, tamaños y espacio disponible. No resuelva duplicados mediante sobrescritura. 
          div(titulo="Paso 3")
            h5.mb-0 Copiar
            p.mb-0 Transfiera a la carpeta de originales. Mantenga sus nombres de origen o conserve una tabla de equivalencias si el protocolo exige cambiarlos. 
          div(titulo="Paso 4")
            h5.mb-0 Verificar
            p.mb-0 Compare inventarios y compruebe la transferencia mediante un resumen criptográfico cuando esté previsto. El recuento de archivos es un control complementario. 
          div(titulo="Paso 5")
            h5.mb-0 Respaldar
            p.mb-0 Conserve una copia independiente y compruebe que puede recuperarla. La sincronización por sí sola no garantiza un respaldo recuperable. 
          div(titulo="Paso 6")
            h5.mb-0 Habilitar el trabajo
            p.mb-0 Genere copias de procesamiento y registre las operaciones. Libere la tarjeta solo cuando las verificaciones y el respaldo estén completos y el responsable lo autorice. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/5.png", alt="")

    p.mb-4 Cuando se reciben registros procedentes de varias jornadas o equipos, conviene organizar la recepción por lotes. Un lote puede corresponder, por ejemplo, a una tarjeta de memoria asociada con un registrador y un periodo de despliegue. Esta agrupación permite controlar qué material ingresó, qué verificaciones se realizaron y qué archivos continúan pendientes. Los criterios utilizados para conformar cada lote deben quedar documentados y mantenerse durante su revisión. 

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/6.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Antes de iniciar el procesamiento, el responsable puede establecer una relación de pendientes que distinga los lotes recibidos, verificados y habilitados para trabajar. Si una tarjeta presenta archivos que no coinciden con la bitácora, esa novedad debe registrarse y consultarse antes de asignarles un evento de origen. La necesidad de avanzar con otros materiales no justifica resolver una procedencia dudosa mediante suposiciones. 

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-9
        .bg-grad-sec-cont.p-4.py-3.rounded-4.mb-3
          p.mb-0 Por ejemplo, si se reciben tres tarjetas y una de ellas carece de identificación del sitio, es posible continuar con los lotes cuya documentación está completa, siempre que permanezcan separados. La tarjeta pendiente conserva su identificación provisional y la observación correspondiente hasta aclarar su procedencia. Así, la organización de la recepción facilita distribuir el trabajo y evita que una inconsistencia se propague al conjunto de registros. 
        .row.justify-content-center.align-items-center.mb-4.mb-lg-0
          .col-lg-1.d-none.d-xl-block
            figure
              img(src='@/assets/curso/tema1/8.png', alt='')
          .col-lg-11
            p.mb-0 Un resumen criptográfico o hash, por ejemplo SHA-256, representa digitalmente el contenido de un archivo. Si el valor calculado después de copiar coincide con un valor de referencia confiable, aporta evidencia de que los #[em bytes] comparados no cambiaron. Esta comprobación no valida la especie, la fecha ni la calidad sonora del registro (National Institute of Standards and Technology [NIST], 2015). 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/7.png", alt="")
    
    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4.py-3
            p.mb-0(data-aos="fade-up") La codificación del proyecto debe ser consistente, documentada y compatible con los sistemas utilizados. Por ejemplo, PRJ01_S03_R02_20261112T054000_O001 identifica un proyecto, sitio, registrador, fecha y hora declaradas y un consecutivo. Es un ejemplo didáctico, no un formato institucional obligatorio. La zona horaria debe quedar explícita en los metadatos. 
        .col-lg-5
          figure
            img(src='@/assets/curso/tema1/9.png', alt='')

    .row.justify-content-center.mb-4
      .col-lg-10
        p.mb-0 Una transferencia termina cuando se ha comprobado su resultado y puede recuperarse el original. A partir de ese punto es posible evaluar la calidad del contenido sin poner en riesgo la evidencia recibida. 
 
    .row.justify-content-center.align-items-center.z-2
      .col-lg-10.col-xl-8
        .bg-audio.rounded-4.p-4.py-3
          .row.align-items-center.justify-content-center
            .col-sm-8.col-lg-8
              p.mb-4 Antes de iniciar la edición, consulte el pódcast «El original no se reemplaza». Después, identifique qué evidencias utilizaría para verificar una descarga y cómo mantendría el vínculo entre el original y sus derivados.  
              TarjetaAudio.mb-3(
                texto="El original no se reemplaza"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = true")
            .col-8.col-sm-4
              figure
                img.imgw-250.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")

    separador
    #t_1_3.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.3 Criterios de calidad

    img(data-aos="fade-up", src="@/assets/curso/tema1/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 La revisión de calidad comprende dimensiones diferentes. La integridad digital se refiere a la conservación de los #[em bytes]; la calidad acústica, a las condiciones de la señal; y la integridad documental, a la suficiencia y coherencia de la información asociada. Ninguna de ellas sustituye a las demás. 
    
    p.mb-4 Use los criterios de la colección y del estudio para decidir la aptitud de un registro. Una señal enmascarada puede no servir para cierta medición y conservar utilidad para otro propósito. La ausencia de información requiere búsqueda y documentación; no autoriza a completarla mediante suposiciones. 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 2.
      span Controles de calidad e integridad
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Dimensión
            th(colspan="2") Comprobación
            th(colspan="2") Acción ante una inconsistencia
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Digital]
            td(colspan="2") El archivo se copia y corresponde con el inventario y la referencia de integridad. 
            td(colspan="2") Aísle la copia dudosa, conserve evidencias y repita la transferencia desde una fuente verificada. 
          tr(style="background-color: #FFFFFF")
            td #[strong Lectura]
            td(colspan="2") El archivo abre, presenta duración coherente y permite consultar sus canales. 
            td(colspan="2") Revise el formato con herramientas compatibles; no cambie solo la extensión. 
          tr(style="background-color: #FFFFFF")
            td #[strong Acústica]
            td(colspan="2") La señal de interés puede distinguirse y no presenta alteraciones incompatibles con el análisis. 
            td(colspan="2") Documente saturación, ruido, interrupciones o solapamientos y evalúe la aptitud para el uso previsto. 
          tr(style="background-color: #FFFFFF")
            td #[strong Documental]
            td(colspan="2") Identificadores, fechas, lugares y equipos coinciden entre archivos y bitácoras. 
            td(colspan="2") Corrija la relación y vuelva a validar los tiempos y canales afectados. 
          tr(style="background-color: #FFFFFF")
            td #[strong Taxonómica]
            td(colspan="2") La identificación tiene evidencia y un nivel de precisión justificable. 
            td(colspan="2") Solicite revisión o mantenga un nivel taxonómico más amplio con su incertidumbre. 
          tr(style="background-color: #FFFFFF")
            td #[strong Relacional]
            td(colspan="2") Los cortes, anotaciones y metadatos se vinculan con el archivo y la versión correctos. 
            td(colspan="2") Corrija la relación y vuelva a validar los tiempos y canales afectados. 

    p.mb-4 Revise las decisiones de control de calidad. Estas categorías organizan el ejercicio y deben adaptarse al procedimiento institucional. 

    .row.justify-content-center.align-items-stretch.mb-lg-5
      .col-10.col-sm-5.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-3.h-100(@mouseover="mostrarIndicador = false")
          .indicador--hover(v-if="mostrarIndicador")
          .tarjetas-up__content__image: img(src='@/assets/curso/tema1/11.png')
          div
            h5.mb-2 Apto para el uso previsto
            p.mb-5.mb-lg-0 Los controles establecidos se cumplen. Registre quién revisó el contenido y qué versión fue evaluada. 
      .col-10.col-sm-5.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-3.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema1/12.png')
          div
            h5.mb-2 Requiere corrección documental
            p.mb-5.mb-lg-0 Existe una inconsistencia que puede resolverse con evidencia. Corrija el dato en una nueva versión y conserve el historial. 
      .col-10.col-sm-5.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-3.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema1/13.png')
          div
            h5.mb-2 Uso limitado
            p.mb-5.mb-sm-0 El registro conserva información útil, pero una condición restringe determinados análisis. Documente esa limitación de forma visible. 
      .col-10.col-sm-5.col-lg-4.col-xl-3.mb-4.mb-xl-0
        .tarjetas-up__content.p-3.h-100
          .tarjetas-up__content__image: img(src='@/assets/curso/tema1/14.png')
          div
            h5.mb-2 No apto para el uso previsto
            p.mb-5.mb-sm-0 La falla impide la finalidad evaluada. Informe la causa y conserve el original según la política de retención; no lo elimine automáticamente. 

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-9
        p Una incidencia es una situación que requiere revisión porque afecta o puede afectar el procesamiento de un registro. Puede relacionarse con un archivo que no abre, una diferencia entre inventarios, una anotación desplazada o una fecha incompatible con la información de campo. Registrar la incidencia permite separar la observación inicial de la explicación que posteriormente se compruebe. 
        .bg-grad-sec-cont.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img(src='@/assets/curso/tema1/16.png', alt='')
            .col-lg-11
              p.mb-0 El reporte debe describir qué se encontró, en qué archivo o registro ocurrió, cómo se detectó y qué evidencia está disponible. También debe identificar al responsable del seguimiento y la acción pendiente. Expresiones como «archivo malo» o «datos incorrectos» resultan insuficientes porque no permiten reproducir la revisión. Es más útil indicar, por ejemplo, que «el archivo abre en el programa utilizado, pero su duración no coincide con la registrada en el inventario de recepción». 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema1/15.png", alt="")

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img(src='@/assets/curso/tema1/17.svg', alt='', data-aos="fade-down-right")
      .col-lg-11
        p.mb-0 La incidencia se cierra cuando existe evidencia de su resolución o cuando se documenta una limitación que no pudo corregirse. Si una nueva copia resuelve el problema, deben conservarse la relación con la transferencia anterior y el resultado de la comprobación. Si la causa sigue sin determinarse, el estado permanece pendiente. Este seguimiento permite reconocer problemas recurrentes y orientar ajustes en la recepción, la documentación o el procesamiento. 

    p.mb-0 El control de calidad produce decisiones justificadas y registradas. Su propósito es informar las posibilidades y límites de uso de cada espécimen, sin ocultar fallas ni perder evidencia. 

    separador
    #t_1_4.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.4 Técnicas de identificación de señales

    .bloque-texto-g.color-acento-botones.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/18.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La identificación de señales combina escucha, visualización y comparación. Primero localice el evento y distíngalo del fondo; después describa sus atributos. Detectar un sonido no equivale a identificar la especie que lo produjo. Si trabaja con ultrasonidos, la reproducción audible requiere un procedimiento documentado y no sustituye el análisis del archivo a su tasa original. 

    p.mb-4 Explore las técnicas y relacione cada una con la evidencia que aporta. 

    .bg-slider.p-4.p-xl-5.rounded-4.mb-5
      SlyderA(tipo="b").p-4.bg-white.rounded-4.py-5
        .row.justify-content-center.align-items-center
          .col-lg-5
            h4 Escucha contextual 
            p Reconozca secuencias, repeticiones y fuentes superpuestas. Compare con referencias documentadas y considere la localidad, el hábitat y las especies plausibles. 
            p.mb-4.mb-lg-0 Identifique patrones de vocalización, duración, ritmo y posibles interferencias ambientales. 
          .col-lg-6
            figure
              img(src='@/assets/curso/tema1/19.png')          
        .row.justify-content-center.align-items-center
          .col-lg-5
            h4 Oscilograma 
            p Examine amplitud y tiempo para ubicar eventos, silencios e interrupciones. No interprete el gráfico como una identificación taxonómica por sí mismo. 
            p.mb-4.mb-lg-0 Analice la duración, intensidad y separación entre eventos sonoros. 
          .col-lg-6
            figure
              img(src='@/assets/curso/tema1/20.png')          
        .row.justify-content-center.align-items-center
          .col-lg-5
            h4 Espectrograma 
            p Examine frecuencia y tiempo, con una escala de intensidad representada por color. Registre escala, ventana y otros ajustes relevantes para comparar mediciones. 
            p.mb-4.mb-lg-0 Identifique frecuencias dominantes, armónicos y patrones característicos de cada vocalización. 
          .col-lg-6
            figure
              img(src='@/assets/curso/tema1/21.png')          
        .row.justify-content-center.align-items-center
          .col-lg-5
            h4 Detección asistida 
            p Utilice detectores para localizar posibles eventos y revise los resultados. Una coincidencia automática requiere validación y puede contener falsos positivos y omisiones. 
            p.mb-4.mb-lg-0 Contraste las detecciones con grabaciones de referencia y valide manualmente cada resultado. 
          .col-lg-6
            figure
              img(src='@/assets/curso/tema1/22.png')    
    
    .row.justify-content-center.align-items-center.mb-4
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/23.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        .row.justify-content-center.align-items-center.mb-3
          .col-lg-1.d-none.d-xl-block
            figure
              img(src='@/assets/curso/tema1/24.svg', alt='')
          .col-xl-11
            p.mb-0 Raven Pro permite visualizar señales, delimitar selecciones y exportar tablas de texto con medidas y anotaciones. Registre el archivo, el canal, los tiempos y los límites de frecuencia de cada selección; conserve las unidades y la configuración del análisis. Los resultados dependen de los parámetros y del segmento evaluado (Cornell Lab of Ornithology, s. f.-c). 
        .bg-primario-p5.p-4.py-3.rounded-4.mb-3
          p.mb-0 En plataformas como Arbimon, la comparación de patrones busca sonidos similares a una referencia. Su resultado es una detección candidata, no una confirmación taxonómica independiente. Revise casos positivos y una muestra de los segmentos no detectados según el diseño de validación del estudio; documente sus criterios (Rainforest Connection, s. f.). 
        p.mb-0 Cuando varias personas anotan grabaciones de un mismo proyecto, necesitan acuerdos que permitan interpretar sus decisiones de manera consistente. Estos acuerdos pueden precisar qué se considera una unidad de anotación, cómo se delimitan los eventos y qué etiquetas se utilizan para sonidos superpuestos o de identificación incierta. Una unidad podría corresponder a una nota, una secuencia o un episodio completo, según el objetivo del estudio; por ello, debe definirse antes de iniciar la revisión del conjunto. 

    .bg-grad-sec-cont.p-4.py-3.rounded-4.mb-3
      .row.justify-content-center.align-items-center.mb-3
        .col-lg-1.d-none.d-lg-block
          figure
            img(src='@/assets/curso/tema1/25.png', alt='')
        .col-lg-11
          p.mb-0 Como ejercicio de preparación, dos integrantes pueden analizar de forma independiente un pequeño grupo de archivos. Posteriormente comparan las selecciones y revisan las diferencias. Una persona puede haber delimitado cada nota por separado y otra haber seleccionado toda la secuencia. Esta diferencia no demuestra por sí sola que una de las anotaciones sea incorrecta: primero debe comprobarse cuál unidad exige el procedimiento. 

    p Los acuerdos resultantes deben acompañarse de ejemplos que muestren casos claros y situaciones difíciles. Cuando una regla cambia, corresponde identificar la nueva versión y determinar si las anotaciones anteriores requieren revisión. Este ejercicio permite detectar interpretaciones distintas antes de procesar grandes cantidades de audio y facilita que el equipo aplique criterios compartidos sin ocultar los casos que continúan siendo ambiguos. 
    p.mb-0 La comparación entre métodos permite sustentar las anotaciones y reconocer los casos que requieren revisión experta. Conserve esa evidencia junto con el resultado de la identificación. 

    separador
    #t_1_5.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.5 Tipos de sistemas de información de biodiversidad

    img(data-aos="fade-up", src="@/assets/curso/tema1/26.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 Los sistemas de información cumplen funciones complementarias. Un catálogo institucional administra registros curatoriales; un portal de biodiversidad facilita el descubrimiento de datos; y una plataforma de audio permite consultar o analizar recursos sonoros. Publicar un registro en un portal no equivale a depositar y preservar todos sus archivos. 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 3.
      span Sistemas y servicios para la información acústica
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Sistema o servicio 
            th(colspan="2") Función principal 
            th(colspan="2") Uso dentro del proceso 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Catálogo o base de la colección]
            td(colspan="2") Administrar identificadores, documentación, estados y relaciones curatoriales. 
            td(colspan="2") Consultar el estado de incorporación y localizar los archivos bajo custodia. 
          tr(style="background-color: #FFFFFF")
            td #[strong SiB Colombia]
            td(colspan="2") Facilitar la publicación y consulta de datos de biodiversidad del país. 
            td(colspan="2") Compartir registros estructurados mediante los procedimientos de la red. 
          tr(style="background-color: #FFFFFF")
            td #[strong GBIF]
            td(colspan="2") Facilitar el acceso global a datos de biodiversidad publicados por organizaciones. 
            td(colspan="2") Consultar registros y conjuntos de datos, con sus fuentes y condiciones de uso. 
          tr(style="background-color: #FFFFFF")
            td #[strong Macaulay Library]
            td(colspan="2") Archivar recursos multimedia de historia natural y su documentación. 
            td(colspan="2") Consultar referencias y atender sus instrucciones particulares de aporte y preparación. 
          tr(style="background-color: #FFFFFF")
            td #[strong Arbimon]
            td(colspan="2") Organizar y analizar grabaciones para estudios ecoacústicos. 
            td(colspan="2") Explorar registros y validar detecciones; mantener además la política de preservación del proyecto. 

    .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/27.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 Seleccione el sistema según la tarea y conserve el identificador de origen al intercambiar información. SiB Colombia y GBIF permiten descubrir datos, mientras la colección o el repositorio definido por el proyecto mantiene las responsabilidades de custodia que le correspondan (SiB Colombia, s. f.-a; GBIF Secretariat, s. f.). 

    p.mb-4 La interoperabilidad depende de vínculos estables y datos documentados. Antes de migrar información, verifique qué conserva cada sistema y qué elementos requieren un almacenamiento complementario. 

    .bg-secundario-s10.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Un registro puede circular entre el catálogo de una colección, una plataforma de análisis y un portal de consulta. Durante ese recorrido, cada sistema puede asignar identificadores o mantener versiones propias de la información. Para realizar correcciones de manera controlada, el proyecto necesita reconocer dónde se conserva el registro principal, qué copias fueron compartidas y quién puede actualizar cada una. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema1/28.png', alt='')

    .row.justify-content-center.align-items-center
      .col-lg-6
        p.mb-4.mb-lg-0 Considere un caso en el que se corrige la localidad de una grabación después de contrastar la bitácora de campo. La actualización del archivo local no modifica necesariamente los datos que ya se encuentran publicados. El responsable debe identificar los destinos que recibieron la información anterior, consultar sus mecanismos de actualización y registrar las acciones realizadas. El seguimiento continúa hasta conocer qué versiones fueron corregidas y cuáles permanecen pendientes. 
      .col-lg-6
        .bg-grad-sec-cont.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block
              figure
                img(src='@/assets/curso/tema1/29.png', alt='')
            .col-lg-11
              p.mb-0 Una relación de distribución puede incluir el identificador local, el sistema de destino, el identificador asignado allí, la versión enviada y la fecha de actualización. Su propósito es facilitar el seguimiento de los intercambios. Esta práctica permite responder a consultas posteriores y evita que diferentes usuarios encuentren datos contradictorios sin una explicación sobre el cambio realizado.  

    separador
    #t_1_6.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.6 Protocolos de codificación taxonómica

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/30.svg", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 La codificación relaciona archivos y registros, mientras la identificación taxonómica propone el organismo que emitió la señal. Mantenga estas funciones separadas: un identificador estable no debe depender exclusivamente del nombre científico, porque una determinación puede revisarse. 
    
    p.mb-4 Revise los elementos que hacen consistente una codificación y aplíquelos al proyecto. 

    .row.justify-content-center.align-items-stretch.mb-4
      .col-sm-6.col-lg-5.col-xl-3.mb-4
        .tarjeta.bg-primario-p5.p-4.pt-5.h-100
          .row.justify-content-center.mb-3
            .col-6
              img.imgw-100(src='@/assets/curso/tema1/31.png' alt='')
          h5.mb-2.text-center Identificador estable
          p.mb-0.text-center Asigne un código único al registro o recurso según el sistema institucional. Evite reutilizarlo para otro evento o archivo. 
      .col-sm-6.col-lg-5.col-xl-3.mb-4
        .tarjeta.bg-primario-p5.p-4.pt-5.h-100
          .row.justify-content-center.mb-3
            .col-6
              img.imgw-100(src='@/assets/curso/tema1/32.png' alt='')
          h5.mb-2.text-center Vocabulario documentado
          p.mb-0.text-center Defina las abreviaturas de tipo de señal, estado de revisión y otros atributos en un diccionario. No asuma que los códigos locales son universales. 
      .col-sm-6.col-lg-5.col-xl-3.mb-4.mb-sm-0
        .tarjeta.bg-primario-p5.p-4.pt-5.h-100
          .row.justify-content-center.mb-3
            .col-6
              img.imgw-100(src='@/assets/curso/tema1/33.png' alt='')
          h5.mb-2.text-center Relación con la taxonomía
          p.mb-0.text-center Registre el nombre propuesto y su identificador taxonómico en campos específicos. Mantenga el nombre originalmente informado y la determinación revisada cuando corresponda. 
      .col-sm-6.col-lg-5.col-xl-3
        .tarjeta.bg-primario-p5.p-4.pt-5.h-100
          .row.justify-content-center.mb-3
            .col-6
              img.imgw-100(src='@/assets/curso/tema1/34.png' alt='')
          h5.mb-2.text-center Control de cambios
          p.mb-0.text-center Conserve el código estable al actualizar una identificación. Registre responsable, fecha, evidencia y razón del cambio. 

    .row.justify-content-center.mb-4
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p Si un protocolo utiliza abreviaturas del género y del epíteto para una etiqueta de anotación, conserve la regla y su versión. Esa abreviatura puede producir coincidencias entre nombres y no reemplaza el identificador del registro. Darwin Core aporta términos para los datos taxonómicos; no impone un código universal de seis letras para los archivos (TDWG, s. f.-b). 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 4.
      span Ejemplo didáctico de vinculación y versiones
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Elemento 
            th(colspan="2") Ejemplo 
            th(colspan="2") Relación documentada 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Original]
            td(colspan="2") PRJ01_O001.wav 
            td(colspan="2") Captura de origen, inventariada y conservada. 
          tr(style="background-color: #FFFFFF")
            td #[strong Corte]
            td(colspan="2") PRJ01_O001_C01_v01.wav 
            td(colspan="2") Procede de O001, canal 1, intervalo documentado en la bitácora. 
          tr(style="background-color: #FFFFFF")
            td #[strong Anotaciones]
            td(colspan="2") PRJ01_O001_C01_v01.selections.txt 
            td(colspan="2") Describe selecciones del corte C01 versión 01. 
          tr(style="background-color: #FFFFFF")
            td #[strong Metadatos]
            td(colspan="2") PRJ01_registros_v01.csv 
            td(colspan="2") Contiene el vínculo entre evento, original, corte y determinación. 

    .row.justify-content-center
      .col-lg-10
        .bg-grad-sec-cont.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block
              figure
                img.imgw-30(src='@/assets/curso/tema1/29.png', alt='')
            .col-lg-11
              p.mb-0 La coherencia de la codificación facilita el intercambio y las correcciones futuras. Antes de renombrar o exportar, compruebe que los vínculos y las referencias de las anotaciones permanezcan vigentes. 

    separador
    #t_1_7.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 1.7 Protocolos de incorporación y acceso

    p La incorporación es la aceptación de un registro por parte de la colección según sus criterios. El acceso define quién puede consultar o reutilizar la información y bajo qué condiciones. Son decisiones relacionadas, pero distintas; un registro aceptado puede contener datos de acceso restringido. 

    p.mb-4 Seleccione cada etapa para reconocer su documentación y sus responsables. 

    .row.justify-content-center
      .col-sm-6.col-lg-5.col-xl-3.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/35.png", alt="alt")
          .crd_hover_txt--body.p-4
            h4.mb-3.text-center Preparación de entrega 
            p.mb-0 Consulte el protocolo vigente de la colección. Organice archivos, anotaciones, metadatos, manifiesto y evidencia del control de calidad. 
      .col-sm-6.col-lg-5.col-xl-3.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/36.png", alt="alt")
          .crd_hover_txt--body.p-4
            h4.mb-3.text-center Revisión curatorial
            p.mb-0 La colección revisa la correspondencia entre contenido y documentación. Atienda observaciones con versiones identificadas y sin sobrescribir los originales. 
      .col-sm-6.col-lg-5.col-xl-3.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/37.png", alt="alt")
          .crd_hover_txt--body.p-4
            h4.mb-3.text-center Aceptación e identificación
            p.mb-0 Conserve la constancia de recepción o aceptación y el identificador asignado. Actualice la relación entre códigos del proyecto y códigos curatoriales. 
      .col-sm-6.col-lg-5.col-xl-3.mb-4
        .crd_hover_txt(data-aos="flip-left").tarjeta
          .crd_hover_txt--img
            figure
              img(src="@/assets/curso/tema1/38.png", alt="alt")
          .crd_hover_txt--body.p-4
            h4.mb-3.text-center Acceso y uso
            p.mb-0 Aplique la licencia y las restricciones autorizadas. Proporcione una forma de citar el recurso e indique cómo solicitar información no pública cuando corresponda. 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema1/39.svg", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p El estado del trámite debe permanecer explícito: preparado, enviado, en revisión, aceptado o pendiente de ajustes, según el procedimiento de la colección. La entrega de una carpeta no demuestra por sí sola la incorporación definitiva. 
        .bg-grad-sec-cont.p-4.py-3.rounded-4
          p.mb-0 El procesamiento se completa cuando el registro conserva su evidencia, cumple los criterios acordados y tiene un estado documental verificable. La siguiente etapa aborda las políticas y los estándares que permiten gestionar esa información de manera consistente. 

    .bloque-texto-g.color-acento-botones.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema1/40.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La gestión de un espécimen de audio requiere conservar la relación entre la grabación, sus anotaciones y los metadatos que explican su origen. La descarga verificada, la codificación consistente y la identificación sustentada de las señales permiten organizar registros que puedan consultarse y revisarse posteriormente. En este proceso, el aprendiz debe reconocer las limitaciones de cada archivo, documentar las intervenciones y diferenciar los estados de preparación, revisión y aceptación por parte de la colección. Estas prácticas mantienen la trazabilidad del registro y proporcionan una base para su procesamiento, preservación y uso científico. 





















      

</template>

<script>
export default {
  name: 'Tema1',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
