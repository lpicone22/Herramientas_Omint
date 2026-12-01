/* ==========================================================================
   PRECIOS Y CONFIGURACIÓN
   --------------------------------------------------------------------------
   Este es el ÚNICO archivo que hay que tocar cuando cambian los precios.
   Valores = cuota mensual sin descuento ni IVA (tomados del Excel).
   ========================================================================== */

window.CONFIG = {
  vigencia: "Pyme hasta 10 cápitas",

  // Valores por defecto del formulario
  descuento: 20,          // % descuento inicial
  iva: 10.5,              // % IVA automático cuando NO hay aporte
  ivaAdicional: 10.5,     // % que se suma si "no registra impuestos activos"
  aporteReciboPct: 3,     // % aporte que figura en el recibo (fijo)
  aporteEmpleadorPct: 4.5,// % aporte del empleador (fijo)
  maxPlanes: 3,           // planes que entran en la imagen

  // Planes tildados al abrir el cotizador
  planesPorDefecto: ["Plan 4021_22", "Plan 4500_23", "Plan 6500_21"],

  observaciones:
`Descuento del 20% durante los primeros doce meses contados a partir de la fecha de contratación`
};

/* grupo: "sin" = sin copagos | "con" = con copagos | "otros"
   copagos: true / false / null (null = se muestra "Consultar")            */
window.PLANES = {
  "Plan 2500_24":       { grupo: "sin",     copagos: false, "18_25":  127756, "26_35":  164091, "36_54":  215948, "55_59":  366092, "60_plus":  631973, child1:  111266, child2plus:   95976 },
  "Plan 4021_22":       { grupo: "sin",     copagos: false, "18_25":  128313, "26_35":  176416, "36_54":  217992, "55_59":  376170, "60_plus":  633929, child1:  111556, child2plus:   96355 },
  "Plan 4500_23":       { grupo: "sin",     copagos: false, "18_25":  144338, "26_35":  176773, "36_54":  245634, "55_59":  423403, "60_plus":  713779, child1:  125366, child2plus:  108684 },
  "Plan 6500_21":       { grupo: "sin",     copagos: false, "18_25":  203739, "26_35":  291306, "36_54":  341208, "55_59":  571783, "60_plus":  851389, child1:  177725, child2plus:  154587 },
  "Plan 8500_21":       { grupo: "sin",     copagos: false, "18_25":  350318, "26_35":  466638, "36_54":  614173, "55_59":  856043, "60_plus": 1166556, child1:  306957, child2plus:  267896 },

  "Plan 2500_20":       { grupo: "con",     copagos: true , "18_25":   91615, "26_35":  125439, "36_54":  163953, "55_59":  309891, "60_plus":  452116, child1:   87090, child2plus:   78379 },
  "Plan 4021_20":       { grupo: "con",     copagos: true , "18_25":   93334, "26_35":  126678, "36_54":  163903, "55_59":  312442, "60_plus":  460509, child1:   86672, child2plus:   80894 },
  "Plan 4500_20":       { grupo: "con",     copagos: true , "18_25":  107121, "26_35":  143398, "36_54":  189235, "55_59":  362513, "60_plus":  531731, child1:  101331, child2plus:   94915 },
  "Plan 6500_20":       { grupo: "con",     copagos: true , "18_25":  130554, "26_35":  183524, "36_54":  225398, "55_59":  436437, "60_plus":  622214, child1:  121735, child2plus:  114029 },

  "Plan COMUNIDAD_SC":  { grupo: "otros",   copagos: null , "18_25":  108590, "26_35":  139474, "36_54":  183554, "55_59":  311179, "60_plus":  537174, child1:   94580, child2plus:   81579 }
};
