'use strict';

const categories = ['Bocinas', 'Audífonos', 'Celulares', 'Micrófonos', 'Consolas', 'Herramientas', 'Electrónica'];
const examples = [{"id":"item-1796171127727-f6yno3wnz8o","name":"Altavoz port\u00e1til JBL resistente al agua Go Essential 2 Negro","category":"Bocinas","cents":54900,"stock":89,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nLl\u00e9valo a todas partes\nLl\u00e9valo a todas partes\nSu dise\u00f1o compacto te permite llevar tu m\u00fasica a todas partes.\nResiste agua y polvo\nResiste agua y polvo\nLa protecci\u00f3n IP67 te permite llevarlo a la albe","image":"assets/catalogo-001.webp"},{"id":"item-1796171292342-afvquhmwb5n","name":"Altavoz Bluetooth JBL Charge 6 Port\u00e1til Resistente al Agua Rojo","category":"Bocinas","cents":219900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nM\u00fasica por 28 horas\nM\u00fasica por 28 horas\nDisfruta de reproducci\u00f3n continua y obt\u00e9n cuatro horas adicionales con Playtime Boost.\nCarga tu celular\nCarga tu celular\nLa bater\u00eda externa integrada te permit","image":"assets/catalogo-002.webp"},{"id":"item-1796171389763-p8b2w6dlhyq","name":"Bocina Port\u00e1til Bluetooth JBL Xtreme 4","category":"Bocinas","cents":379900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nM\u00fasica todo el d\u00eda\nM\u00fasica todo el d\u00eda\nOfrece hasta 24 horas de reproducci\u00f3n continua para que disfrutes sin interrupciones.\nCarga tu celular\nCarga tu celular\nFunciona como bater\u00eda externa para recarg","image":"assets/catalogo-003.webp"},{"id":"item-1796171472253-hmqettwq4cf","name":"Bocina JBL PartyBox 130 Bluetooth 200W Luces LED Karaoke","category":"Bocinas","cents":1289900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nSonido potente de 200W\nSonido potente de 200W\nDisfruta de graves profundos y m\u00fasica muy clara para ambientar toda tu fiesta.\n15 horas de bater\u00eda\n15 horas de bater\u00eda\nDisfruta de tu m\u00fasica todo el d\u00eda","image":"assets/catalogo-004.webp"},{"id":"item-1796171548899-rf0yih8gs5o","name":"Bocina Bafle con Bluetooth 2X8\" Daewoo Modelo Thunder Snow DW2028W","category":"Bocinas","cents":139900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nM\u00fasica en cualquier lugar\nM\u00fasica en cualquier lugar\nDisfruta tu m\u00fasica sin cables gracias a su bater\u00eda recargable.\nGraves potentes y profundos\nGraves potentes y profundos\nLos dos altavoces de ocho pu","image":"assets/catalogo-005.webp"},{"id":"item-1796171694693-oo9mmkph8d","name":"Bafle Daewoo Recargable Bluetooth Negro DW2008","category":"Bocinas","cents":79900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nSonido Fuerte Y Claro\nSonido Fuerte Y Claro\nEl altavoz de 8 pulgadas ofrece un audio potente ideal para tus reuniones.\nCon\u00e9ctalo Desde Tu Celular\nCon\u00e9ctalo Desde Tu Celular\nReproduce tus canciones de","image":"assets/catalogo-006.webp"},{"id":"item-1796172046763-ojh839a0sk","name":"Bocina Select Sound NovaBass","category":"Bocinas","cents":169900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nGraves profundos y definidos\nGraves profundos y definidos\nDisfruta de tu m\u00fasica favorita con tonos bajos intensos y un sonido equilibrado.\nLl\u00e9vala a todos lados\nLl\u00e9vala a todos lados\nSu dise\u00f1o compac","image":"assets/catalogo-007.webp"},{"id":"item-1796172174315-vvxdti3hrpk","name":"Bocina JYX Altavoz Bluetooth Port\u00e1til con 2 Micr\u00f3fonos y Luces DJ para Fiestas T27-T","category":"Bocinas","cents":129900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nTodo un d\u00eda de m\u00fasica\nTodo un d\u00eda de m\u00fasica\nSu bater\u00eda de 10,000 mAh te da m\u00e1s de 24 horas de reproducci\u00f3n continua.\nIncluye dos micr\u00f3fonos inal\u00e1mbricos\nIncluye dos micr\u00f3fonos inal\u00e1mbricos\nListos par","image":"assets/catalogo-008.webp"},{"id":"item-1796172234660-0pf2rsqkexac","name":"Bocina Bluetooth Port\u00e1til JYX con Micr\u00f3fonos y Animaci\u00f3n de P\u00edxeles D58W-T","category":"Bocinas","cents":32900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nDos micr\u00f3fonos incluidos\nDos micr\u00f3fonos incluidos\nCanta a dueto con los micr\u00f3fonos inal\u00e1mbricos para divertirte el doble en tus fiestas.\nLl\u00e9vala a donde quieras\nLl\u00e9vala a donde quieras\nSu tama\u00f1o comp","image":"assets/catalogo-009.webp"},{"id":"item-1796172303572-tgvyxhofgkc","name":"Bocina Port\u00e1til Kaiser Recargable KSR Link Bluetooth Negra KSW-5004","category":"Bocinas","cents":14900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nDiez horas de bater\u00eda\nDiez horas de bater\u00eda\nSu bater\u00eda recargable te da hasta 10 horas de reproducci\u00f3n para tus reuniones.\nF\u00e1cil de llevar\nF\u00e1cil de llevar\nSu dise\u00f1o ligero y compacto facilita transpo","image":"assets/catalogo-010.webp"},{"id":"item-1796172374756-z6j4hvhgip","name":"Aud\u00edfonos inal\u00e1mbricos Daewoo DW-02 Negro","category":"Aud\u00edfonos","cents":25900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nQuince horas de m\u00fasica\nQuince horas de m\u00fasica\nDisfruta quince horas de m\u00fasica sin interrupciones.\nControl con un toque\nControl con un toque\nResponde llamadas y cambia de canci\u00f3n de forma sencilla dir","image":"assets/catalogo-011.webp"},{"id":"item-1796172466252-5qal9h0u2u","name":"Aud\u00edfonos Inal\u00e1mbricos OPPO Enco Air5 Pro Negro","category":"Aud\u00edfonos","cents":89900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nM\u00fasica por 13 horas\nM\u00fasica por 13 horas\nDisfruta de hasta 13 horas de reproducci\u00f3n continua con una sola carga completa.\nCargas extra en camino\nCargas extra en camino\nEl estuche de 530 mAh te permite","image":"assets/catalogo-012.webp"},{"id":"item-1796172510427-vvctj0444aj","name":"Aud\u00edfonos Bluetooth Select Sound Con Manos Libres y Radio FM","category":"Bocinas","cents":22900,"stock":229,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nEscucha Sin Cables\nEscucha Sin Cables\nDisfruta tu m\u00fasica sin cables mediante conexi\u00f3n Bluetooth.\nAjuste C\u00f3modo y Ligero\nAjuste C\u00f3modo y Ligero\nSu diadema ajustable y dise\u00f1o ligero te permiten usarlos","image":"assets/catalogo-013.webp"},{"id":"item-1796172579261-6pzcgnmiczv","name":"Aud\u00edfonos Bluetooth XBOOM LG Buds by Will.i.am","category":"Aud\u00edfonos","cents":129900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nTreinta horas de m\u00fasica\nTreinta horas de m\u00fasica\nDisfruta hasta treinta horas de reproducci\u00f3n total con su estuche de carga.\nBloquea el ruido exterior\nBloquea el ruido exterior\nLa cancelaci\u00f3n activa d","image":"assets/catalogo-014.webp"},{"id":"item-1796172628965-a1b6jjpa4ra","name":"Paq Dos Aud\u00edfonos In\u00e1lambricos Bluetooth Airdots","category":"Aud\u00edfonos","cents":49900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nIncluye dos pares\nIncluye dos pares\nRecibes dos juegos de aud\u00edfonos para compartir o tener uno de repuesto siempre listo.\nEstuche con tres cargas\nEstuche con tres cargas\nObt\u00e9n hasta tres cargas adici","image":"assets/catalogo-015.webp"},{"id":"item-1796224338903-ufeytqc42mo","name":"Auriculares de Monitor MEE audio M6 Pro Transparente Sonido Mejorado para M\u00fasicos","category":"Aud\u00edfonos","cents":89900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nT\u00edtulo: Aud\u00edfonos Intrauditivos MEE audio Claro M6 Pro Segunda Generaci\u00f3n Descripci\u00f3n breve: Disfruta de un sonido mejorado y una calidad de construcci\u00f3n excepcional con los aud\u00edfonos intrauditivos M","image":"assets/catalogo-016.webp"},{"id":"item-1796224390588-hcfhen0umig","name":"MEE audio KidJamz KJ55 Auriculares Seguros para Ni\u00f1os USB-C con Luces LED para Ni\u00f1os y Ni\u00f1","category":"Aud\u00edfonos","cents":44000,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nKidJamz KJ55 aud\u00edfonos para ni\u00f1os con luces led\n\u00bfPor qu\u00e9 \"Escuchar con seguridad\" los aud\u00edfonos para ni\u00f1os?\n\nLos aud\u00edfonos MEE audio KidJamz protegen la audici\u00f3n de los ni\u00f1os mientras escuchan pel\u00edcu","image":"assets/catalogo-017.webp"},{"id":"item-1796224451833-hfrypcjez4i","name":"Auriculares Sony MDR-ZX110NC con cancelaci\u00f3n de ruido y altavoz Sony XB100","category":"Aud\u00edfonos","cents":189900,"stock":90,"description":"Detalles del art\u00edculo\n\nIMPORTANTE: Si se trata de un producto el\u00e9ctrico, podr\u00eda ser compatible con una toma de 110 voltios. Si se usa fuera de los Estados Unidos, es posible que se requiera un convertidor de voltaje para garantizar un funci","image":"assets/catalogo-018.webp"},{"id":"item-1796224510570-pa02b31stu","name":"Aud\u00edfonos Intrauditivos Inal\u00e1mbricos Sony WI-C100/ Azul","category":"Aud\u00edfonos","cents":58900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nM\u00fasica por m\u00e1s tiempo\nM\u00fasica por m\u00e1s tiempo\nSu bater\u00eda de hasta 25 horas te permite escuchar m\u00fasica sin interrupciones constantes.\nResiste sudor y salpicaduras\nResiste sudor y salpicaduras\nLa protecc","image":"assets/catalogo-019.webp"},{"id":"item-1796224576752-jqvn0ghpf6i","name":"Apple iPhone 18 Pro Max 256 GB E Sim -Azul","category":"Celulares","cents":2958900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nPotencia con A20 Pro: disfruta un alto rendimiento con CPU de 6 n\u00facleos, GPU de 7 n\u00facleos y Neural Engine de 16 n\u00facleos para aplicaciones, juegos y funciones de inteligencia artificial.\nSistema de c\u00e1","image":"assets/catalogo-020.webp"},{"id":"item-1796224626497-aymoe6g2gx4","name":"Smartphone Samsung Galaxy S26 Ultra Azul Claro 512GB Desbloqueado","category":"Celulares","cents":2659900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nEspacio para todo\nEspacio para todo\nCon 512GB guardas miles de fotos, videos y aplicaciones sin preocuparte por el espacio.\nPantalla grande y brillante\nPantalla grande y brillante\nPantalla grande Dyn","image":"assets/catalogo-021.webp"},{"id":"item-1796224689071-9l36rbxrmmu","name":"iPhone 16 Pro Max Apple 256GB eSIM Negro Desbloqueado Reacondicionado Como Nuevo","category":"Celulares","cents":1369900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nToma fotos al instante\nToma fotos al instante\nDesliza el dedo sobre el bot\u00f3n dedicado para ajustar el zoom y la exposici\u00f3n r\u00e1pidamente.\nCuerpo ligero y resistente\nCuerpo ligero y resistente\nEl titani","image":"assets/catalogo-022.webp"},{"id":"item-1796224731041-pg01i2l7n8h","name":"Celular HONOR X9d 5G 8+512GB 6,79\" 120 Hz AMOLED C\u00e1maras OIS de 108 MP Bater\u00eda de 8300 mAh","category":"Celulares","cents":459900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nBater\u00eda para varios d\u00edas\nBater\u00eda para varios d\u00edas\nSu capacidad de 8300 mAh rinde largas jornadas de uso sin buscar un enchufe.\nSoporta agua y polvo\nSoporta agua y polvo\nProtecci\u00f3n IP68 contra agua y","image":"assets/catalogo-023.webp"},{"id":"item-1796224777816-ebylchw9lh9","name":"Smartphone Samsung Galaxy A56 8GB RAM 256GB ROM Verde Desbloqueado","category":"Celulares","cents":559900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nVisible bajo el sol\nVisible bajo el sol\nLos 1200 nits y Vision Booster facilitan ver la pantalla bajo el sol directo.\nEdici\u00f3n de fotos f\u00e1cil\nEdici\u00f3n de fotos f\u00e1cil\nElimina objetos no deseados y crea","image":"assets/catalogo-024.webp"},{"id":"item-1796224835953-cy2muxwyowr","name":"Smartphone Motorola Moto G17 4/128GB ARANDANO","category":"Celulares","cents":319900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nDisfruta el Motorola Moto G17 con 128GB de almacenamiento y 4GB de RAM, dise\u00f1ado para acompa\u00f1arte en tus actividades diarias, entretenimiento y comunicaci\u00f3n. Su pantalla de 6.7 pulgadas ofrece una ex","image":"assets/catalogo-025.webp"},{"id":"item-1796224887698-qaxc2m5o8bk","name":"Smartphone Samsung Galaxy A07 dual 64GB 4RAM Negro","category":"Celulares","cents":209900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nBater\u00eda muy duradera\nBater\u00eda muy duradera\nLa bater\u00eda de 5,000 mAh con carga r\u00e1pida de 25W dura m\u00e1s tiempo activa.\nPantalla grande y fluida\nPantalla grande y fluida\nLos 90Hz en 6.7 pulgadas hacen que","image":"assets/catalogo-026.webp"},{"id":"item-1796225057471-ff9eshyw34t","name":"Motorola MOTO G06 4GB RAM 64GB ROM VERDE","category":"Celulares","cents":189900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nPantalla de gran tama\u00f1o\nPantalla de gran tama\u00f1o\nSus 6.88 pulgadas te permiten ver videos y leer textos con total comodidad.\nNavegaci\u00f3n s\u00faper fluida\nNavegaci\u00f3n s\u00faper fluida\nLa tasa de refresco de 120H","image":"assets/catalogo-027.webp"},{"id":"item-1796225115838-buz4y742g97","name":"Smartphone Honor X7d 8+128GB Dorado Desbloqueado","category":"Celulares","cents":329900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nBater\u00eda de 6500 mAh\nBater\u00eda de 6500 mAh\nSu gran capacidad te permite usar el tel\u00e9fono por m\u00e1s tiempo sin recargar.\nFotos de 108 megap\u00edxeles\nFotos de 108 megap\u00edxeles\nToma fotos ultra claras y borra ob","image":"assets/catalogo-028.webp"},{"id":"item-1796225204760-ocgir2q85n8","name":"Smartphone Motorola Edge 60 Fusion 5G / 256GB Turquesa Desbloqueado","category":"Celulares","cents":669900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nCarga en ocho minutos\nCarga en ocho minutos\nObt\u00e9n energ\u00eda para todo el d\u00eda gracias a la carga r\u00e1pida TurboPower de 68W.\nPantalla brillante y clara\nPantalla brillante y clara\nSus 4,500 nits de brillo","image":"assets/catalogo-029.webp"},{"id":"item-1796225248711-zhd7f6bz1qa","name":"iPhone 14 Apple 128GB eSIM Negro Desbloqueado Reacondicionado Como Nuevo","category":"Celulares","cents":599900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nCarga r\u00e1pida de bater\u00eda\nCarga r\u00e1pida de bater\u00eda\nRecupera el cincuenta por ciento de energ\u00eda en solo treinta minutos usando cable.\nRendimiento r\u00e1pido y eficiente\nRendimiento r\u00e1pido y eficiente\nEl chip","image":"assets/catalogo-030.webp"},{"id":"item-1796225296176-c5lmbtndch","name":"Samsung Galaxy S24 FE 8GB 128GB Gris Reacondicionado","category":"Celulares","cents":699900,"stock":87,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nPantalla brillante y clara\nPantalla brillante y clara\nIm\u00e1genes vibrantes y n\u00edtidas para una experiencia visual inmersiva.\nVidrio muy resistente\nVidrio muy resistente\nProtecci\u00f3n avanzada contra golpes","image":"assets/catalogo-031.webp"},{"id":"item-1796225346801-50mjm41evud","name":"iPhone 14 Pro Max Apple 128GB eSIM Negro Desbloqueado Reacondicionado Como Nuevo","category":"Celulares","cents":849900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nPantalla grande siempre activa\nPantalla grande siempre activa\nMira tus notificaciones sin tocar el tel\u00e9fono gracias a su pantalla de 6.7 pulgadas.\nFotos claras y estables\nFotos claras y estables\nSu c","image":"assets/catalogo-032.webp"},{"id":"item-1796225414110-6h8o05yg07d","name":"iPhone 16 Pro Max Apple 256GB eSIM Titanio Desbloqueado Reacondicionado Como Nuevo","category":"Celulares","cents":1499900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nEst\u00e9tica como nueva\nEst\u00e9tica como nueva\nEquipo reacondicionado grado A sin marcas de uso visibles a treinta cent\u00edmetros.\nBot\u00f3n de c\u00e1mara directo\nBot\u00f3n de c\u00e1mara directo\nDesliza tu dedo para ajustar e","image":"assets/catalogo-033.webp"},{"id":"item-1796225444969-z6wzjpsk6b","name":"Tel\u00e9fono Celular Smartphone Samsung Galaxy Z Fold 8 Ultra 5G 12GB RAM + 256GB IA Almacenam","category":"Celulares","cents":3799000,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nPantalla interna de 8\"\nPantalla interna de 8\"\nSe despliega para darte el espacio de una tableta en un tama\u00f1o compacto.\nFotos n\u00edtidas y estables\nFotos n\u00edtidas y estables\nLa c\u00e1mara de 200 MP evita foto","image":"assets/catalogo-034.webp"},{"id":"item-1796225493369-idbdedzm3i","name":"MOTOROLA SIGNATURE 16GB RAM 512GB ROM PANTONE CARBON (DARK BLUE)","category":"Celulares","cents":1329900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nSu dise\u00f1o elegante y pantalla de alta definici\u00f3n ofrecen una experiencia visual envolvente. Ideal para usuarios exigentes que buscan velocidad y eficiencia.  VERSION GLOBAL","image":"assets/catalogo-035.webp"},{"id":"item-1796225570462-7h7mnyt5vtq","name":"Micr\u00f3fono, Profesional de Micr\u00f3fono Recargable Para Huesped","category":"Micr\u00f3fonos","cents":194500,"stock":90,"description":"Profesional: El micr\u00f3fono recargable est\u00e1 dise\u00f1ado para varias ocasiones, lo que lo convierte en un micr\u00f3fono de karaoke de grado profesional, adecuado para hosts, cantantes y diversas ocasiones de rendimiento .\u00a7","image":"assets/catalogo-036.webp"},{"id":"item-1796225618034-ekwvc3n3b8","name":"Sistema de Micr\u00f3fono Inal\u00e1mbrico ANGGREK Para karaoke","category":"Micr\u00f3fonos","cents":209900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nProducto de importaci\u00f3n$$Especificaci\u00f3n:Condici\u00f3n: 100% $$Tipo de art\u00edculo: Altavoz$$Material: ABS + Metal$$Color opcional: Negro, Dorado$$Programa Bluetooth: Bluetooth4.2$$Distancia Bluetooth: 10 me","image":"assets/catalogo-037.webp"},{"id":"item-1796225656267-fov1whuxc8p","name":"Micr\u00f3fono De Utiler\u00eda Para Pr\u00e1ctica De Espect\u00e1culos De Danza Y Karaoke","category":"Micr\u00f3fonos","cents":29900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nProducto de importaci\u00f3n$$Especificaci\u00f3n:Tipo de art\u00edculo: Micr\u00f3fono de utiler\u00eda$$Material:Pl\u00e1stico$$Tama\u00f1o del producto: Aprox. 2,5x23,5x4,9 cm/1x9,3x2 pulgadas Di\u00e1metro inferior x largo x di\u00e1metro s","image":"assets/catalogo-038.webp"},{"id":"item-1796225698170-vemn9k3mxkl","name":"Ccdes Micr\u00f3fono, Microfono USB 2.0, Audio Video Micr\u00f3fono Omnidireccional Computadora de C","category":"Micr\u00f3fonos","cents":49900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nProducto de importaci\u00f3n$$Especificaci\u00f3n:Caracter\u00edsticas:$$ 1. Tiene una respuesta de frecuencia extremadamente amplia, una respuesta transitoria r\u00e1pida y una sensibilidad ultraalta. Puede recopilar s","image":"assets/catalogo-039.webp"},{"id":"item-1796225741896-jiqgnd98oy","name":"Micr\u00f3fono en mini -Microfono mini micr\u00f3fono modelo instrumento mini musical con caja de al","category":"Micr\u00f3fonos","cents":35900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\n[Dise\u00f1o realista] -Crense de exquisito y apariencia realista. El modelo de mini micr\u00f3fono es una gran opci\u00f3n para los amantes de la m\u00fasica","image":"assets/catalogo-040.webp"},{"id":"item-1796225782051-muc07i64yt","name":"Sistema de 2 micr\u00f3fonos inal\u00e1mbricos UHF con selector autom\u00e1tico de frecuencia y bater\u00eda r","category":"Micr\u00f3fonos","cents":139899,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nOlv\u00eddate de las interferencias con este sistema de 2 micr\u00f3fonos, ya que selecciona autom\u00e1ticamente la frecuencia ideal para cada micr\u00f3fono. Alcance: Su alcance de transmisi\u00f3n, de hasta 110 metros (1)","image":"assets/catalogo-041.webp"},{"id":"item-1796225851600-f5grtwt5v9","name":"Videojuego Grand Theft Auto VI GTA para Xbox Series X C\u00f3digo de Descarga","category":"Consolas","cents":139900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nGrand Theft Auto VI es una experiencia de juego para un solo jugador ambientada en Vice City y el estado de Leonida. Reserva Grand Theft Auto VI para recibir el Pack Vintage Vice City. En Grand Theft","image":"assets/catalogo-042.webp"},{"id":"item-1796225895495-nzojiavaon8","name":"Consola de Videojuegos Xbox Series S con 512GB Blanca","category":"Consolas","cents":899900,"stock":88,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nJuega casi sin esperas\nJuega casi sin esperas\nEl rendimiento optimizado reduce las pantallas de carga para que juegues m\u00e1s r\u00e1pido.\nOcupa muy poco espacio\nOcupa muy poco espacio\nSu dise\u00f1o compacto cab","image":"assets/catalogo-043.webp"},{"id":"item-1796225945008-s8qleanupao","name":"Consola de Videojuegos PlayStation 5 Digital 825GB m\u00e1s Astro Bot y Gran Turismo 7","category":"Consolas","cents":1099900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nListo para jugar\nListo para jugar\nIncluye Astro Bot y Gran Turismo 7 para divertirte desde el primer d\u00eda.\nInicia tus juegos r\u00e1pido\nInicia tus juegos r\u00e1pido\nLos tiempos de carga r\u00e1pidos reducen la esp","image":"assets/catalogo-044.webp"},{"id":"item-1796225986807-cpomrrfw48w","name":"Consola Port\u00e1til Gamer ASUS ROG Xbox Ally 7'' 1080p 120Hz 16GB 512GB","category":"Consolas","cents":989900,"stock":89,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nLa consola port\u00e1til gamer ASUS ROG Xbox Ally cuenta con una pantalla t\u00e1ctil de 7 pulgadas con resoluci\u00f3n 1080p y tasa de refresco de 120Hz, ideal para juegos fluidos y detallados. Equipada con un pro","image":"assets/catalogo-045.webp"},{"id":"item-1796226028747-q90q5d1tqej","name":"Control Inal\u00e1mbrico Xbox One Series Elite 2 Blanco","category":"Consolas","cents":189900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nJuega hasta 40 horas\nJuega hasta 40 horas\nDisfruta largas partidas sin interrupciones gracias a su gran bater\u00eda.\nGuarda tres perfiles personalizados\nGuarda tres perfiles personalizados\nCambia de conf","image":"assets/catalogo-046.webp"},{"id":"item-1796226062481-klp8q87db","name":"Videojuego Mario Party Superstars para Nintendo Switch F\u00edsico","category":"Consolas","cents":89900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nPausa y sigue despu\u00e9s\nPausa y sigue despu\u00e9s\nEl juego guarda cada turno para que puedas tomar descansos sin perder tu progreso.\nJuega con quien quieras\nJuega con quien quieras\nCon\u00e9ctate con amigos y f","image":"assets/catalogo-047.webp"},{"id":"item-1796226095880-scjigl7nse","name":"Videojuego Mario Kart 8 Deluxe para Nintendo Switch F\u00edsico","category":"Consolas","cents":89900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nJuega con cuatro amigos\nJuega con cuatro amigos\nCompite con hasta cuatro personas en la misma pantalla usando el modo multijugador local.\nJuega en cualquier lugar\nJuega en cualquier lugar\nEl modo por","image":"assets/catalogo-048.webp"},{"id":"item-1796226134720-wabrvdbupi","name":"Consola de Videojuegos Nintendo Switch 32GB m\u00e1s Super Mario Bros Wonder y 3 meses suscripc","category":"Consolas","cents":539898,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nJuega en cualquier lugar\nJuega en cualquier lugar\nPuedes usarla conectada a la televisi\u00f3n o llevarla contigo como consola port\u00e1til.\nJuego de Mario incluido\nJuego de Mario incluido\nViene con Super Mar","image":"assets/catalogo-049.webp"},{"id":"item-1796226221479-mnoztja0wti","name":"Kit Rotomartillo Y Atornillador Dewalt DCK223D2","category":"Herramientas","cents":419900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nTrabaja sin cables\nTrabaja sin cables\nSu dise\u00f1o inal\u00e1mbrico te permite trabajar libremente sin enchufes.\nIlumina tu trabajo\nIlumina tu trabajo\nLa luz LED integrada te ayuda a ver claramente en espaci","image":"assets/catalogo-050.webp"},{"id":"item-1796226256187-xkaf92jqpkn","name":"Rotomartillo Truper ROTO-1/2A7 1/2 Pulgada 550 Watts 15679","category":"Herramientas","cents":59900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nPerfora concreto y madera\nPerfora concreto y madera\nSu motor de 550 watts tiene la fuerza para perforar metal, madera o concreto.\nMayor control al perforar\nMayor control al perforar\nEl mango auxiliar","image":"assets/catalogo-051.webp"},{"id":"item-1796226298114-scsrfr54qg","name":"Destornillador inalambrico Enertwist, destornillador electri ENERTWIST ENERTWIST","category":"Herramientas","cents":129900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nDestornillador inalambrico Enertwist, destornillador electrico de 8V Max 10Nm Conjunto recargable con 82 Kit de accesorios y cargador en el estuche de transporte, 21 + 1 Cluth, mango de doble posicio","image":"assets/catalogo-052.webp"},{"id":"item-1796226334823-68e2eu6licr","name":"Gato Hidr\u00e1ulico Truper GAPA-2","category":"Herramientas","cents":69900,"stock":88,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nF\u00e1cil de mover\nF\u00e1cil de mover\nLas llantas traseras giratorias facilitan el acomodo debajo de tu veh\u00edculo.\nEvita la sobrecarga\nEvita la sobrecarga\nSu v\u00e1lvula de seguridad integrada previene da\u00f1os al n","image":"assets/catalogo-053.webp"},{"id":"item-1796226370505-uuls8u0q0vr","name":"Juego de Desarmador Truper Tipo Matraca 58 Piezas","category":"Herramientas","cents":28900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nDoble resistencia al torque\nDoble resistencia al torque\nSu dise\u00f1o ofrece el doble de resistencia al torque para apretar tornillos dif\u00edciles.\nTrabaja mucho m\u00e1s r\u00e1pido\nTrabaja mucho m\u00e1s r\u00e1pido\nLa acci\u00f3","image":"assets/catalogo-054.webp"},{"id":"item-1796226405416-mlc1qtsbhoc","name":"Pinza de Electricista Truper 8 Pulgadas Largo","category":"Herramientas","cents":9898,"stock":88,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nHecha de acero forjado\nHecha de acero forjado\nEl acero forjado brinda mayor resistencia para soportar el trabajo diario pesado.\nMango de f\u00e1cil agarre\nMango de f\u00e1cil agarre\nSu dise\u00f1o permite sostenerl","image":"assets/catalogo-055.webp"},{"id":"item-1796226465009-25n27rt859s","name":"Columna Para Regadera De Hidromasaje Con Bocina Y Bluetooth ESATTO RHCO","category":"Herramientas","cents":329900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nMasaje para tu espalda\nMasaje para tu espalda\nLos 36 hidrojets integrados relajan la tensi\u00f3n de tu espalda alta y baja.\nM\u00fasica en la ducha\nM\u00fasica en la ducha\nEscucha tu m\u00fasica de forma inal\u00e1mbrica co","image":"assets/catalogo-056.webp"},{"id":"item-1796226510250-1ghwhlmdrg8j","name":"iPad Apple MD4E4CL/A A16 A16 128 GB rosa","category":"Electr\u00f3nica","cents":799900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nEspacio Para Tus Archivos\nEspacio Para Tus Archivos\nGuarda fotos, videos y aplicaciones con tus 128 GB.\nTrabaja Sin Interrupciones\nTrabaja Sin Interrupciones\nEl chip A16 ofrece rendimiento r\u00e1pido par","image":"assets/catalogo-057.webp"},{"id":"item-1796226539721-d7mn9n6x9dv","name":"Apple iPad 9 64GB Gris Reacondicionado","category":"Electr\u00f3nica","cents":299900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nPantalla que se adapta\nPantalla que se adapta\nLa tecnolog\u00eda True Tone ajusta los colores al entorno para que no canses tus ojos.\nSin interrupciones al usarlo\nSin interrupciones al usarlo\nEl chip A13","image":"assets/catalogo-058.webp"},{"id":"item-1796226579583-l4vb5vinvk","name":"Laptop Gamer MSI Thin A15 15.6\" FHD 144Hz AMD Ryzen 5-7535HS 8GB RAM 512GB SSD NVIDIA GeFo","category":"Electr\u00f3nica","cents":1399900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nGr\u00e1ficos fluidos y realistas\nGr\u00e1ficos fluidos y realistas\nLa tarjeta RTX 4050 con trazado de rayos mejora la iluminaci\u00f3n en tus juegos.\nMovimientos suaves en pantalla\nMovimientos suaves en pantalla\nL","image":"assets/catalogo-059.webp"},{"id":"item-1796226617360-cki960o44vp","name":"Laptop Acer Aspire Lite 15.6\" FHD IPS Intel Core 3 8GB RAM 128GB SSD Windows 11 Home","category":"Electr\u00f3nica","cents":439900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nF\u00e1cil de llevar\nF\u00e1cil de llevar\nSu dise\u00f1o ligero te permite transportarla f\u00e1cilmente a la escuela o al trabajo.\nPantalla grande y clara\nPantalla grande y clara\nLa pantalla Full HD de 15.6 pulgadas mu","image":"assets/catalogo-060.webp"},{"id":"item-1796226651823-mh7lwfi84d","name":"Tablet 10.1 pulgadas TCL TAB 10L Gen 3 4GB RAM 64GB ROM Negro","category":"Electr\u00f3nica","cents":199900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nPantalla de 10.1 Pulgadas\nPantalla de 10.1 Pulgadas\nSu panel IPS te ofrece suficiente espacio para estudiar, leer y ver tus series.\nGuarda Todo Sin Problemas\nGuarda Todo Sin Problemas\nTiene 64 GB de","image":"assets/catalogo-061.webp"},{"id":"item-1796226696519-wg1mp1ht8go","name":"Paquete instax mini 13 Azul","category":"Electr\u00f3nica","cents":139900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\n\u00bfPor qu\u00e9 dejar tus mejores momentos atrapados en tu celular? Transforma tu d\u00eda a d\u00eda en recuerdos f\u00edsicos y llenos de vida con la nueva instax mini 13. Este paquete exclusivo de nuestra tienda oficia","image":"assets/catalogo-062.webp"},{"id":"item-1796226731585-ozj5l7c0xl","name":"C\u00e1mara R\u00e9flex Digital Nikon D7500 con Lente de 18-140 Mm Modelo Internacional","category":"Electr\u00f3nica","cents":1329900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nLa c\u00e1mara r\u00e9flex digital Nikon D7500 con lente de 18-140 mm es una DSLR de formato DX dise\u00f1ada para fot\u00f3grafos y vide\u00f3grafos que buscan versatilidad y rendimiento. Cuenta con un sensor CMOS de 20,9 m","image":"assets/catalogo-063.webp"},{"id":"item-1796226768351-ida0zqul0wn","name":"C\u00e1mara digital KODAK PIXPRO Friendly Zoom FZ45-RD 16MP Roja","category":"Electr\u00f3nica","cents":179900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nFotos de cerca claras\nFotos de cerca claras\nEl zoom \u00f3ptico de 4x te permite capturar detalles lejanos con total nitidez.\nCaptura paisajes m\u00e1s amplios\nCaptura paisajes m\u00e1s amplios\nEl lente gran angula","image":"assets/catalogo-064.webp"},{"id":"item-1796226811386-7tu0u6t9496","name":"C\u00e1mara Inteligente EZVIZ H3C Color con WIFI 2MP Blanco","category":"Electr\u00f3nica","cents":89900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nGraba a color de noche\nGraba a color de noche\nMira detalles claros y coloridos en la completa oscuridad.\nResiste el clima exterior\nResiste el clima exterior\nSu dise\u00f1o con certificaci\u00f3n IP67 la proteg","image":"assets/catalogo-065.webp"},{"id":"item-1796226842905-em5l0ebl368","name":"Barredora al vac\u00edo Sunnimix Limpiador de alfombras Escoba el\u00e9ctrica humidificador para alf","category":"Electr\u00f3nica","cents":79900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nProducto de importaci\u00f3n $$Descripci\u00f3n:$$ El de barrido dom\u00e9stico inteligente tiene uso tanto como en h\u00famedo, operaci\u00f3n simple solo bot\u00f3n, adecuado para la limpieza de hogares y oficinas.$$ Toallitas","image":"assets/catalogo-066.webp"},{"id":"item-1796226887753-2hpwe4kl8o1","name":"Pack DJI Mini 5 Pro Vuela M\u00e1s Plus con DJI RC 2, dron con c\u00e1mara, CMOS de 1 pulgada, Dron","category":"Electr\u00f3nica","cents":1900000,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nM\u00e1s tiempo de vuelo\nM\u00e1s tiempo de vuelo\nDisfruta de hasta 52 minutos de vuelo continuo con la bater\u00eda inteligente Plus.\nVideos n\u00edtidos y vibrantes\nVideos n\u00edtidos y vibrantes\nSu sensor de una pulgada","image":"assets/catalogo-067.webp"},{"id":"item-1796226926361-yplsgullzof","name":"Dron de control remoto con c\u00e1mara \u00fanica, cuadric\u00f3ptero plegable sin cabeza","category":"Electr\u00f3nica","cents":59900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nDescripci\u00f3n: El dron a\u00e9reo est\u00e1 equipado con c\u00e1maras de alta definici\u00f3n. Estas c\u00e1maras proporcionan fotos y videos de alta resoluci\u00f3n, lo que permite a los usuarios capturar cada detalle y disfrutar","image":"assets/catalogo-068.webp"},{"id":"item-1796226962439-r65mrk8xzs","name":"Snaptain SP510 GPS Camera Foldable Drone - Dron Plegable con Camara","category":"Electr\u00f3nica","cents":329900,"stock":90,"description":"Caracter\u00edsticas Principales del Art\u00edculo\nDron de Radio Control","image":"assets/catalogo-069.webp"}];

const $ = id => document.getElementById(id);
const money = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
const m = cents => money.format(cents / 100);
const catalogKey = 'electroshop.catalog.publicado.v3';
const shippingKey = 'electroshop.shipping.v1';
const defaultShipping = 14900;
const cartKey = 'electroshop.cart.v1';
function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
let shipping = read(shippingKey, defaultShipping);
let catalog = read(catalogKey, examples);
let cart = read(cartKey, {});
let category = '';
let editing = null;
let photo = '';
let photoRequest = 0;
let noticeTimer;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function button(label, action, className) {
  const node = element('button', label, className);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
}

function notice(message) {
  $('notice').textContent = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => $('notice').textContent = '', 3000);
}

function normalize(value) {
  return value.toLocaleLowerCase('es-MX').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function renderShop() {
  for (const control of $('categories').children) {
    control.setAttribute('aria-pressed', String(control.dataset.category === category));
  }
  $('catalog-title').textContent = category || 'Explora el catálogo';
  const query = normalize($('search').value.trim());
  const shown = catalog.filter(product => (!category || product.category === category) &&
    normalize([product.name, product.category, product.description].join(' ')).includes(query));
  if ($('sort').value === 'low') shown.sort((a, b) => a.cents - b.cents);
  if ($('sort').value === 'high') shown.sort((a, b) => b.cents - a.cents);
  if ($('sort').value === 'name') shown.sort((a, b) => a.name.localeCompare(b.name, 'es-MX'));
  $('results').textContent = shown.length === 1 ? '1 producto' : shown.length + ' productos';
  const cards = shown.map(product => {
    const card = element('article', undefined, 'card');
    const img = element('img');
    img.src = product.image || 'assets/placeholder.webp';
    img.alt = '';
    img.loading = 'lazy';
    img.onerror = () => {
      img.onerror = null;
      img.src = 'assets/placeholder.webp';
    };
    const content = element('div', undefined, 'card-content');
    const add = button(product.stock ? 'Agregar al carrito' : 'Agotado', () => changeCart(product.id, 1), 'primary');
    add.disabled = product.stock === 0;
    content.append(element('small', product.category), element('h3', product.name),
      element('p', product.description, 'muted'), element('p', m(product.cents), 'price'),
      element('small', product.stock ? product.stock + ' disponibles' : 'Sin existencias'), add);
    card.append(img, content);
    return card;
  });
  $('products').replaceChildren(...(cards.length ? cards : [element('p', 'No encontramos productos con esos filtros.', 'empty')]));
}

function reconcileCart() {
  cart = Object.fromEntries(catalog.filter(product => product.stock && Number.isInteger(cart[product.id]) && cart[product.id] > 0)
    .map(product => [product.id, Math.min(cart[product.id], product.stock)]));
}

function renderCart() {
  let total = 0;
  let count = 0;
  const rows = [];
  for (const product of catalog) {
    const quantity = cart[product.id];
    if (!quantity) continue;
    count += quantity;
    total += product.cents * quantity;
    const row = element('div', undefined, 'row');
    const info = element('div', undefined, 'row-info');
    info.append(element('strong', product.name), element('div', m(product.cents) + ' por unidad', 'muted'));
    const controls = element('div', undefined, 'actions');
    const minus = button('−', () => changeCart(product.id, -1));
    minus.setAttribute('aria-label', 'Restar una unidad de ' + product.name);
    const plus = button('+', () => changeCart(product.id, 1));
    plus.setAttribute('aria-label', 'Sumar una unidad de ' + product.name);
    plus.disabled = quantity >= product.stock;
    controls.append(minus, element('span', String(quantity)), plus,
      button('Quitar', () => changeCart(product.id, -quantity), 'danger'));
    row.append(info, controls);
    rows.push(row);
  }
  $('count').textContent = count;
  const shippingCost = count ? shipping : 0;
  $('subtotal').textContent = 'Productos · ' + m(total);
  $('shipping-line').textContent = 'Envío nacional · ' + m(shippingCost);
  $('total').textContent = 'Total · ' + m(total + shippingCost) + ' MXN';
  $('start-order').disabled = !count;
  $('confirm-order').disabled = !count;
  $('order-breakdown').textContent = m(total) + ' en productos + ' + m(shippingCost) +
    ' de envío = ' + m(total + shippingCost) + ' MXN';
  $('cart-items').replaceChildren(...(rows.length ? rows : [element('p', 'Tu carrito está vacío.')]));
}

function changeCart(id, delta) {
  const product = catalog.find(item => item.id === id);
  const quantity = (cart[id] || 0) + delta;
  if (quantity > product.stock) return notice('Ya agregaste todas las unidades disponibles.');
  const updated = { ...cart };
  if (quantity > 0) updated[id] = quantity;
  else delete updated[id];
  try { localStorage.setItem(cartKey, JSON.stringify(updated)); }
  catch { return alert('El navegador no pudo guardar el carrito.'); }
  cart = updated;
  renderCart();
  if (!$('cart').open && delta > 0) notice('Producto agregado al carrito.');
}

function feedback(message) {
  $('admin-feedback').textContent = message;
}

function previewPhoto() {
  $('image-preview').hidden = !photo;
  $('remove-photo').hidden = !photo;
  if (photo) $('image-preview').src = photo;
  else $('image-preview').removeAttribute('src');
}

function edit(product) {
  photoRequest++;
  $('save-product').disabled = false;
  $('editor').reset();
  editing = product?.id ?? null;
  photo = product?.image ?? '';
  $('editor-title').textContent = product ? 'Editar producto' : 'Agregar producto';
  $('product-name').value = product?.name ?? '';
  $('product-category').value = product?.category ?? categories[0];
  $('product-price').value = product ? product.cents / 100 : '';
  $('product-stock').value = product?.stock ?? '';
  $('product-description').value = product?.description ?? '';
  previewPhoto();
}

function saveCatalog(next) {
  try { localStorage.setItem(catalogKey, JSON.stringify(next)); }
  catch {
    feedback('No se pudo guardar el catálogo. Libera espacio o usa fotos más pequeñas e inténtalo de nuevo.');
    return false;
  }
  catalog = next;
  reconcileCart();
  renderShop();
  renderCart();
  renderAdmin();
  return true;
}

function renderAdmin() {
  const rows = catalog.map(product => {
    const row = element('div', undefined, 'row');
    const info = element('div', undefined, 'row-info');
    info.append(element('strong', product.name), element('div', m(product.cents) + ' · ' + product.stock + ' en inventario', 'muted'));
    const actions = element('div', undefined, 'actions');
    actions.append(button('Editar', () => {
      edit(product);
      feedback('');
      $('product-name').focus();
    }), button('Eliminar', () => {
      if (!confirm('¿Eliminar «' + product.name + '» del catálogo?')) return;
      if (saveCatalog(catalog.filter(item => item.id !== product.id))) {
        if (editing === product.id) edit();
        feedback('Producto eliminado.');
      }
    }, 'danger'));
    row.append(info, actions);
    return row;
  });
  $('admin-list').replaceChildren(...(rows.length ? rows : [element('p', 'El catálogo está vacío.')]));
}

$('editor').addEventListener('submit', event => {
  event.preventDefault();
  const name = $('product-name').value.trim();
  if (!name) return feedback('Escribe el nombre del producto.');
  const product = {
    id: editing || 'item-' + Date.now() + '-' + Math.random().toString(36).slice(2),
    name, category: $('product-category').value,
    cents: Math.round(Number($('product-price').value) * 100),
    stock: Number($('product-stock').value),
    description: $('product-description').value.trim(), image: photo
  };
  const next = editing ? catalog.map(item => item.id === editing ? product : item) : [...catalog, product];
  if (saveCatalog(next)) {
    edit();
    feedback('Producto guardado.');
  }
});

$('product-image').addEventListener('change', async event => {
  const request = ++photoRequest;
  const file = event.target.files[0];
  $('save-product').disabled = Boolean(file);
  if (!file) return;
  const url = URL.createObjectURL(file);
  try {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) throw Error();
    const img = new Image();
    await new Promise((resolve, reject) => {
      img.onload = resolve;
      img.onerror = reject;
      img.src = url;
    });
    if (request !== photoRequest) return;
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 640 / Math.max(img.naturalWidth, img.naturalHeight));
    canvas.width = Math.max(1, Math.round(img.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(img.naturalHeight * scale));
    const context = canvas.getContext('2d');
    context.fillStyle = 'white';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, 0, 0, canvas.width, canvas.height);
    photo = canvas.toDataURL('image/jpeg', .8);
    previewPhoto();
    feedback('');
  } catch {
    if (request === photoRequest) {
      event.target.value = '';
      feedback('Elige una foto JPG, PNG o WebP válida de hasta 20 MB.');
    }
  } finally {
    URL.revokeObjectURL(url);
    if (request === photoRequest) $('save-product').disabled = false;
  }
});

$('remove-photo').onclick = () => {
  photoRequest++;
  $('save-product').disabled = false;
  photo = '';
  $('product-image').value = '';
  previewPhoto();
};
$('new-product').onclick = () => { edit(); feedback(''); };
$('open-admin').onclick = () => { $('shipping-price').value = shipping / 100; edit(); feedback(''); renderAdmin(); $('admin').showModal(); };
const states = ['Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas',
  'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México',
  'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit',
  'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí',
  'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'];
for (const state of states) $('order-state').append(element('option', state));

$('shipping-form').onsubmit = event => {
  event.preventDefault();
  const cents = Math.round(Number($('shipping-price').value) * 100);
  try { localStorage.setItem(shippingKey, JSON.stringify(cents)); }
  catch { return feedback('El navegador no pudo guardar la tarifa.'); }
  shipping = cents;
  renderCart();
  feedback('Tarifa de envío guardada.');
};
$('start-order').onclick = () => {
  $('cart').close();
  $('order-form').hidden = false;
  $('order-result').hidden = true;
  $('order').showModal();
};
$('back-cart').onclick = () => {
  $('order').close();
  $('cart').showModal();
};
$('order').addEventListener('close', () => {
  $('order-form').reset();
  $('order-result').replaceChildren();
});

$('open-cart').onclick = () => { renderCart(); $('cart').showModal(); };
document.querySelectorAll('[data-close]').forEach(control => {
  control.onclick = () => control.closest('dialog').close();
});

$('export').onclick = () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify({ version: 1, products: catalog }, null, 2)],
    { type: 'application/json' }));
  const link = element('a');
  link.href = url;
  link.download = 'ElectroShop-catalogo.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
};
$('import').onclick = () => $('backup').click();

function validProduct(product) {
  return product && typeof product.id === 'string' && /^(demo-|item-)[a-z0-9-]+$/.test(product.id) &&
    typeof product.name === 'string' && product.name.trim() && product.name.length <= 90 &&
    categories.includes(product.category) && Number.isInteger(product.cents) &&
    product.cents >= 0 && product.cents <= 999999900 &&
    Number.isInteger(product.stock) && product.stock >= 0 && product.stock <= 999999 &&
    typeof product.description === 'string' && product.description.length <= 240 &&
    typeof product.image === 'string' &&
    (!product.image || /^(assets\/(?:product-[0-7]|catalogo-[0-9]{3})\.webp|data:image\/jpeg;base64,[a-z0-9+/=]+)$/i.test(product.image));
}
$('backup').onchange = async event => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  try {
    if (file.size > 12 * 1024 * 1024) throw Error();
    const data = JSON.parse(await file.text());
    if (data.version !== 1 || !Array.isArray(data.products) || !data.products.every(validProduct) ||
      new Set(data.products.map(product => product.id)).size !== data.products.length) throw Error();
    if (confirm('¿Reemplazar el catálogo actual por el de este respaldo?') && saveCatalog(data.products)) {
      edit();
      feedback('Respaldo restaurado.');
    }
  } catch { feedback('El archivo no es un respaldo válido de ElectroShop.'); }
};

$('explore').onclick = () => $('catalog').scrollIntoView({ behavior: 'smooth' });
$('home').onclick = event => {
  event.preventDefault();
  category = '';
  $('search').value = '';
  $('sort').value = '';
  renderShop();
  window.scrollTo({ top: 0 });
};
$('search').addEventListener('input', () => { category = ''; renderShop(); });
$('sort').addEventListener('change', renderShop);
for (const name of ['', ...categories]) {
  const control = button(name || 'Todos', () => {
    category = name;
    $('search').value = '';
    renderShop();
    $('catalog').scrollIntoView({ behavior: 'smooth' });
  });
  control.dataset.category = name;
  $('categories').append(control);
}
for (const name of categories) $('product-category').append(element('option', name));
window.addEventListener('storage', event => {
  if (event.key === shippingKey || event.key === null) {
    shipping = read(shippingKey, defaultShipping);
    $('shipping-price').value = shipping / 100;
    renderCart();
  }
  if (event.key !== catalogKey && event.key !== cartKey && event.key !== null) return;
  catalog = read(catalogKey, examples);
  cart = read(cartKey, {});
  reconcileCart();
  renderShop();
  renderCart();
  renderAdmin();
  if (editing && !catalog.some(item => item.id === editing)) {
    edit();
    feedback('El producto que estabas editando se eliminó en otra pestaña.');
  }
});
reconcileCart();
renderShop();
renderCart();
