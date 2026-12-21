<template lang="pug">
.curso-main-container.pb-3
  BannerInterno
  .container.tarjeta.tarjeta--blanca.p-4.p-md-5.mb-5
    .titulo-principal.color-acento-contenido
      .titulo-principal__numero
        span 2
      h1 Información de colecciones biológicas

    .bloque-texto-g.color-acento-botones.p-3.p-sm-4.p-md-5
      .bloque-texto-g__img(
        :style="{'background-image': `url(${require_src('@/assets/curso/tema2/1.png')})`}"
      )
      .bloque-texto-g__texto.p-4
        p.mb-0 La información de una colección reúne datos sobre los especímenes, su procedencia, sus responsables y las acciones curatoriales realizadas. Su gestión requiere reglas de uso y estructuras comunes que permitan consultar e intercambiar registros sin perder su contexto. Este capítulo presenta los criterios para documentar derechos, restricciones y estándares. 

    separador
    #t_2_1.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.1 Políticas de uso

    p Antes de usar o publicar un audio, revise las condiciones de la colección y del recurso. La posibilidad de escucharlo o descargarlo no implica permiso para cualquier reutilización. Registre autoría, titularidad declarada, licencia, forma de citación y condiciones particulares; consulte a la institución responsable cuando la información sea insuficiente. 

    p.mb-4.z-2 Consulte los aspectos de una política de uso antes de compartir un registro. 

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-xl-9
        TabsA.bg-primario-p20.z-2.tabs-wide
          .tarjeta.bg-primario-p10.p-4(titulo="Autoría y atribución")
            div.p-4
              p.mb-0 Conserve los créditos del sonidista y de los responsables de la documentación y determinación. Diferencie autoría, custodia y revisión. 
          .tarjeta.bg-primario-p10.p-4(titulo="Licencia y condiciones")
            div.p-4
              p.mb-0 Compruebe qué usos autoriza la licencia declarada y cómo debe citarse el recurso. La licencia de un conjunto de datos y la de sus archivos multimedia deben revisarse por separado. 
          .tarjeta.bg-primario-p10.p-4(titulo="Información sensible")
            div.p-4
              p.mb-0 Identifique datos cuya divulgación pueda generar un riesgo. Aplique la decisión institucional de restricción o generalización y conserve la versión íntegra bajo los controles definidos. 
          .tarjeta.bg-primario-p10.p-4(titulo="Versiones y solicitudes")
            div.p-4
              p.mb-0 Indique la versión consultada y el canal institucional para solicitudes o correcciones. No modifique de forma silenciosa registros publicados. 
      .col-sm-6.col-lg-3.d-none.d-xl-block
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/2.png", alt="")

    .bg-secundario-s10.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema2/3.png', alt='')
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La política de publicación del SiB Colombia establece condiciones para las organizaciones que comparten datos a través de sus plataformas. Revise la versión vigente y la licencia seleccionada antes de publicar; una política del portal no sustituye la verificación de los derechos sobre cada recurso (SiB Colombia, s. f.-b). 

    p Cuando se generalizan o reservan datos sensibles, documente qué información se modificó u omitió y por qué. La gestión debe ser proporcional al riesgo y permitir que el usuario conozca las limitaciones del dato compartido (Astorga et al., 2024). 
    p.mb-0 Una política de uso clara protege la trazabilidad y facilita una reutilización responsable. La decisión de compartir debe quedar acompañada de créditos, licencia, restricciones y versión de la información. 

    separador
    #t_2_2.titulo-segundo.color-acento-contenido(data-aos="flip-up")
      h2 2.2 Estándares de información

    .row.justify-content-center.align-items-center.mb-4.mb-lg-5.z-2
      .col-lg-9
        p Los estándares de información aportan términos comunes para describir registros de biodiversidad y recursos multimedia. Darwin Core estructura datos como eventos, localidades e identificaciones; Audiovisual Core permite describir recursos multimedia, entre ellos los sonoros. Ninguno debe confundirse con un formato de audio ni con una extensión de archivo (TDWG, s. f.-a, s. f.-b). 
        .bg-grad-sec-cont.p-4.rounded-4.py-3.mb-4.mb-lg-0
          p.mb-0 Los siguientes campos ilustran la relación entre el registro y su contexto. Deben adaptarse al perfil de publicación y al formato de migración de la colección; no constituyen una lista universal de campos obligatorios.
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/4.png", alt="")
    
    .titulo-sexto.color-acento-contenido.mb-4.z-2
      h5 Tabla 5.
      span Términos de información y propósito documental
    .tabla-a.color-acento-botones.tabla-a--text-left.mb-5.z-2
      table
        thead
          tr(style="background-color: #FFF5EB")
            th Término
            th Propósito
            th Revisión práctica 
        tbody
          tr(style="background-color: #FFFFFF")
            td #[strong #[em occurrenceID]]
            td Identificar un registro de presencia u ocurrencia. 
            td Mantenga unicidad y relación con el evento y sus evidencias. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em eventID]]
            td Vincular el evento y su fecha o intervalo. 
            td Compruebe coherencia con la bitácora y documente la zona horaria cuando exista hora. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em recordedBy]]
            td Identificar a quien registró la observación o el evento. 
            td Evite confundirlo con quien revisó la identificación. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em scientificName]]
            td Documentar el nombre científico asociado. 
            td Use el nivel taxonómico sustentado por la evidencia. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em identifiedBy]]
            td Documentar responsable y fecha de la determinación. 
            td Conserve la relación con la versión de la identificación. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em identificationQualifier]]
            td Expresar una calificación de la identificación. 
            td Aplique el vocabulario y las reglas definidos para el conjunto de datos. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em decimalLatitude, decimalLongitude y geodeticDatum]]
            td Describir la ubicación y su referencia. 
            td Compruebe signos, unidades y correspondencia con la localidad. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em coordinateUncertaintyInMeters]]
            td Documentar incertidumbre espacial. 
            td No use cero como sustituto de un valor desconocido. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em associatedMedia]]
            td Relacionar recursos multimedia. 
            td Compruebe que el identificador o enlace corresponda al recurso. 
          tr(style="background-color: #FFFFFF")
            td #[strong #[em informationWithheld y dataGeneralizations]]
            td Explicar información reservada o generalizada. 
            td No presente coordenadas generalizadas como precisión original. 

      
    img(data-aos="fade-up", src="@/assets/curso/tema2/5.png", alt="")
    .row.justify-content-center.z-2
      .col-lg-10.p-4(data-aos="fade-down")
        div.banner-text.shadow
          p.mb-0El diccionario del proyecto debe precisar el nombre de cada campo, su significado, unidad, vocabulario y regla de diligenciamiento. Diferencie desconocido, no determinado y no aplicable de acuerdo con el formato de destino. No use valores de relleno que parezcan observaciones reales. 

    .row.justify-content-center.align-items-center.mb-4
      .col-sm-6.col-lg-3
        figure
          img.mb-4.mb-lg-0(src="@/assets/curso/tema2/6.png", alt="" data-aos="zoom-in-down")
      .col-lg-9
        .bg-grad-sec-cont.p-4.rounded-4.py-3.mb-3
          p.mb-0 Audiovisual Core complementa la descripción del recurso al permitir documentar aspectos como su identificador, tipo, formato, acceso y derechos. Vincule la descripción del medio con el registro biológico correspondiente, sin asumir que una URL reemplaza el archivo bajo custodia (TDWG, s. f.-a). 
        p.mb-0 Antes de una migración, contraste las columnas locales con los términos del estándar, compruebe identificadores y valide los registros. La estandarización facilita el intercambio, pero no corrige por sí sola errores del contenido. 

    .bg-botones.mb-4.z-2(data-aos="fade-up")
      .row.justify-content-center.align-items-center
        .col-lg
          .p-4
            p.mb-0(data-aos="fade-up") La información de las colecciones biológicas adquiere valor cuando puede comprenderse, relacionarse e intercambiarse sin perder su contexto. Para lograrlo, es necesario aplicar estándares de información, verificar la coherencia de los campos y documentar las condiciones de uso de los recursos. El aprendiz debe comprobar identificadores, fechas, localidades, créditos y licencias, así como reconocer los datos que requieren restricciones de acceso. La revisión de estos elementos permite preparar registros consistentes y facilita su consulta y reutilización responsable. Además, favorece la continuidad del trabajo entre quienes generan, procesan, custodian y utilizan los especímenes de audio. 
        .col-lg-auto
          figure
            img(src='@/assets/curso/tema2/7.png', alt='')
    
    .row.justify-content-center.align-items-center.mb-4
      .col-lg-1.d-none.d-lg-block
        figure
          img(src='@/assets/curso/tema2/8.svg', alt='')
      .col-lg-11
        p.mb-0 Antes de transferir una tabla completa de metadatos, conviene realizar una prueba con pocos registros que representen distintas situaciones del conjunto. La selección puede incluir un registro completo, otro con información no determinada y uno con varios archivos de audio asociados. Esta prueba permite observar cómo interpreta el sistema receptor las columnas, los caracteres y las relaciones entre los datos. 

    .row.justify-content-center.align-items-center.mb-4.z-2
      .col-lg-9
        p La revisión debe comprobar que los valores conserven su significado después del intercambio. Por ejemplo, un código como «00027» debe mantener sus ceros iniciales cuando estos forman parte del identificador. También es necesario verificar que los nombres con tildes se visualicen correctamente y que las fechas, coordenadas y unidades se interpreten conforme a la estructura prevista. Si aparece una diferencia, debe identificarse en qué momento ocurrió: preparación de la tabla, exportación, apertura o importación. 
        .bg-grad-sec-cont.p-4.rounded-4.py-3.mb-3
          .row.justify-content-center.align-items-center
            .col-lg-1.d-none.d-lg-block
              figure
                img(src='@/assets/curso/tema2/10.png', alt='')
            .col-lg-11
              p.mb-0 Una vez corregidas las dificultades, se documentan las decisiones para repetir el procedimiento con el conjunto completo. La prueba debe conservar los archivos utilizados y el resultado observado. De esta manera, la revisión no se limita a comprobar que una tabla pueda abrirse, sino que examina si la información continúa siendo comprensible y si los registros mantienen sus vínculos después de pasar de un entorno a otro. 
      .col-sm-6.col-lg-3
        figure
          img(data-aos="fade-down-right", src="@/assets/curso/tema2/9.png", alt="")
    


























</template>

<script>
export default {
  name: 'Tema2',
  data: () => ({
    // variables de vue
  }),
}
</script>

<style lang="sass"></style>
