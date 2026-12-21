export default {
  global: {
    Name: 'Principios de procesamiento e integridad de audio de registros biológicos',
    Description:
      'Este componente desarrolla procedimientos para recibir, organizar, procesar y verificar registros acústicos de biodiversidad. Aborda la identificación de señales, la información taxonómica, los estándares de metadatos y las características de los archivos de audio. Integra la conservación de originales, la documentación de cambios y los controles de calidad e integridad necesarios para preparar la preservación e incorporación de especímenes de audio a colecciones biológicas.',
    imagenBannerPrincipal: '@/assets/curso/portada/banner-principal.png',
    fondoBannerPrincipal: '@/assets/curso/portada/fondo-banner-principal.png',
  },
  menuPrincipal: {
    menu: [
      {
        nombreRuta: 'inicio',
        icono: 'fas fa-home',
        titulo: 'Volver al inicio',
      },
      {
        nombreRuta: 'introduccion',
        icono: 'fas fa-info-circle',
        titulo: 'Introducción',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema1',
        numero: '1',
        titulo: 'Espécimen de audio',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '1.1',
            titulo: 'Características',
            hash: 't_1_1',
          },
          {
            numero: '1.2',
            titulo: 'Protocolos de descarga, estructuración y codificación',
            hash: 't_1_2',
          },
          {
            numero: '1.3',
            titulo: 'Criterios de calidad',
            hash: 't_1_3',
          },
          {
            numero: '1.4',
            titulo: 'Técnicas de identificación de señales',
            hash: 't_1_4',
          },
          {
            numero: '1.5',
            titulo: 'Tipos de sistemas de información de biodiversidad',
            hash: 't_1_5',
          },
          {
            numero: '1.6',
            titulo: 'Protocolos de codificación taxonómica',
            hash: 't_1_6',
          },
          {
            numero: '1.7',
            titulo: 'Protocolos de incorporación y acceso',
            hash: 't_1_7',
          },
        ],
      },

      {
        nombreRuta: 'tema2',
        numero: '2',
        titulo: 'Información de colecciones biológicas',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '2.1',
            titulo: 'Derechos y restricciones',
            hash: 't_2_1',
          },
          {
            numero: '2.2',
            titulo: 'Estándares de información',
            hash: 't_2_2',
          },
        ],
      },
      {
        nombreRuta: 'tema3',
        numero: '3',
        titulo: 'Información taxonómica de especímenes de audio',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'tema4',
        numero: '4',
        titulo: 'Archivos de audio',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '4.1',
            titulo: 'Formatos estandarizados',
            hash: 't_4_1',
          },
          {
            numero: '4.2',
            titulo: 'Características técnicas',
            hash: 't_4_2',
          },
        ],
      },
      {
        nombreRuta: 'tema5',
        numero: '5',
        titulo: 'Preservación e incorporación de especímenes de audio',
        desarrolloContenidos: true,
        subMenu: [
          {
            numero: '5.1',
            titulo: 'Estructuras de almacenamiento',
            hash: 't_5_1',
          },
          {
            numero: '5.2',
            titulo: 'Documentación y criterios de incorporación',
            hash: 't_5_2',
          },
        ],
      },
    ],
    subMenu: [
      {
        icono: 'fas fa-sitemap',
        titulo: 'Síntesis',
        nombreRuta: 'sintesis',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'actividad',
        icono: 'far fa-question-circle',
        titulo: 'Actividad didáctica',
        desarrolloContenidos: true,
      },
      {
        nombreRuta: 'glosario',
        icono: 'fas fa-sort-alpha-down',
        titulo: 'Glosario',
      },
      {
        icono: 'fas fa-book',
        titulo: 'Referencias bibliográficas',
        nombreRuta: 'referencias',
      },
      {
        icono: 'fas fa-file-pdf',
        titulo: 'Descargar PDF',
        download: 'downloads/222120_CF06_CFA.pdf',
      },
      {
        icono: 'fas fa-download',
        titulo: 'Descargar material',
        download: 'downloads/material.zip',
      },
      {
        icono: 'far fa-registered',
        titulo: 'Créditos',
        nombreRuta: 'creditos',
      },
    ],
  },
  glosario: [
    {
      termino: 'Anotación acústica',
      significado:
        'Delimitación o descripción de una señal dentro de un archivo, asociada a un intervalo, canal y otros atributos.',
    },
    {
      termino: '<em>Audiovisual Core</em>',
      significado:
        'Estándar para describir recursos multimedia de biodiversidad y sus colecciones.',
    },
    {
      termino: 'Bitácora de procesamiento',
      significado:
        'Registro de operaciones, parámetros, archivos de entrada y salida, versiones y responsables.',
    },
    {
      termino: 'Canal',
      significado:
        'Secuencia de muestras de audio dentro de un archivo; su función debe documentarse.',
    },
    {
      termino: 'Codificación',
      significado:
        'Forma de representar los datos de audio o regla documental para identificar recursos, según el contexto.',
    },
    {
      termino: 'Copia de respaldo',
      significado:
        'Copia gestionada para recuperar información ante pérdida o alteración. Su recuperación debe comprobarse.',
    },
    {
      termino: 'Corte de audio',
      significado:
        'Segmento derivado de una grabación cuya relación con el original debe conservarse.',
    },
    {
      termino: '<em>Darwin Core</em>',
      significado:
        'Estándar de términos para organizar y compartir información de biodiversidad.',
    },
    {
      termino: 'Detección candidata',
      significado:
        'Resultado que señala la posible presencia de un evento y requiere la validación definida por el estudio.',
    },
    {
      termino: 'Espectrograma',
      significado:
        'Representación de frecuencia y tiempo que expresa la intensidad mediante una escala visual.',
    },
    {
      termino: 'Formato contenedor',
      significado:
        'Estructura que organiza el contenido de un archivo y puede admitir diferentes codificaciones.',
    },
    {
      termino: 'Identificador',
      significado:
        'Código o referencia que distingue un registro o recurso dentro del sistema definido.',
    },
    {
      termino: 'Incorporación',
      significado:
        'Aceptación e ingreso de un registro a una colección mediante su procedimiento curatorial.',
    },
    {
      termino: 'Integridad digital',
      significado:
        'Conservación verificable del contenido digital respecto de una referencia.',
    },
    {
      termino: 'Manifiesto',
      significado:
        'Inventario que describe los archivos y relaciones de un paquete de entrega o preservación.',
    },
    {
      termino: 'Metadatos',
      significado:
        'Información que describe el recurso, su contexto, sus responsables y las condiciones de obtención o uso.',
    },
    {
      termino: 'Original',
      significado:
        'Archivo de captura conservado como evidencia de origen del procesamiento.',
    },
    {
      termino: 'PCM',
      significado:
        'Codificación de audio mediante muestras digitales de amplitud; en el flujo descrito se verifica su forma sin compresión.',
    },
    {
      termino: 'Preservación digital',
      significado:
        'Gestión para mantener información íntegra, disponible y comprensible a lo largo del tiempo.',
    },
    {
      termino: 'Resumen criptográfico',
      significado:
        'Valor calculado sobre el contenido de un archivo para apoyar la detección de cambios al compararlo con una referencia.',
    },
    {
      termino: 'Trazabilidad',
      significado:
        'Posibilidad de reconstruir el origen, las relaciones, las operaciones y el destino de un registro.',
    },
    {
      termino: 'Versión',
      significado:
        'Estado identificado de un recurso o conjunto de datos en un momento del proceso.',
    },
  ],
  referencias: [
    {
      referencia:
        'Astorga, F., Rodrigues, A., & Waller, J. (2024). <em>Sensitive species data generalization: Exploring risks, benefits and best practices</em>. GBIF Secretariat.',
      link: 'https://doi.org/10.35035/doc-yr9g-nx02',
    },
    {
      referencia:
        'Audacity Team. (s. f.-a). <em>Digital audio fundamentals</em>. Audacity Manual.',
      link: 'https://manual.audacityteam.org/man/digital_audio.html',
    },
    {
      referencia:
        'Audacity Team. (s. f.-b). <em>Noise reduction</em>. Audacity Manual.',
      link: 'https://manual.audacityteam.org/man/noise_reduction.html',
    },
    {
      referencia:
        'Audacity Team. (s. f.-c). <em>Normalize</em>. Audacity Manual.',
      link: 'https://manual.audacityteam.org/man/normalize.html',
    },
    {
      referencia:
        'Biodiversity Information Standards (TDWG). (s. f.-a). <em>Audiovisual Core</em>.',
      link: 'https://ac.tdwg.org/',
    },
    {
      referencia:
        'Biodiversity Information Standards (TDWG). (s. f.-b). <em>Darwin Core quick reference guide</em>.',
      link: 'https://dwc.tdwg.org/terms/',
    },
    {
      referencia:
        'Cornell Lab of Ornithology. (s. f.-a). <em>Manage files and data</em>. Macaulay Library.',
      link: 'https://www.macaulaylibrary.org/manage-files-data/',
    },
    {
      referencia:
        'Cornell Lab of Ornithology. (s. f.-b). <em>Preparing sound recordings for upload to eBird and the Macaulay Library</em>. eBird Help Center.',
      link: 'https://support.ebird.org/en/support/solutions/articles/48001064341-audio-preparation-and-upload-guidelines',
    },
    {
      referencia: 'Cornell Lab of Ornithology. (s. f.-c). <em>Raven Pro</em>.',
      link: 'https://www.ravensoundsoftware.com/software/raven-pro/',
    },
    {
      referencia:
        'GBIF Secretariat. (s. f.). <em>Data quality requirements: Occurrence datasets</em>.',
      link: 'https://www.gbif.org/data-quality-requirements-occurrences',
    },
    {
      referencia:
        'Library of Congress. (2024, 23 de abril). <em>WAVE audio file format with LPCM audio</em>. Sustainability of Digital Formats.',
      link: 'https://wwws.loc.gov/preservation/digital/formats/fdd/fdd000002.shtml',
    },
    {
      referencia:
        'National Digital Stewardship Alliance. (s. f.). <em>Levels of digital preservation</em>.',
      link: 'https://www.ndsa.org/publications/levels-of-digital-preservation/',
    },
    {
      referencia:
        'National Institute of Standards and Technology. (2015). <em>Secure hash standard (SHS)</em> (FIPS PUB 180-4).',
      link: 'https://doi.org/10.6028/NIST.FIPS.180-4',
    },
    {
      referencia:
        'Rainforest Connection. (s. f.). <em>What is pattern matching?</em> Arbimon Support.',
      link: 'https://www.arbimon.org/support/arbimon/analyze/pattern-matching/what-is-pattern-matching/',
    },
    {
      referencia: 'SiB Colombia. (s. f.-a). Biodiversidad para todos.',
      link: 'https://biodiversidad.co/',
    },
    {
      referencia:
        'SiB Colombia. (s. f.-b). Política para la publicación de datos e información.',
      link: 'https://biodiversidad.co/terminos-y-condiciones/politica-de-publicacion',
    },
    {
      referencia: 'Xiph.Org Foundation. (s. f.). <em>FLAC documentation</em>.',
      link: 'https://xiph.org/flac/documentation.html',
    },
  ],
  creditos: [
    {
      titulo: 'ECOSISTEMA DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Claudia Johanna Gómez Pérez',
          cargo:
            'Profesional G06. Responsable Ecosistema Virtual de Recursos Educativos Digitales',
          centro: 'Centro Agroturístico - Regional Santander',
        },
        {
          nombre: 'Miguel de Jesús Paredes Maestre ',
          cargo: 'Responsable de línea de producción',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'CONTENIDO INSTRUCCIONAL',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nombre responsable',
          cargo: 'Nombre del rol',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'María Fernanda Morales Angulo',
          cargo: 'Evaluadora instruccional',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'DISEÑO Y DESARROLLO DE RECURSOS EDUCATIVOS DIGITALES',
      autores: [
        {
          nombre: 'Nombre responsable',
          cargo: 'Diseñador de contenidos',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Fabio Fonseca Arguelles',
          cargo: 'Desarrollador <i>full stack</i>',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Alexander Rafael Acosta Bedoya',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Nelson Iván Vera Briceño',
          cargo: 'Animador y productor audiovisual',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
    {
      titulo: 'VALIDACIÓN RECURSO EDUCATIVO DIGITAL',
      autores: [
        {
          nombre: 'Luz Karime Amaya Cabra',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Karine Isabel Ospino Fritz',
          cargo: 'Evaluadora de contenidos inclusivos y accesibles',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Laura Daniela Burgos Rueda',
          cargo: 'Validadora y vinculadora de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
        {
          nombre: 'Luis',
          cargo: 'Validador y vinculador de recursos educativos digitales',
          centro: 'Centro de Comercio y Servicios - Regional Atlántico',
        },
      ],
    },
  ],
  creditosAdicionales: {
    imagenes:
      'Fotografías y vectores tomados de <a href="https://www.freepik.es/" target="_blank">www.freepik.es</a>, <a href="https://www.shutterstock.com/" target="_blank">www.shutterstock.com</a>, <a href="https://unsplash.com/" target="_blank">unsplash.com </a>y <a href="https://www.flaticon.com/" target="_blank">www.flaticon.com</a>',
    creativeCommons:
      'Licencia creative commons CC BY-NC-SA<br><a href="https://creativecommons.org/licenses/by-nc-sa/2.0/" target="_blank">ver licencia</a>',
  },
}
