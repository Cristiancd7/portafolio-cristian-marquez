const categories = ['Todos', 'Fotografía', 'Audiovisual', 'Ilustración', 'Diseño web', 'Identidad', 'Social media', 'Campañas', 'Impresos'];
const projects = [
  {
    "title": "Web animada para Atlantia",
    "category": "Diseño web",
    "image": "atlantia",
    "description": "Una web de presentación para Atlantia Technologies que organiza su oferta tecnológica y utiliza animaciones para dar ritmo a la navegación."
  },
  {
    "title": "Campaña digital para INTEBIEN",
    "category": "Campañas",
    "image": "banners",
    "description": "Serie de banners para presentar programas técnicos y destacar la información que necesita un aspirante antes de inscribirse."
  },
  {
    "title": "Stand y roll up",
    "category": "Impresos",
    "image": "stand",
    "description": "Piezas de gran formato que llevan la identidad de INTEBIEN a espacios presenciales y facilitan la lectura de la oferta educativa."
  },
  {
    "title": "Volante publicitario",
    "category": "Impresos",
    "image": "volante",
    "description": "Diseño de un volante publicitario para distribución impresa."
  },
  {
    "title": "Valla publicitaria",
    "category": "Impresos",
    "image": "valla",
    "description": "Diseño de gran formato para comunicar una oferta educativa con una jerarquía clara a distancia."
  },
  {
    "title": "Portafolio institucional",
    "category": "Impresos",
    "image": "editorial",
    "description": "Diseño editorial para presentar la oferta y los servicios de un instituto técnico en una pieza de consulta institucional."
  },
  {
    "title": "Banners para instituto técnico",
    "category": "Diseño web",
    "image": "webeducativa",
    "description": "Piezas para comunicar la oferta académica en web."
  },
  {
    "title": "Manual de marca para INTEBIEN",
    "category": "Identidad",
    "image": "manual",
    "description": "Un manual para unificar la comunicación visual de INTEBIEN y mantener una identidad reconocible en piezas académicas e institucionales."
  },
  {
    "title": "Identidad para campaña política",
    "category": "Identidad",
    "image": "politica",
    "description": "Desarrollo gráfico de una marca para comunicación política."
  },
  {
    "title": "Diseños para universidad",
    "category": "Campañas",
    "image": "universidad",
    "description": "Selección de piezas gráficas para comunicación universitaria. La serie reúne formatos para difundir información académica e institucional."
  },
  {
    "title": "Diseño para fundación",
    "category": "Campañas",
    "image": "fundacion",
    "description": "Proyecto de comunicación visual para presentar el trabajo de una organización social y acercar su mensaje a la comunidad."
  },
  {
    "title": "Flyer para instituto técnico",
    "category": "Campañas",
    "image": "flyer",
    "description": "Pieza promocional para difusión educativa."
  },
  {
    "title": "Historias para universidad",
    "category": "Social media",
    "image": "247390109-0",
    "videos": []
  },
  {
    "title": "Flyer para universidad",
    "category": "Campañas",
    "image": "247390069-0",
    "videos": []
  },
  {
    "title": "Diseños para política",
    "category": "Campañas",
    "image": "247390045-0",
    "videos": []
  },
  {
    "title": "Fotos para XV",
    "category": "Fotografía",
    "image": "247390017-0",
    "videos": []
  },
  {
    "title": "Post para política",
    "category": "Social media",
    "image": "p247389929",
    "videos": []
  },
  {
    "title": "Flyer para instituto técnico",
    "category": "Campañas",
    "image": "p247389887",
    "videos": []
  },
  {
    "title": "Post e historias para corporación universitaria",
    "category": "Social media",
    "image": "p247389813",
    "videos": []
  },
  {
    "title": "Post de productos de tecnología",
    "category": "Social media",
    "image": "p239768437",
    "videos": []
  },
  {
    "title": "Promociones navideñas para PC",
    "category": "Campañas",
    "image": "p239766399",
    "videos": []
  },
  {
    "title": "Post de portátiles",
    "category": "Social media",
    "image": "p239768009",
    "videos": []
  },
  {
    "title": "Post de repuestos para PC",
    "category": "Social media",
    "image": "p239767603",
    "videos": []
  },
  {
    "title": "Flyers de servicio técnico",
    "category": "Campañas",
    "image": "p239765693",
    "videos": []
  },
  {
    "title": "Post de cargadores MacBook",
    "category": "Social media",
    "image": "239765463-0",
    "videos": []
  },
  {
    "title": "Diseño para bolso de portátil",
    "category": "Campañas",
    "image": "239765227-0",
    "videos": []
  },
  {
    "title": "Post de portátiles gamer",
    "category": "Social media",
    "image": "239764641-0",
    "videos": []
  },
  {
    "title": "Post de chasis gamer",
    "category": "Social media",
    "image": "239764045-0",
    "videos": []
  },
  {
    "title": "Videos para Novaventa",
    "category": "Audiovisual",
    "image": "p231159699",
    "videos": [
      "QoVprRpmXHK",
      "6KWgVb55NqK",
      "2zLipcuYUs4"
    ]
  },
  {
    "title": "Creación de contenido",
    "category": "Audiovisual",
    "image": "p231157895",
    "videos": [
      "-v-R9HQoBYL",
      "8ToPPMR6EEY",
      "Vn3faNEPUv7"
    ]
  },
  {
    "title": "Historias para empresa de distribución",
    "category": "Social media",
    "image": "p231157129",
    "videos": []
  },
  {
    "title": "Diseño para empresa de consultoría",
    "category": "Campañas",
    "image": "p231156421",
    "videos": []
  },
  {
    "title": "Publicidad para empresa de consultorías",
    "category": "Campañas",
    "image": "p231155717",
    "videos": []
  },
  {
    "title": "Fotos profesionales",
    "category": "Fotografía",
    "image": "p231158039",
    "videos": []
  },
  {
    "title": "Portafolio para empresa de seguridad electrónica",
    "category": "Impresos",
    "image": "p231155437",
    "videos": []
  },
  {
    "title": "Brochure para empresa eléctrica",
    "category": "Impresos",
    "image": "p226579005",
    "videos": []
  },
  {
    "title": "Portafolio de servicios para empresa",
    "category": "Impresos",
    "image": "225789167-0",
    "videos": []
  },
  {
    "title": "Fotografía y creación de contenido",
    "category": "Fotografía",
    "image": "215975489-0",
    "videos": []
  },
  {
    "title": "Portafolio personal",
    "category": "Impresos",
    "image": "225786743-0",
    "videos": []
  },
  {
    "title": "Plan de redes para empresa",
    "category": "Social media",
    "image": "221725937-0",
    "videos": []
  },
  {
    "title": "Diseño y stickers para Transmetro BAQ",
    "category": "Campañas",
    "image": "p221812723",
    "videos": []
  },
  {
    "title": "Motion graphics para empresa de arquitectura",
    "category": "Audiovisual",
    "image": "p214122667",
    "videos": [
      "-FgJte9RSsF",
      "EpIQrNjGsvK",
      "2w3r7g57Ip3",
      "FiXJn3oC2xF"
    ]
  },
  {
    "title": "Post para empresa de seguridad",
    "category": "Social media",
    "image": "p214115599",
    "videos": []
  },
  {
    "title": "Creación de contenido para empresa de seguridad",
    "category": "Social media",
    "image": "p214114963",
    "videos": []
  },
  {
    "title": "Flyers para Novaventa",
    "category": "Campañas",
    "image": "p214114189",
    "videos": []
  },
  {
    "title": "Social media para empresa",
    "category": "Social media",
    "image": "p214112383",
    "videos": []
  },
  {
    "title": "Trabajo de universidad",
    "category": "Campañas",
    "image": "p209141731",
    "videos": []
  },
  {
    "title": "Social media para restaurante estilo pop art",
    "category": "Social media",
    "image": "p209141391",
    "videos": []
  },
  {
    "title": "Flyer para estética",
    "category": "Campañas",
    "image": "209140643-0",
    "videos": []
  },
  {
    "title": "Flyer de capacitaciones",
    "category": "Campañas",
    "image": "209140151-0",
    "videos": []
  },
  {
    "title": "Fotografía y edición para marca de ropa",
    "category": "Fotografía",
    "image": "204449185-0",
    "videos": []
  },
  {
    "title": "Logo para restaurante",
    "category": "Identidad",
    "image": "202956239-0",
    "videos": []
  },
  {
    "title": "Branding Inkblot",
    "category": "Identidad",
    "image": "p191777843",
    "videos": []
  },
  {
    "title": "Logo y tarjetas para empresa",
    "category": "Identidad",
    "image": "p186105335",
    "videos": []
  },
  {
    "title": "Creación de marca para comidas rápidas",
    "category": "Identidad",
    "image": "p181785397",
    "videos": []
  },
  {
    "title": "Banner Multitodo",
    "category": "Campañas",
    "image": "p178576611",
    "videos": []
  },
  {
    "title": "Logo y menú para restaurante",
    "category": "Identidad",
    "image": "p176696457",
    "videos": []
  },
  {
    "title": "Portada para libro",
    "category": "Impresos",
    "image": "p175116095",
    "videos": []
  },
  {
    "title": "Volantes y tarjetas",
    "category": "Impresos",
    "image": "p169476013",
    "videos": []
  },
  {
    "title": "Creación de marca personal",
    "category": "Identidad",
    "image": "p168463417",
    "videos": []
  },
  {
    "title": "Ilustraciones",
    "category": "Ilustración",
    "image": "168076787-0",
    "videos": []
  },
  {
    "title": "Póster de terror",
    "category": "Campañas",
    "image": "163813147-0",
    "videos": []
  },
  {
    "title": "Tarjetas propuesta",
    "category": "Impresos",
    "image": "163813009-0",
    "videos": []
  },
  {
    "title": "Diseño de pendón",
    "category": "Impresos",
    "image": "163440391-0",
    "videos": []
  },
  {
    "title": "Pendón de cumpleaños carnavalero",
    "category": "Impresos",
    "image": "p163439889",
    "videos": []
  },
  {
    "title": "Vinilo para álbum",
    "category": "Impresos",
    "image": "p160376639",
    "videos": []
  },
  {
    "title": "Creación de marca",
    "category": "Identidad",
    "image": "p157647151",
    "videos": []
  },
  {
    "title": "Conteo regresivo",
    "category": "Campañas",
    "image": "p160376563",
    "videos": []
  },
  {
    "title": "Mockup para empresa de audiovisuales",
    "category": "Campañas",
    "image": "p157647251",
    "videos": []
  },
  {
    "title": "Maquetación de periódico",
    "category": "Impresos",
    "image": "p157646963",
    "videos": []
  },
  {
    "title": "Logo personal",
    "category": "Identidad",
    "image": "p157646175",
    "videos": []
  },
  {
    "title": "Pendón para cumpleaños",
    "category": "Impresos",
    "image": "p157645509",
    "videos": []
  },
  {
    "title": "Monograma personal",
    "category": "Identidad",
    "image": "156937501-0",
    "videos": []
  },
  {
    "title": "Creación de marca",
    "category": "Identidad",
    "image": "156937063-0",
    "videos": []
  },
  {
    "title": "Fotografía XV",
    "category": "Fotografía",
    "image": "p156937189",
    "videos": []
  },
  {
    "title": "Fotografías beauty",
    "category": "Fotografía",
    "image": "p156936871",
    "videos": []
  },
  {
    "title": "Fotografía sport",
    "category": "Fotografía",
    "image": "p156935845",
    "videos": []
  },
  {
    "title": "Ilustración de personaje",
    "category": "Ilustración",
    "image": "p156935117",
    "videos": []
  },
  {
    "title": "Maquetación de revista",
    "category": "Impresos",
    "image": "p156934813",
    "videos": []
  },
  {
    "title": "Fotografía de producto",
    "category": "Fotografía",
    "image": "p156934457",
    "videos": []
  },
  {
    "title": "Publicidad para restaurante",
    "category": "Campañas",
    "image": "p156934277",
    "videos": []
  },
  {
    "title": "Infografía",
    "category": "Ilustración",
    "image": "p148700633",
    "videos": []
  },
  {
    "title": "Social media para Pctronic y Datech",
    "category": "Social media",
    "image": "social",
    "description": "Piezas para redes sociales de dos empresas de seguridad electrónica y conectividad. La selección incluye comunicación de servicios, convocatorias a capacitaciones y contenido institucional."
  }
];

// Nuevas piezas. La colección anterior conserva su orden.
projects.unshift(
  {title:'Aviso de sede 21', category:'Impresos', image:'sede21', mockup:'fachada', description:'Aviso institucional para comunicar la oferta educativa en la sede. Incluye presentación en fachada y arte final.'},
  {title:'Diplomado en tecnología e innovación', category:'Campañas', image:'diplomado', mockup:'poster', description:'Flyer informativo para la convocatoria del diplomado de la Corporación Universitaria Reformada y aliados.'},
  {title:'Inducción INTEBIEN', category:'Social media', image:'induccion', mockup:'phone', description:'Pieza vertical de bienvenida e inducción, presentada en un teléfono.'},
  {title:'Carnet institucional', category:'Identidad', image:'carnet', format:'svg', mockup:'badge', description:'Aplicación de identidad en un carnet. Los datos y el código de la muestra son ficticios.'},
  {title:'Convocatoria de talento', category:'Campañas', image:'contrataciones', mockup:'phone', description:'Plantilla de contratación para asesora comercial en formato vertical.'},
  {title:'Menú Compadres del Chicharrón', category:'Impresos', image:'compadre', mockup:'menu', description:'Menú gastronómico de formato largo con salchipapas, perros calientes y hamburguesas.'},
  {title:'Video sede 20', category:'Audiovisual', image:'sede20', mockup:'phone', description:'Recorrido audiovisual vertical por espacios de la sede 20 de INTEBIEN, reproducible aquí.'}
);

document.documentElement.classList.add('js');
const filters = document.querySelector('#filters');
const gallery = document.querySelector('#projects');
const status = document.querySelector('#filter-status');
const dialog = document.querySelector('#project-dialog');
const caseImage = document.querySelector('#case-image');
const projectPieces = {
  "atlantia": [
    {
      "image": "atlantia-1",
      "format": "webp"
    }
  ],
  "manual": [
    {
      "image": "manual-1",
      "format": "webp"
    },
    {
      "image": "manual-2",
      "format": "webp"
    },
    {
      "image": "manual-3",
      "format": "webp"
    },
    {
      "image": "manual-4",
      "format": "webp"
    }
  ],
  "banners": [
    {
      "image": "banners-1",
      "format": "webp"
    },
    {
      "image": "banners-2",
      "format": "webp"
    },
    {
      "image": "banners-3",
      "format": "webp"
    },
    {
      "image": "banners-4",
      "format": "webp"
    }
  ],
  "stand": [
    {
      "image": "stand-1",
      "format": "webp"
    },
    {
      "image": "stand-2",
      "format": "webp"
    }
  ],
  "editorial": [
    {
      "image": "editorial-1",
      "format": "webp"
    },
    {
      "image": "editorial-2",
      "format": "webp"
    },
    {
      "image": "editorial-3",
      "format": "webp"
    },
    {
      "image": "editorial-4",
      "format": "webp"
    }
  ],
  "fundacion": [
    {
      "image": "fundacion-1",
      "format": "webp"
    }
  ],
  "universidad": [
    {
      "image": "universidad-1",
      "format": "webp"
    },
    {
      "image": "universidad-2",
      "format": "webp"
    }
  ],
  "valla": [
    {
      "image": "valla-1",
      "format": "webp"
    },
    {
      "image": "valla-2",
      "format": "webp"
    },
    {
      "image": "valla-3",
      "format": "webp"
    },
    {
      "image": "valla-4",
      "format": "webp"
    }
  ],
  "volante": [
    {
      "image": "volante-1",
      "format": "webp"
    },
    {
      "image": "volante-2",
      "format": "webp"
    }
  ],
  "webeducativa": [
    {
      "image": "webeducativa-1",
      "format": "webp"
    },
    {
      "image": "webeducativa-2",
      "format": "webp"
    },
    {
      "image": "webeducativa-3",
      "format": "webp"
    }
  ],
  "politica": [
    {
      "image": "politica-1",
      "format": "webp"
    },
    {
      "image": "politica-2",
      "format": "webp"
    }
  ],
  "flyer": [
    {
      "image": "flyer-1",
      "format": "webp"
    },
    {
      "image": "flyer-2",
      "format": "webp"
    }
  ],
  "social": [
    {
      "image": "social",
      "format": "jpg"
    },
    {
      "image": "social-4",
      "format": "jpg"
    },
    {
      "image": "social-5",
      "format": "jpg"
    }
  ]
};
Object.assign(projectPieces,{"247390109-0": [{"image": "247390109-0", "format": "webp"}, {"image": "247390109-1", "format": "webp"}], "247390069-0": [{"image": "247390069-0", "format": "webp"}, {"image": "247390069-1", "format": "webp"}], "247390045-0": [{"image": "247390045-0", "format": "jpg"}], "247390017-0": [{"image": "247390017-0", "format": "webp"}, {"image": "247390017-1", "format": "webp"}], "p247389929": [{"image": "247389929-0", "format": "webp"}, {"image": "247389929-1", "format": "webp"}], "p247389887": [{"image": "247389887-0", "format": "jpg"}], "p247389813": [{"image": "247389813-0", "format": "webp"}, {"image": "247389813-1", "format": "webp"}], "p239768437": [{"image": "239768437-0", "format": "webp"}, {"image": "239768437-1", "format": "webp"}], "p239766399": [{"image": "239766399-0", "format": "webp"}, {"image": "239766399-1", "format": "webp"}], "p239768009": [{"image": "239768009-0", "format": "webp"}, {"image": "239768009-1", "format": "webp"}], "p239767603": [{"image": "239767603-0", "format": "webp"}, {"image": "239767603-1", "format": "webp"}], "p239765693": [{"image": "239765693-0", "format": "webp"}, {"image": "239765693-1", "format": "webp"}], "239765463-0": [{"image": "239765463-0", "format": "webp"}, {"image": "239765463-1", "format": "webp"}], "239765227-0": [{"image": "239765227-0", "format": "webp"}], "239764641-0": [{"image": "239764641-0", "format": "webp"}, {"image": "239764641-1", "format": "webp"}], "239764045-0": [{"image": "239764045-0", "format": "webp"}, {"image": "239764045-1", "format": "webp"}], "p231159699": [{"image": "p231159699", "format": "jpg"}], "p231157895": [{"image": "p231157895", "format": "jpg"}], "p231157129": [{"image": "231157129-0", "format": "webp"}], "p231156421": [{"image": "231156421-0", "format": "webp"}, {"image": "231156421-1", "format": "webp"}, {"image": "231156421-2", "format": "webp"}, {"image": "231156421-3", "format": "webp"}], "p231155717": [{"image": "231155717-0", "format": "webp"}, {"image": "231155717-1", "format": "webp"}], "p231158039": [{"image": "231158039-0", "format": "webp"}, {"image": "231158039-1", "format": "webp"}, {"image": "231158039-2", "format": "webp"}, {"image": "231158039-3", "format": "webp"}, {"image": "231158039-4", "format": "webp"}, {"image": "231158039-5", "format": "webp"}, {"image": "231158039-6", "format": "webp"}, {"image": "231158039-7", "format": "webp"}, {"image": "231158039-8", "format": "webp"}], "p231155437": [{"image": "231155437-0", "format": "webp"}, {"image": "231155437-1", "format": "webp"}, {"image": "231155437-2", "format": "webp"}, {"image": "231155437-3", "format": "webp"}], "p226579005": [{"image": "226579005-0", "format": "webp"}, {"image": "226579005-1", "format": "webp"}, {"image": "226579005-2", "format": "webp"}], "225789167-0": [{"image": "225789167-0", "format": "webp"}, {"image": "225789167-1", "format": "webp"}, {"image": "225789167-2", "format": "webp"}, {"image": "225789167-3", "format": "webp"}], "215975489-0": [{"image": "215975489-0", "format": "webp"}, {"image": "215975489-1", "format": "webp"}], "225786743-0": [{"image": "225786743-0", "format": "webp"}, {"image": "225786743-1", "format": "webp"}, {"image": "225786743-2", "format": "webp"}, {"image": "225786743-3", "format": "webp"}], "221725937-0": [{"image": "221725937-0", "format": "webp"}, {"image": "221725937-1", "format": "webp"}, {"image": "221725937-2", "format": "webp"}, {"image": "221725937-3", "format": "webp"}], "p221812723": [{"image": "221812723-0", "format": "webp"}, {"image": "221812723-1", "format": "webp"}, {"image": "221812723-2", "format": "webp"}, {"image": "221812723-3", "format": "webp"}], "p214122667": [{"image": "p214122667", "format": "jpg"}], "p214115599": [{"image": "214115599-0", "format": "webp"}, {"image": "214115599-1", "format": "webp"}], "p214114963": [{"image": "214114963-0", "format": "webp"}, {"image": "214114963-1", "format": "webp"}], "p214114189": [{"image": "214114189-0", "format": "webp"}, {"image": "214114189-1", "format": "webp"}], "p214112383": [{"image": "214112383-0", "format": "jpg"}, {"image": "214112383-1", "format": "jpg"}], "p209141731": [{"image": "209141731-0", "format": "webp"}, {"image": "209141731-1", "format": "webp"}], "p209141391": [{"image": "209141391-0", "format": "webp"}, {"image": "209141391-1", "format": "webp"}], "209140643-0": [{"image": "209140643-0", "format": "jpg"}, {"image": "209140643-1", "format": "jpg"}], "209140151-0": [{"image": "209140151-0", "format": "webp"}, {"image": "209140151-1", "format": "webp"}], "204449185-0": [{"image": "204449185-0", "format": "webp"}, {"image": "204449185-1", "format": "webp"}], "202956239-0": [{"image": "202956239-0", "format": "webp"}, {"image": "202956239-1", "format": "webp"}, {"image": "202956239-2", "format": "webp"}], "p191777843": [{"image": "191777843-0", "format": "jpg"}, {"image": "191777843-1", "format": "jpg"}, {"image": "191777843-2", "format": "jpg"}], "p186105335": [{"image": "186105335-0", "format": "jpg"}, {"image": "186105335-1", "format": "jpg"}, {"image": "186105335-2", "format": "jpg"}], "p181785397": [{"image": "181785397-0", "format": "webp"}, {"image": "181785397-1", "format": "webp"}, {"image": "181785397-2", "format": "webp"}, {"image": "181785397-3", "format": "webp"}], "p178576611": [{"image": "178576611-0", "format": "jpg"}, {"image": "178576611-1", "format": "jpg"}], "p176696457": [{"image": "176696457-0", "format": "jpg"}, {"image": "176696457-1", "format": "jpg"}, {"image": "176696457-2", "format": "jpg"}], "p175116095": [{"image": "175116095-0", "format": "jpg"}, {"image": "175116095-1", "format": "jpg"}, {"image": "175116095-2", "format": "jpg"}], "p169476013": [{"image": "169476013-0", "format": "jpg"}, {"image": "169476013-1", "format": "jpg"}], "p168463417": [{"image": "168463417-0", "format": "webp"}, {"image": "168463417-1", "format": "webp"}], "168076787-0": [{"image": "168076787-0", "format": "webp"}, {"image": "168076787-1", "format": "webp"}], "163813147-0": [{"image": "163813147-0", "format": "webp"}], "163813009-0": [{"image": "163813009-0", "format": "png"}, {"image": "163813009-1", "format": "png"}], "163440391-0": [{"image": "163440391-0", "format": "jpg"}], "p163439889": [{"image": "163439889-0", "format": "jpg"}], "p160376639": [{"image": "160376639-0", "format": "webp"}, {"image": "160376639-1", "format": "webp"}, {"image": "160376639-2", "format": "webp"}], "p157647151": [{"image": "157647151-0", "format": "jpg"}, {"image": "157647151-1", "format": "jpg"}, {"image": "157647151-2", "format": "jpg"}], "p160376563": [{"image": "160376563-0", "format": "webp"}, {"image": "160376563-1", "format": "webp"}], "p157647251": [{"image": "157647251-0", "format": "png"}], "p157646963": [{"image": "157646963-0", "format": "jpg"}, {"image": "157646963-1", "format": "jpg"}], "p157646175": [{"image": "157646175-0", "format": "png"}], "p157645509": [{"image": "157645509-0", "format": "webp"}], "156937501-0": [{"image": "156937501-0", "format": "webp"}], "156937063-0": [{"image": "156937063-0", "format": "jpg"}, {"image": "156937063-1", "format": "jpg"}], "p156937189": [{"image": "156937189-0", "format": "webp"}, {"image": "156937189-1", "format": "webp"}], "p156936871": [{"image": "156936871-0", "format": "webp"}, {"image": "156936871-1", "format": "webp"}], "p156935845": [{"image": "156935845-0", "format": "webp"}, {"image": "156935845-1", "format": "webp"}], "p156935117": [{"image": "156935117-0", "format": "webp"}], "p156934813": [{"image": "156934813-0", "format": "webp"}, {"image": "156934813-1", "format": "webp"}], "p156934457": [{"image": "156934457-0", "format": "webp"}, {"image": "156934457-1", "format": "webp"}, {"image": "156934457-2", "format": "webp"}], "p156934277": [{"image": "156934277-0", "format": "jpg"}], "p148700633": [{"image": "148700633-0", "format": "webp"}]});
Object.assign(projectPieces, {
  sede21:[{image:'sede21',mockup:'fachada'},{image:'sede21'}],
  diplomado:[{image:'diplomado',mockup:'poster'},{image:'diplomado'}],
  induccion:[{image:'induccion',mockup:'phone'},{image:'induccion'}],
  carnet:[{image:'carnet',format:'svg',mockup:'badge'},{image:'carnet',format:'svg'}],
  contrataciones:[{image:'contrataciones',mockup:'phone'},{image:'contrataciones'}],
  compadre:[{image:'compadre',mockup:'menu'},{image:'compadre'}],
  sede20:[{image:'sede20',mockup:'phone'},{image:'sede20',videoFile:'sede20.mp4'}]
});

function createMockup(slide) {
  const scene=document.createElement('div');
  scene.className='mock-scene mock-'+slide.mockup;
  scene.setAttribute('role','img');
  scene.setAttribute('aria-label','Mockup de '+(currentProject?.title||'proyecto'));
  const decor=document.createElement('div'); decor.className='mock-decor';
  const frame=document.createElement('div'); frame.className='mock-frame';
  const art=document.createElement('img'); art.src=imageSource(slide); art.alt=''; art.loading='lazy';
  frame.append(art); scene.append(decor,frame);
  return scene;
}

let currentProject;
let visibleProjects = projects;
let activeTrigger;

function imageSource(project) {
  return embeddedImages[project.image];
}

function createCard(project, index) {
  const article = document.createElement('article');
  article.className = 'project-card card-in';
  article.style.animationDelay = `${Math.min(index, 5) * 45}ms`;
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'project-button';
  button.setAttribute('aria-haspopup', 'dialog');
  button.setAttribute('aria-label', `Ver proyecto: ${project.title}`);
  button.innerHTML = '<span class="card-photo"><img width="808" height="632" alt="" loading="lazy" decoding="async"><span aria-hidden="true">Ver proyecto</span></span><span class="card-caption"><span></span><span></span></span>';
  const cover=button.querySelector('.card-photo');
  if (project.mockup) {
    cover.querySelector('img').remove();
    cover.prepend(createMockup(project));
  } else cover.querySelector('img').src=imageSource(project);
  const caption = button.querySelector('.card-caption');
  const heading = document.createElement('span');
  heading.className = 'card-title';
  const category = document.createElement('span');
  category.className = 'card-category';
  heading.textContent = project.title;
  category.textContent = project.category;
  caption.replaceChildren(heading, category);
  button.addEventListener('click', () => openProject(project, button));
  article.append(button);
  return article;
}

const moreProjects = document.querySelector('#more-projects');
function appendBatch() {
  const start = gallery.children.length;
  const batch = visibleProjects.slice(start, start + 12);
  gallery.append(...batch.map((project, offset) => createCard(project, start + offset)));
  moreProjects.hidden = gallery.children.length >= visibleProjects.length;
}
moreProjects.addEventListener('click', appendBatch);

function renderProjects(category, announce = true) {
  const shown = category === 'Todos' ? projects : projects.filter(project => project.category === category);
  visibleProjects = shown;
  gallery.replaceChildren();
  appendBatch();
  for (const button of filters.children) {
    button.setAttribute('aria-pressed', String(button.textContent === category));
  }
  if (announce) status.textContent = shown.length === 1 ? '1 proyecto visible' : `${shown.length} proyectos visibles`;
}

const stage = document.querySelector('#viewer-stage');
const videoHost = document.querySelector('#case-video');
const mockHost=document.createElement('div');
mockHost.id='case-mockup';
stage.append(mockHost);
const thumbs = document.querySelector('#case-thumbs');
const zoom = document.querySelector('#zoom-piece');
const previous = document.querySelector('#piece-prev');
const next = document.querySelector('#piece-next');
let slides = [];
let slideIndex = 0;
const includePlayers = true;

function resetZoom() {
  stage.classList.remove('enlarged');
  zoom.setAttribute('aria-pressed', 'false');
  zoom.textContent = 'Ampliar imagen';
  stage.scrollTop = stage.scrollLeft = 0;
}

function showSlide(index) {
  slideIndex = Math.max(0, Math.min(slides.length - 1, index));
  const slide = slides[slideIndex];
  resetZoom();
  videoHost.replaceChildren();
  mockHost.replaceChildren();
  caseImage.hidden = !!(slide.video || slide.videoFile || slide.mockup);
  zoom.hidden = !!(slide.video || slide.videoFile || slide.mockup);
  if (slide.mockup) {
    mockHost.append(createMockup(slide));
  } else if (slide.videoFile) {
    const player=document.createElement('video');
    player.controls=true; player.playsInline=true; player.preload='metadata';
    player.poster=imageSource(currentProject);
    player.src=slide.videoFile;
    player.setAttribute('aria-label',currentProject.title);
    videoHost.append(player);
  } else if (slide.video) {
    const player = document.createElement('iframe');
    player.title = currentProject.title + ' · Video ' + (slideIndex + 1);
    player.allowFullscreen = true;
    player.src = 'https://www-ccv.adobe.io/v1/player/ccv/' + slide.video + '/embed?api_key=behance1';
    videoHost.append(player);
  } else {
    caseImage.src = imageSource(slide);
    caseImage.alt = currentProject.title + ' · Pieza ' + (slideIndex + 1);
  }
  document.querySelector('#piece-count').textContent = (slideIndex + 1) + ' de ' + slides.length;
  previous.disabled = slideIndex === 0;
  next.disabled = slideIndex === slides.length - 1;
  for (const [i, button] of Array.from(thumbs.children).entries()) {
    button.setAttribute('aria-pressed', String(i === slideIndex));
  }
}

function openProject(project, trigger) {
  currentProject = project;
  activeTrigger = trigger;
  slides = project.mockup ? projectPieces[project.image]
    : (includePlayers && project.videos?.length
      ? project.videos.map(video => ({video})) : projectPieces[project.image]);
  thumbs.replaceChildren();
  if (slides.length > 1) slides.forEach((slide, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', 'Ver pieza ' + (i + 1));
    if (slide.video || slide.videoFile) button.textContent = '▶ ' + (i + 1);
    else {
      const image = document.createElement('img');
      image.alt = '';
      image.loading = 'lazy';
      image.src = imageSource(slide);
      button.append(image);
    }
    button.addEventListener('click', () => showSlide(i));
    thumbs.append(button);
  });
  document.querySelector('#piece-controls').hidden = slides.length < 2;
  document.querySelector('#case-next').hidden = visibleProjects.length < 2;
  document.querySelector('#case-kind').textContent = project.category;
  document.querySelector('#case-title').textContent = project.title;
  document.querySelector('#case-description').textContent = project.description || '';
  showSlide(0);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector('.close').focus();
}

previous.addEventListener('click', () => showSlide(slideIndex - 1));
next.addEventListener('click', () => showSlide(slideIndex + 1));
dialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
    event.preventDefault();
    showSlide(slideIndex + (event.key === 'ArrowRight' ? 1 : -1));
  }
});
zoom.addEventListener('click', () => {
  const expanded = stage.classList.toggle('enlarged');
  zoom.setAttribute('aria-pressed', String(expanded));
  zoom.textContent = expanded ? 'Ajustar imagen' : 'Ampliar imagen';
});
let touchStart;
stage.addEventListener('touchstart', event => {
  touchStart = event.touches.length === 1 ? [event.touches[0].clientX, event.touches[0].clientY] : null;
}, {passive:true});
stage.addEventListener('touchend', event => {
  if (!touchStart || stage.classList.contains('enlarged')) return;
  const dx = event.changedTouches[0].clientX - touchStart[0];
  const dy = event.changedTouches[0].clientY - touchStart[1];
  touchStart = null;
  if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) showSlide(slideIndex + (dx < 0 ? 1 : -1));
}, {passive:true});

for (const category of categories) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'filter';
  button.textContent = category;
  button.addEventListener('click', () => renderProjects(category));
  filters.append(button);
}
filters.hidden = false;
renderProjects('Todos', false);
dialog.addEventListener('close', () => activeTrigger?.focus({ preventScroll: true }));
let pressedBackdrop = false;
dialog.addEventListener('pointerdown', event => { pressedBackdrop = event.target === dialog; });
dialog.addEventListener('click', event => { if (pressedBackdrop && event.target === dialog) dialog.close(); });

const menu = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function setMenu(open) {
  navigation.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion');
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove('pending');
        revealObserver.unobserve(entry.target);
      }
    }
  }, { threshold: 0.09 });
  for (const element of document.querySelectorAll('.reveal')) {
    element.classList.add('pending');
    revealObserver.observe(element);
  }
}
const progress = document.querySelector('.progress');
function updateProgress() {
  const travel = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.transform = `scaleX(${travel > 0 ? Math.max(0, Math.min(1, window.scrollY / travel)) : 0})`;
}
window.addEventListener('scroll', updateProgress, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

document.querySelector('#case-next').addEventListener('click', () => {
  const index = (visibleProjects.indexOf(currentProject) + 1) % visibleProjects.length;
  openProject(visibleProjects[index], activeTrigger);
});
dialog.addEventListener('close', () => videoHost.replaceChildren());
