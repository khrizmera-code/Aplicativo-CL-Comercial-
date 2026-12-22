const CAMPOS = {segmento:'Nombre del cliente', empresa:'Empresa de servicios públicos', nuevo_prestador:'Nuevo prestador',
  ciudad:'Ciudad de la carta', municipio:'Municipio', departamento:'Departamento', fecha_documento:'Fecha del documento',
  fecha_radicacion:'Fecha de radicación', direccion_notificacion:'Dirección de notificación (vacío = la de cada suscriptor)'};

function carta_(s, p) {
  const L = '______________';
  const nombre = p.nombre || L, cedula = p.cedula || L;
  const dir = [s.direccion, p.unidad].filter(String).filter(x => x && x !== 'undefined').join(', ');
  const contrato = s.contrato || p.contrato || L;
  const lugar = `${dir} de ${s.municipio} ${s.departamento}`;
  const E = s.empresa;
  return [
    `${s.ciudad}, ${s.fecha_documento}`,
    `Señores,\n${E}\n${s.ciudad}`,
    `Referencia: Derecho de petición Articulo 23 C.N. – Solicitud de desvinculación del servicio público de aseo`,
    `Cordial Saludo,`,
    `${nombre}, identificado con cédula de ciudadanía número ${cedula}, actuando en calidad de usuario y/suscriptor del inmueble ubicado en la ${lugar}, identificado con la cuenta contrato No. ${contrato}, a través del presente escrito manifiesto a ustedes que en ejercicio de mi derecho a la libre elección del prestador de servicios públicos domiciliarios, consagrado en el artículo 9 numeral 2 de la ley 142 de 1994, he decidido dar por terminado el contrato de prestación del servicio público domiciliario de aseo en todos los componentes celebrado con ustedes, teniendo como fundamento la Constitución Nacional, la Ley 142 de 1944, e Decreto 1077 de 2015, las resoluciones de la Comisión de Regulación de Agua Potable y Saneamiento Básico – CRA y demás normas que regulan la materia.`,
    `Teniendo en cuenta mi decisión solicito se garantice el debido proceso para la terminación anticipada del contrato del servicio público de aseo, y en efecto, hacerla efectiva conforme a los términos del Contrato de Condiciones Uniformes, en consecuencia, les solicito se expida la paz y salvo correspondiente y sea anexado a esta petición.`,
    `Para estos efectos, se anexa al presente documento los requisitos establecidos en el del Decreto 1077 de 2015, así:`,
    `1. "Presentar solicitud ante la persona prestadora, en la cual manifieste su voluntad de desvincularse, cumpliendo para ello con el término de preaviso contemplado en el contrato del servicio público de aseo, el cual no podrá ser superior a dos meses conforme al numeral 21 art.133 de la Ley 142 de 1994".`,
    `Para efectos de este requisito, se presenta este documento que contiene la solicitud de desvinculación a partir del ${s.fecha_radicacion}; por lo que el termino de preaviso aquí contenido corresponde al máximo establecido en la normatividad, es decir, dos meses, desde la presentación de este documento.`,
    `2. "Acreditar que va a celebrar un nuevo contrato con otra persona prestadora del servicio público de aseo. En este caso, la solicitud de desvinculación deberá ir acompañada de la constancia del nuevo prestador en la que manifieste su disponibilidad para prestar el servicio público de aseo al solicitante determinando la identificación del predio que será atendido."`,
    `Se adjunta a esta solicitud la constancia expedida por la empresa ${s.nuevo_prestador}, en calidad de nuevo prestador con el que se va a celebrar contrato de servicio público de aseo, en el que se certifica la disponibilidad inmediata para prestar el servicio público de aseo en el inmueble ubicado en la ${lugar}.`,
    `3. "En los casos en que no se vaya a vincular a un nuevo prestador, acreditar que dispone de otras alternativas que no causan perjuicios a la comunidad, conforme a lo establecido en el parágrafo del artículo 16 de la Ley 142 de 1994."`,
    `No aplica este requisito toda vez que nos vamos a vincular a un prestador del servicio público de aseo.`,
    `4. "Estar a paz y salvo con la persona prestadora a la cual solicita la terminación anticipada del contrato o haber celebrado un convenio de pago respecto de las obligaciones económicas a su cargo. Si a la fecha de solicitud de terminación del contrato la persona se encuentra a paz y salvo, pero se generan obligaciones con respecto a la fecha efectiva de terminación del contrato, el pago de tales obligaciones deberá pactarse en un acuerdo de pago y expedir el respectivo paz y salvo al momento de la solitud de terminación." (Subrayado y negrilla fuera del texto).`,
    `Manifiesto que a la fecha de la presentación de esta solicitud de desvinculación me encuentro a paz y salvo por todo concepto con la persona prestadora respecto de las obligaciones económicas a mi cargo, en efecto, solicito a ${E} la expedición de la paz y salvo.`,
    `Así mismo, solicito a ${E} la que dentro del término establecido en el inciso 8 del Artículo 2.3.2.2.4.2.110 del Decreto 1077 de 2015, en concordancia con el Artículo 158 de la Ley 142 de 1994, es decir, dentro de los quince (15) días hábiles para tramitar y resolver de fondo la solicitud de terminación anticipada del contrato, se realice la citación a su centro de atención al usuario para suscribir el acuerdo de pago de las obligaciones que se generen hasta la fecha efectiva de terminación del contrato.`,
    `Con lo anterior, doy cumplimiento a los requisitos legales exigidos, e informo a ustedes que no existe ningún tercero afectado en mi decisión de dar por terminado el contrato de presentación del servicio público de aseo con la empresa ${E}`,
    `Comunicaciones o notificaciones de su empresa serán recibidas en la ${s.direccion_notificacion}.`,
    `Atentamente,`
  ];
}


const $ = id => document.getElementById(id);
