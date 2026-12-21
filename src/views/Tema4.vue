<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 4
      h1 Archivos de audio
    img(data-aos="fade-up", src="@/assets/curso/tema4/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 Los archivos de audio almacenan la señal digital mediante una combinación de formato, codificación y parámetros técnicos. Reconocer estas características permite seleccionar productos de trabajo y entrega sin confundir una conversión con una mejora de la captura. Este capítulo aborda los formatos y las comprobaciones necesarias para conservar la información. 
    
    separador
    
    #t_4_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.1 Formatos estandarizados

    .bloque-texto-g.bloque-texto-g--inverso.color-acento-botones.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/2.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La extensión orienta sobre el archivo, pero no basta para verificar su codificación. WAV es un contenedor que puede alojar diferentes tipos de audio; para un flujo sin compresión debe comprobarse la codificación PCM correspondiente. Broadcast WAVE añade posibilidades de metadatos, y su uso debe acordarse con la colección (Library of Congress, 2024). 

    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img(src='@/assets/curso/tema4/3.png', alt='')
      .col-lg-11
        p.mb-0 La compresión sin pérdida y la compresión con pérdida son distintas. FLAC comprime sin descartar las muestras del audio compatible; MP3 y AAC suelen emplearse para reducir tamaño mediante pérdida de información. Conserve el original y consulte qué formatos acepta la colección antes de convertir o entregar (Xiph.Org Foundation, s. f.). 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 7.
      span Formatos y productos del trabajo con audio
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Formato o producto 
            th(colspan="2") Característica 
            th(colspan="2") Criterio de uso 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong WAV con PCM]
            td(colspan="2") Audio sin compresión en un contenedor ampliamente utilizado. 
            td(colspan="2") Verifique codificación, tasa, profundidad y canales; no se base solo en la extensión. 
          tr(style="background-color: #FFFFFF")
            td #[strong Broadcast WAVE]
            td(colspan="2") Variante de WAVE que admite metadatos adicionales. 
            td(colspan="2") Use los campos y requisitos que el repositorio pueda conservar y consultar. 
          tr(style="background-color: #FFFFFF")
            td #[strong FLAC]
            td(colspan="2") Compresión de audio sin pérdida. 
            td(colspan="2") Considere compatibilidad, metadatos y aceptación por la colección. 
          tr(style="background-color: #FFFFFF")
            td #[strong MP3 o AAC con pérdida]
            td(colspan="2") Audio reducido mediante descarte de información. 
            td(colspan="2") Puede servir para determinados accesos o difusión autorizada; no reemplaza el original científico. 
          tr(style="background-color: #FFFFFF")
            td #[strong Proyecto del editor]
            td(colspan="2") Conserva una sesión de trabajo y sus operaciones según el programa. 
            td(colspan="2") Guárdelo cuando sea necesario y exporte además el audio requerido; no lo confunda con el archivo de entrega. 
          tr(style="background-color: #FFFFFF")
            td #[strong Tabla de anotaciones TXT o datos CSV]
            td(colspan="2") Información estructurada, no audio. 
            td(colspan="2") Compruebe separadores, codificación de texto, unidades y relación con la versión del sonido.  

    .bg-secundario-s10.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema4/4.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") El procesamiento por lotes permite aplicar una operación a varios archivos, pero requiere comprobar previamente que sus efectos sean los esperados. Antes de ejecutarlo sobre un conjunto completo, se debe precisar el propósito de la transformación, los archivos que participarán y las características que deben conservarse. Las opciones seleccionadas en el programa deben corresponder con esa decisión y quedar registradas para facilitar su revisión. 

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-9
        .bg-grad-sec-cont.p-4.rounded-4.py-3.mb-3
          p.mb-0 La prueba inicial puede realizarse con copias de archivos que representen las variaciones presentes en el conjunto, como diferentes duraciones o números de canales. Después se comparan las entradas y las salidas para comprobar lectura, duración, disposición de canales y correspondencia de nombres. Cuando existan anotaciones vinculadas, también se revisa que la operación no haya modificado las referencias necesarias para interpretarlas. 
        .row.justify-content-center.align-items-center.mb-4.mb-lg-0
          .col-lg-1.d-none.d-xl-block
            figure
              img(src='@/assets/curso/tema4/6.svg', alt='')
          .col-xl-11
            p.mb-0 Si la prueba muestra un resultado inesperado, se detiene la aplicación general y se revisa la configuración. Por ejemplo, una exportación que produce un solo canal cuando debían conservarse dos requiere aclarar la causa antes de continuar. Una vez aprobado el procedimiento, se identifica el lote procesado y se registra su resultado. Esta preparación reduce la posibilidad de repetir una configuración inadecuada en numerosos archivos. 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema4/5.png", alt="")

    p.mb-4.z-2 Convertir un archivo con pérdida a WAV no recupera el contenido descartado. Del mismo modo, aumentar la tasa o la profundidad de bits de una grabación existente no recrea información que el equipo no capturó. Documente cualquier cambio y su propósito; conserve la resolución nativa cuando no exista una razón metodológica para transformarla. 

    .row.justify-content-center.z-2
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 El formato de entrega debe elegirse por sus propiedades y por los requisitos de preservación y acceso. Mantener el archivo original y documentar las conversiones permite valorar qué información conserva cada producto. 

    .fullwidth-bg.fullwidth-bg--1
    separador
    #t_4_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 4.2 Características técnicas
    
    p.mb-4.z-2 Compare los parámetros técnicos y compruebe qué propiedad describe cada uno. 

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-sm-6.col-lg-3.d-none.d-xl-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema4/7.png", alt="")
      .col-xl-9
        TabsA.bg-primario-p20.z-2.tabs-wide
          .tarjeta.bg-primario-p10.p-4(titulo="Tasa de muestreo")
            div.p-4
              p.mb-0 Indica las muestras tomadas por segundo. Su mitad corresponde al límite de Nyquist; las frecuencias de interés deben quedar por debajo de ese límite y dentro de la respuesta del sistema de captura. 
          .tarjeta.bg-primario-p10.p-4(titulo="Profundidad de bits")
            div.p-4
              p.mb-0 Describe la representación de amplitud. Una profundidad mayor en una copia no repara la saturación ni aumenta la información capturada originalmente. 
          .tarjeta.bg-primario-p10.p-4(titulo="Canales")
            div.p-4
              p.mb-0 Compruebe cuántos canales hay y qué corresponde a cada uno. No mezcle o elimine canales sin evaluar su función y documentar el procedimiento. 
          .tarjeta.bg-primario-p10.p-4(titulo="Duración y tamaño")
            div.p-4
              p.mb-0 Contraste duración, canales y parámetros con el tamaño esperado. Una discrepancia es una señal para revisar, no una prueba aislada de corrupción. 

    .bg-grad-sec-cont.p-4.py-3.rounded-4.mb-4.z-2
      .row.justify-content-center.align-items-center
        .col-lg-1.d-none.d-lg-block
          figure
            img(src='@/assets/curso/tema4/8.png', alt='')
        .col-lg-11
          p.mb-0 En PCM sin compresión, el tamaño de los datos de audio se estima multiplicando tasa de muestreo, profundidad de bits, número de canales y duración, y dividiendo entre ocho. El resultado se expresa en bytes; el archivo completo incluye además cabeceras y metadatos (Audacity Team, s. f.-a). 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 8.
      span Ejemplo de estimación del almacenamiento PCM
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Parámetros del ejemplo 
            th Cálculo 
            th Datos de audio estimados 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong 48.000 Hz, 24 bits, mono, 60 s]
            td 48.000 x 24 x 1 x 60 ÷ 8 
            td 8.640.000 bytes, equivalentes a 8,64 MB decimales. 
          tr(style="background-color: #FFFFFF")
            td #[strong 48.000 Hz, 24 bits, estéreo, 60 s]
            td 48.000 x 24 x 2 x 60 ÷ 8 
            td 17.280.000 bytes, equivalentes a 17,28 MB decimales. 

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La normalización modifica el nivel del audio de acuerdo con un objetivo; no elimina automáticamente el ruido ni equivale a calibrar una medición de presión sonora. Documente el valor aplicado y el archivo de entrada. Si el estudio necesita comparar amplitudes originales, mantenga una copia sin esa transformación (Audacity Team, s. f.-c). 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema4/9.png', alt='')

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-5
        p.mb-lg-0 Los filtros y la reducción de ruido pueden alterar el contenido que se pretende medir. Evalúe la necesidad de cada operación y compárela con el original. Las recomendaciones de preparación para archivos científicos favorecen intervenciones limitadas y documentadas; los requisitos de una colección no deben generalizarse a todas (Cornell Lab of Ornithology, s. f.-b; Audacity Team, s. f.-b). 
      .col-lg-7
        .bg-grad-sec-cont.p-4.rounded-4.py-3
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block.p-0
              figure
                img(src='@/assets/curso/tema4/10.png', alt='')
            .col-lg-11
              p.mb-0 Una tabla de selecciones conserva tiempos relativos al archivo al que fue aplicada. Si cambia la duración, el inicio o la disposición de canales, revise y regenere las relaciones afectadas. Registre nombre y versión del programa, parámetros, responsable y fecha del procesamiento. 

    p.mb-4.z-2 La comprobación técnica permite reconocer lo que conserva cada archivo y justificar sus transformaciones. Su resultado debe quedar unido a las anotaciones y los metadatos para sostener la trazabilidad del procesamiento. 

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-4
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema4/11.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 El manejo de archivos de audio exige comprender cómo el formato, la codificación, la tasa de muestreo, la profundidad de bits y los canales condicionan la representación y el almacenamiento de la señal. Esta comprensión permite seleccionar productos de trabajo y entrega acordes con el propósito del análisis y los requisitos de la colección. 

    .row.justify-content-center.align-items-center.z-2
      .col-lg-1.d-none.d-lg-block
        figure
          img(src='@/assets/curso/tema4/12.png', alt='')
      .col-lg-11
        p.mb-0 Toda transformación debe realizarse sobre copias, justificarse y quedar documentada, conservando el vínculo con el original y con sus anotaciones. La revisión de los archivos exportados permite comprobar que puedan abrirse e interpretarse y que mantengan las características previstas, sin atribuir a una conversión información que no fue capturada. 

</template>

<script>
export default {
  name: 'Tema4',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
