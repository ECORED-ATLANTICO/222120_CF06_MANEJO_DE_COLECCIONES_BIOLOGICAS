<template lang="pug">
.curso-main-container.introduccion
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
  
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span
          i.fas.fa-info
      h1 Introducción
    
    .bg-botones.z-2.mb-4(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/intro.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La captura de sonidos permite documentar la biodiversidad, pero su utilidad científica depende del procesamiento y la información que se conserva después de la grabación. Un registro debe mantener su relación con el lugar, el momento, el equipo y la evidencia de identificación, así como con los cambios que se apliquen al archivo. Por ello, el trabajo de laboratorio exige controles técnicos y documentales que permitan reconstruir su historia.
    
    .row.justify-content-center.align-items-center
      .col-lg-5
        p.mb-4.mb-lg-0 Este componente continúa el alistamiento y la recolección abordados en el contenido anterior. Se concentra en la recepción de archivos, la identificación de señales, la gestión de anotaciones y metadatos, y la revisión de formatos y parámetros. El aprendiz encontrará procedimientos y casos para distinguir integridad digital, calidad acústica, coherencia documental e identificación taxonómica. 
      .col-lg-7
        .bg-grad-sec-cont.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-sm-4.col-lg-1.d-none.d-lg-block.p-0
              figure
                img.imgw-60(src='@/assets/curso/intro-2.png', alt='')
            .col-lg-11
              p.mb-0 El propósito es apoyar el procesamiento de audio y verificar la integridad de los especímenes según los requerimientos metodológicos, de calidad y de almacenamiento. La conservación de originales, la documentación de operaciones, la revisión de incertidumbres y el seguimiento de la incorporación fortalecen la trazabilidad y el uso responsable de las colecciones de sonidos. 



</template>

<script>
export default {
  name: 'Introduccion',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
