<template lang="pug">
.curso-main-container.pb-3
  BannerInterno(icono="fas fa-sitemap" titulo="Síntesis")
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5

    img(data-aos="fade-up", src="@/assets/curso/sintesis/1.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0 El componente formativo Principios de procesamiento e integridad de audio de registros biológicos integra la recepción, organización y verificación de grabaciones, anotaciones y metadatos. La identificación de señales y su documentación taxonómica permiten reconocer el contenido del registro y sus límites de interpretación. Estos procedimientos conservan la relación entre la captura original, los productos derivados y la evidencia utilizada para describirlos. 

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        p La gestión de la información articula las políticas de uso, los estándares de biodiversidad y los requisitos de la colección. La revisión de identificadores, nombres científicos, fechas, localidades y condiciones de acceso facilita el intercambio y la consulta. El reconocimiento de formatos, codificaciones y parámetros técnicos orienta un procesamiento documentado que conserva los originales y evita atribuir a una conversión información que no fue capturada. 
        .bg-grad-sec-cont.p-4.py-3.rounded-4
          .row.justify-content-center.align-items-center
            .col-1.d-none.d-lg-block.p-0
              figure
                img(data-aos="fade-down-right", src="@/assets/curso/sintesis/3.png", alt="")
            .col-11
              p.mb-0 La preservación y la incorporación requieren estructuras de almacenamiento, copias verificadas y documentación que permita recuperar y comprender los archivos. Los controles de integridad digital se complementan con la revisión acústica, taxonómica y documental. La entrega y aceptación registradas fortalecen la trazabilidad y permiten al aprendiz apoyar la conservación y el uso científico de los especímenes de audio. 
      .col-sm-6.col-lg-3.d-none.d-lg-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/sintesis/2.png", alt="")
    
    .row.justify-content-center
      .col-12
        figure
          img.mb-5(src="@/assets/curso/sintesis.svg", alt="El componente formativo Principios de procesamiento e integridad de audio de registros biológicos integra la descarga, la identificación de señales, la gestión de metadatos y la revisión de formatos. La preservación y el control de calidad e integridad permiten incorporar registros trazables a las colecciones biológicas.")
      .col-auto
        a.anexo.mb-5(:href="obtenerLink('/downloads/Sintesis.pdf')" target="_blank")
          .anexo__icono
            img(src="@/assets/bullets/icono-pdf.svg")
          .anexo__texto
            p Anexo. Síntesis

</template>

<script>
export default {
  name: 'Sintesis',
  data: () => ({
    // variables de vue
  }),
  mounted() {
    this.$nextTick(() => {
      this.$aosRefresh()
    })
  },
  updated() {
    this.$aosRefresh()
  },
}
</script>

<style lang="sass"></style>
