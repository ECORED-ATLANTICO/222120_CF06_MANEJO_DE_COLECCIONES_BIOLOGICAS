<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 3
      h1 Información taxonómica de especímenes de audio

    .bg-secundario-s10.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema3/1.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La información taxonómica expresa a qué organismo se atribuye una señal y qué evidencia sustenta esa atribución. Su calidad depende de reconocer los límites de la grabación, consultar referencias pertinentes y documentar las revisiones. Este capítulo orienta una identificación verificable, sin convertir una hipótesis en una certeza no demostrada. 

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-9
        p Escuche y examine el evento en su contexto. Considere estructura temporal, frecuencia, secuencia y condiciones de captura. Compare con registros de referencia que cuenten con procedencia e identificación revisables. La presencia de una especie en el área aporta contexto, pero no demuestra por sí sola que produjo el sonido. 
        .bg-grad-sec-cont.p-4.rounded-4.py-3.mb-3
          p.mb-0 Cuando la evidencia no permita llegar a especie, conserve un nivel más amplio, como género o familia, o el estado no determinado definido por el proyecto. Por ejemplo, registrar un género con identificación pendiente es preferible a asignar una especie solo para completar una columna. No interprete la falta de detección en un archivo como ausencia de la especie en todo el sitio. 
        p.mb-4.mb-lg-0 Siga la ruta para documentar una identificación y reconocer cuándo necesita apoyo. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/2.png", alt="")

    .row.justify-content-center.align-items-center.mb-4
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema3/3.png", alt="" data-aos="zoom-in-down")
      .col-lg-7
        LineaTiempoD.color-secundario
          div(numero="A" titulo="Localizar")
            p.mb-0 Delimite la señal y registre el archivo, canal e intervalo. Separe la fuente de interés de otros sonidos cuando sea posible. 
          div(numero="B" titulo="Describir")
            p.mb-0 Anote atributos observables y las condiciones que limitan su interpretación. Evite usar como evidencia una edición no documentada. 
          div(numero="C" titulo="Comparar")
            p.mb-0 Consulte referencias pertinentes y registre su identificador o enlace, fuente taxonómica y fecha de consulta. 
          div(numero="D" titulo="Determinar")
            p.mb-0 Asigne solo el nivel sustentado. Si persisten dudas, solicite revisión y conserve la incertidumbre. 
          div(numero="E" titulo="Revisar y versionar")
            p.mb-0 Registre responsable, fecha y fundamento de la determinación. Si cambia, preserve el historial y los identificadores del registro. 

    .row.justify-content-center.mb-4
      .col-lg-10
        .cajon.color-acento-contenido.p-4
          p.mb-0 La información debe permitir distinguir la etiqueta utilizada en una selección, el nombre informado inicialmente y la determinación validada. Los términos de identificación y taxonomía del estándar ayudan a mantener estas relaciones y a explicar revisiones posteriores (TDWG, s. f.-b). 

    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 6.
      span Evidencias y decisiones de identificación
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Situación
            th Decisión documental
            th Evidencia que se conserva
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong Señal compatible con una referencia y revisión concluida]
            td Registrar la determinación y su responsable. 
            td Selección, referencia comparada, fecha y notas de revisión. 
          tr(style="background-color: #FFFFFF")
            td #[strong Coincidencia automática sin revisión suficiente]
            td Mantener la detección como candidata. 
            td Modelo o método, versión, configuración y resultado por revisar. 
          tr(style="background-color: #FFFFFF")
            td #[strong Dos fuentes superpuestas]
            td Explicitar la dificultad y delimitar lo que pueda atribuirse. 
            td Intervalos, frecuencias y observaciones sobre el solapamiento. 
          tr(style="background-color: #FFFFFF")
            td #[strong Identificación no resuelta]
            td Usar el nivel o estado de incertidumbre previsto. 
            td Datos disponibles y acciones de revisión pendientes. 
          tr(style="background-color: #FFFFFF")
            td #[strong Cambio del nombre o de la determinación]
            td Actualizar una versión y conservar la anterior. 
            td Nombre original, nuevo resultado, motivo, responsable y fecha. 

    .bloque-texto-g.color-acento-contenido.p-3.p-sm-4.p-md-5.mb-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema3/4.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La revisión taxonómica puede producir cambios de distinta naturaleza. En algunos casos, el organismo al que se atribuye la señal continúa siendo el mismo, pero se actualiza el nombre utilizado de acuerdo con la fuente taxonómica adoptada. En otros, una nueva evaluación de la evidencia modifica la identificación del emisor. Distinguir ambas situaciones permite explicar qué cambió y cuál fue el fundamento de la decisión. 
    
    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        .bg-grad-sec-cont.p-4.rounded-4.py-3.mb-3
          p.mb-0 En el primer caso, el registro debe conservar el nombre previamente utilizado y la referencia que sustenta su actualización. En el segundo, es necesario documentar la nueva interpretación de la señal, las referencias comparadas y la persona responsable de la revisión. El cambio no debe presentarse únicamente como una sustitución de texto, porque puede afectar búsquedas, agrupaciones y resultados derivados de los registros.
        p.mb-lg-0 Si una identificación anterior fue utilizada en un análisis o compartida con otra institución, corresponde revisar qué productos necesitan actualizarse. El identificador del registro permite mantener la continuidad de su historia, aunque cambie la determinación. Cuando las fuentes consultadas presentan tratamientos diferentes, el proyecto debe indicar cuál utiliza y conservar la observación pertinente. Esto facilita comprender las decisiones sin presentar una diferencia entre fuentes como si fuera, necesariamente, un error en la grabación.
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema3/5.png", alt="")
    

 



























      

</template>

<script>
export default {
  name: 'Tema3',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
