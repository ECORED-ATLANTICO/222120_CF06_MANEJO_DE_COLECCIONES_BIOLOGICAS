<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 5
      h1 Preservación e incorporación de especímenes de audio

    .bloque-texto-g.color-terciario.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema5/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La preservación digital busca mantener los archivos disponibles, íntegros y comprensibles a lo largo del tiempo. La incorporación añade la revisión curatorial y la aceptación por una colección. Este capítulo integra almacenamiento, verificación y documentación para preparar una entrega que pueda consultarse y recuperarse. 

    separador
    #t_5_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.1 Estructuras de almacenamiento

    p.mb-4 Organice los archivos de modo que originales, productos de trabajo y versiones de entrega no se confundan. La estructura de carpetas facilita la gestión cotidiana, pero no sustituye los identificadores ni el inventario. Documente sus reglas para que otra persona pueda localizar y comprender los componentes del registro. 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 9.
      span Ejemplo didáctico de estructura de almacenamiento
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Carpeta  
            th(colspan="2") Contenido  
            th(colspan="2") Control asociado 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong 01_originales]
            td(colspan="2") Copias verificadas de las capturas recibidas. 
            td(colspan="2") Acceso de escritura restringido y comprobaciones de integridad. 
          tr(style="background-color: #FFFFFF")
            td #[strong 02_procesamiento]
            td(colspan="2") Copias, proyectos y derivados de trabajo. 
            td(colspan="2") Identificador del original y bitácora de operaciones. 
          tr(style="background-color: #FFFFFF")
            td #[strong 03_anotaciones]
            td(colspan="2") Tablas de selecciones y etiquetas. 
            td(colspan="2") Archivo, canal, versión y unidades de referencia. 
          tr(style="background-color: #FFFFFF")
            td #[strong 04_metadatos]
            td(colspan="2") Registros, diccionario y equivalencias de códigos. 
            td(colspan="2") Validación de campos y control de versiones. 
          tr(style="background-color: #FFFFFF")
            td #[strong 05_entrega]
            td(colspan="2") Paquete preparado para revisión de la colección. 
            td(colspan="2") Manifiesto, criterios de revisión y estado de envío. 
          tr(style="background-color: #FFFFFF")
            td #[strong 06_control]
            td(colspan="2") Inventarios, resúmenes criptográficos e informes. 
            td(colspan="2") Fechas, responsables, resultados y acciones tomadas. 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema5/2.svg", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p Mantenga copias independientes y distribuya los riesgos de pérdida según la política institucional. Defina quién puede escribir, modificar o borrar, y pruebe la recuperación. Una copia que nunca se ha verificado puede fallar cuando se necesite; una sincronización puede propagar un borrado o un cambio no deseado (National Digital Stewardship Alliance [NDSA], s. f.). 
        p.mb-0 Distinga las funciones de cada conjunto de archivos antes de preparar una copia o una entrega. 

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-xl-9
        TabsA.bg-primario-p20.z-2.tabs-wide
          .tarjeta.bg-primario-p10.p-4(titulo="Originales bajo custodia")
            div.p-4
              p.mb-0 Conservan la captura recibida y su inventario. Mantenga controles que prevengan la sobrescritura y documenten cualquier intervención autorizada. 
          .tarjeta.bg-primario-p10.p-4(titulo="Derivados de trabajo")
            div.p-4
              p.mb-0 Responden a una tarea definida. Identifique la versión, el original de procedencia, el intervalo, el canal y las operaciones que los produjeron. 
          .tarjeta.bg-primario-p10.p-4(titulo="Versiones de entrega o acceso")
            div.p-4
              p.mb-0 Se preparan para un destinatario y una finalidad. Mantenga el manifiesto y la relación con los archivos bajo custodia, junto con las condiciones de uso. 
        p.mb-4.mb-lg-0 Un manifiesto es un inventario del paquete. Puede incluir identificador, ruta relativa, función del archivo, tamaño, relación con el original y resumen criptográfico. Guárdelo junto con la documentación de entrega y conserve una copia de control fuera del paquete cuando el procedimiento lo establezca. 
      .col-sm-6.col-lg-3.d-none.d-xl-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema5/3.png", alt="")

    .row.justify-content-center.align-items-center.z-2
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema5/4.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        .bg-grad-sec-cont.p-4.py-3.rounded-4.mb-3
          p.mb-0 La revisión periódica debe considerar archivos, soportes, permisos de acceso y disponibilidad de programas para interpretar la información. Cuando se migre un formato o almacenamiento, documente la decisión, verifique el resultado y mantenga la procedencia. Los niveles de preservación de NDSA ofrecen una referencia para evaluar estas capacidades (NDSA, s. f.). 
        p.mb-0 Una estructura útil permite localizar, comprobar y recuperar los registros. Antes de cerrar el trabajo, asegúrese de que esa posibilidad está demostrada y no depende únicamente de que los nombres de las carpetas parezcan ordenados. 

    .fullwidth-bg.fullwidth-bg--1
    separador
    #t_5_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 5.2 Documentación y criterios de incorporación
      
    img.z-2(data-aos="fade-up", src="@/assets/curso/tema5/5.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow.mb-3
          p.mb-0 La preparación del paquete debe partir del protocolo actualizado de la colección. Defina qué archivos se entregan, cómo se identifican, qué campos son requeridos y cómo se registra la aceptación. La matriz siguiente orienta una revisión previa y debe ajustarse a los criterios del destinatario. 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 10.
      span Lista de verificación previa a la incorporación
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Aspecto   
            th(colspan="2") Evidencia esperada  
            th(colspan="2") Decisión si falta o no coincide 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Identificación del paquete]
            td(colspan="2") Proyecto, responsable, versión y manifiesto. 
            td(colspan="2") Completar y verificar con la fuente del proyecto. 
          tr(style="background-color: #FFFFFF")
            td #[strong Archivos]
            td(colspan="2") Audio legible y parámetros compatibles con lo solicitado. 
            td(colspan="2") Revisar codificación o preparar un derivado documentado. 
          tr(style="background-color: #FFFFFF")
            td #[strong Integridad digital]
            td(colspan="2") Inventario y comparación con resúmenes de referencia. 
            td(colspan="2") Investigar diferencias y volver a verificar la transferencia. 
          tr(style="background-color: #FFFFFF")
            td #[strong Anotaciones]
            td(colspan="2") Correspondencia con archivo, canal y versión. 
            td(colspan="2") Corregir las relaciones o repetir la anotación afectada. 
          tr(style="background-color: #FFFFFF")
            td #[strong Metadatos]
            td(colspan="2") Campos completos y coherentes; faltantes explícitos. 
            td(colspan="2") Recuperar evidencia o documentar la limitación. 
          tr(style="background-color: #FFFFFF")
            td #[strong Taxonomía]
            td(colspan="2") Determinación, responsable, fecha y evidencia. 
            td(colspan="2") Solicitar revisión o mantener la incertidumbre declarada. 
          tr(style="background-color: #FFFFFF")
            td #[strong Uso y acceso]
            td(colspan="2") Créditos, licencia y restricciones revisadas. 
            td(colspan="2") Resolver las condiciones antes de publicar. 
          tr(style="background-color: #FFFFFF")
            td #[strong Recepción y aceptación]
            td(colspan="2") Constancia y estado curatorial, con identificador si se asignó. 
            td(colspan="2") Conservar el trámite como pendiente y atender observaciones. 

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") Las observaciones de la colección receptora deben convertirse en acciones que puedan verificarse. Para atenderlas, conviene identificar qué registro está involucrado, qué se solicita revisar y qué evidencia permitiría resolver la observación. Algunas solicitudes requieren corregir una relación entre archivos; otras pueden exigir consultar información de campo o solicitar una revisión taxonómica. El responsable debe distinguir estas tareas antes de preparar una nueva versión. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema5/6.png', alt='')

    .row.justify-content-center.align-items-center.mb-4
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema5/7.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p Cada respuesta debe explicar la acción realizada y señalar dónde puede comprobarse. Si se corrigió un identificador, corresponde indicar los registros y archivos afectados. Si la información solicitada no pudo recuperarse, debe describirse la búsqueda efectuada y mantener explícita la limitación. Una respuesta como «corregido» resulta insuficiente cuando no permite reconocer qué cambió o cuál versión contiene el ajuste. 
        .bg-grad-sec-cont.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img(src='@/assets/curso/tema5/8.png', alt='')
            .col-lg-11
              p.mb-0 Antes de reenviar, se revisa que las correcciones no hayan generado nuevas inconsistencias. También debe identificarse con claridad si la entrega reemplaza un paquete anterior o si contiene únicamente los elementos solicitados, según lo acordado con la colección. Conservar la relación entre observación, respuesta y evidencia permite dar seguimiento al proceso y facilita que la revisión curatorial continúe sobre una versión reconocible y documentada. 

    p.mb-4 Aplique la revisión final y conserve la evidencia de cada decisión. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        LineaTiempoE.color-primario
          div(titulo="Paso 1")
            h5.mb-0 Reunir
            p.mb-0 Integre audio, anotaciones, metadatos, bitácora y manifiesto de la versión que enviará. 
          div(titulo="Paso 2")
            h5.mb-0 Contrastar
            p.mb-0 Compruebe integridad, lectura, relaciones y coherencia documental. Revise una muestra del contenido según el plan de calidad. 
          div(titulo="Paso 3")
            h5.mb-0 Resolver
            p.mb-0 Corrija con evidencia lo que sea recuperable. Documente las limitaciones y consulte los casos que excedan su responsabilidad. 
          div(titulo="Paso 4")
            h5.mb-0 Entregar
            p.mb-0 Utilice el canal definido por la colección y conserve el inventario enviado, la fecha y el comprobante. 
          div(titulo="Paso 5")
            h5.mb-0 Cerrar o dar seguimiento
            p.mb-0 Registre aceptación, identificadores y observaciones pendientes. Una modificación posterior genera una versión y una nueva verificación. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema5/9.png", alt="")

    .row.justify-content-center.align-items-center.z-2.mb-5
      .col-lg-10.col-xl-8
        .bg-audio.rounded-4.p-4.py-3
          .row.align-items-center.justify-content-center
            .col-sm-8.col-lg-8
              p.mb-4 Para reconocer qué demuestra cada control, consulte el pódcast «Un archivo intacto no cuenta toda la historia». Después, explique qué revisaría además del hash antes de proponer la incorporación de un registro.   
              TarjetaAudio.mb-3(
                texto="Un archivo intacto no cuenta toda la historia"
                tiempo
                :audio="require_src('@/assets/curso/podcast/podcast1.mp3')"
                @audio-hover="mostrarIndicadorTarjetaAudio = true")
            .col-8.col-sm-4
              figure
                img.imgw-250.mb-4.mb-sm-0(src="@/assets/curso/common/mic.png", alt="")

    .bloque-texto-g.bloque-texto-g--inverso.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema5/10.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La incorporación requiere una revisión del conjunto y una aceptación documentada. Mantener separados los estados de entrega, revisión, aceptación y publicación permite conocer el avance real del trámite y conservar las responsabilidades de cada participante. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema5/11.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        p El procesamiento y la verificación de especímenes de audio integran decisiones técnicas, documentales y curatoriales. Conservar originales, registrar cambios, reconocer incertidumbres y comprobar la recuperación permite al aprendiz apoyar una gestión responsable de las colecciones y mantener evidencia útil para la investigación y la conservación de la biodiversidad. 
        .bg-grad-sec-cont.p-4.py-3.rounded-4
          p.mb-0 La preservación y la incorporación de especímenes de audio requieren mantener un conjunto organizado de archivos, metadatos y evidencias de verificación. Las estructuras de almacenamiento, las copias independientes y las pruebas de recuperación permiten comprobar que la información continúe disponible, mientras que la documentación de entrega facilita su revisión curatorial. El aprendiz debe atender las observaciones, registrar el estado del trámite y conservar las constancias e identificadores asignados por la colección. Este seguimiento permite distinguir una entrega realizada de una incorporación aceptada y establece las condiciones para que los registros puedan localizarse, comprenderse y utilizarse a lo largo del tiempo. 
    
    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema5/12.svg", alt="" data-aos="zoom-in-down")
      .col-lg-11
        p.mb-0 El desarrollo de este componente permite integrar el procesamiento, la documentación y la verificación de especímenes de audio como responsabilidades complementarias. Conservar los originales, identificar señales con evidencia, aplicar estándares de información y comprobar las condiciones de almacenamiento son prácticas que sostienen la trazabilidad del trabajo.  

    .row.justify-content-center.mb-4
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 Su aplicación requiere rigor técnico, reconocimiento de las incertidumbres y comunicación con los responsables de la colección. A partir de estos aprendizajes, el aprendiz cuenta con criterios para apoyar la preparación e incorporación de registros acústicos, documentar decisiones y reconocer situaciones que requieren revisión especializada, contribuyendo a la conservación y al uso científico de la información sobre biodiversidad. 


</template>

<script>
export default {
  name: 'Tema5',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
