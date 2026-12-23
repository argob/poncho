/**
 * Listado de colores colores www.argentina.gob.ar
 *
 * MIT License
 *
 * Copyright (c) 2024 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
const ponchoColorDefinitionsList = [{"name": "argentina.gob.ar", "space": "arg", "hidden_space": false, "description": "", "data": [{"scope": "arg", "name": "Azul principal", "group": "primary", "color": {"900": "#232D4F", "800": "#2C3C5F", "700": "#354B6E", "600": "#3E5A7E", "500": "#5A7290", "400": "#7589A3", "300": "#91A1B5", "200": "#ACB8C8", "100": "#C8D0DA", "50": "#E3E7ED"}, "instance": [{"name": "Azul", "code": "arg-azul", "description": "Color principal", "scope": "arg", "related_color": "900", "parent_group": "primary", "color": "#232D4F", "variant": [{"variant": "half", "color": "#9296A7", "name": "Azul medio tono", "code": "arg-azul-half"}, {"variant": "lighter", "color": "#C8D0DA", "name": "Azul muy claro", "code": "arg-azul-lighter"}], "alias": [{"code": "arg-azul", "exclude": false}, {"code": "primary", "exclude": true}, {"code": "azul", "exclude": true}, {"code": "azul-marino", "exclude": true}, {"code": "primary-alt", "exclude": true}, {"code": "arg-primary", "exclude": true}]}, {"name": "Azul cobalto", "code": "arg-secundario", "description": "", "scope": "arg", "related_color": "600", "parent_group": "primary", "color": "#3E5A7E", "variant": [], "alias": [{"code": "arg-secundario", "exclude": false}, {"code": "secondary", "exclude": true}, {"code": "secundario", "exclude": true}]}, {"name": "Primary light", "code": "arg-primary-light", "description": "", "scope": "arg", "related_color": "50", "parent_group": "primary", "color": "#E3E7ED", "variant": [], "alias": [{"code": "arg-primary-light", "exclude": false}, {"code": "primary-light", "exclude": true}]}, {"name": "Azul acero", "code": "arg-info", "description": "", "scope": "arg", "related_color": "500", "parent_group": "primary", "color": "#5A7290", "variant": [{"variant": "lighter", "color": "#E3E7ED", "name": "Azul acero muy claro", "code": "arg-info-lighter"}], "alias": [{"code": "arg-info", "exclude": false}, {"code": "info", "exclude": true}]}]}, {"scope": "arg", "name": "Verde", "group": "verde", "color": {"50": "#F1F5D7", "100": "#DEE8A3", "200": "#CCDB6E", "300": "#B9CE39", "400": "#93B727", "500": "#6EA015", "600": "#4E8F24", "700": "#2E7D33", "800": "#27692A", "900": "#1F5421"}, "instance": [{"name": "Verde", "code": "arg-verde", "description": "", "scope": "arg", "related_color": "700", "parent_group": "verde", "color": "#2E7D33", "variant": [{"variant": "light", "color": "#6EA015", "name": "Verde claro", "code": "arg-verde-light"}, {"variant": "half", "color": "#96BE99", "name": "Verde medio tono", "code": "arg-verde-half"}, {"variant": "dark", "color": "#1F5421", "name": "Verde oscuro", "code": "arg-verde-dark"}], "alias": [{"code": "arg-verde", "exclude": false}, {"code": "success", "exclude": true}, {"code": "verde", "exclude": true}]}, {"name": "Verd\u00edn", "code": "arg-verdin", "description": "", "scope": "arg", "related_color": "500", "parent_group": "verde", "color": "#6EA015", "variant": [{"variant": "light", "color": "#B9CE39", "name": "Verd\u00edn claro", "code": "arg-verdin-light"}, {"variant": "dark", "color": "#2E7D33", "name": "Verd\u00edn oscuro", "code": "arg-verdin-dark"}], "alias": [{"code": "arg-verdin", "exclude": false}, {"code": "verdin", "exclude": true}]}, {"name": "Lima", "code": "arg-lima", "description": "", "scope": "arg", "related_color": "300", "parent_group": "verde", "color": "#B9CE39", "variant": [{"variant": "light", "color": "#DEE8A3", "name": "Lima claro", "code": "arg-lima-light"}, {"variant": "dark", "color": "#6EA015", "name": "Lima oscuro", "code": "arg-lima-dark"}], "alias": [{"code": "arg-lima", "exclude": false}, {"code": "limon", "exclude": true}, {"code": "lima", "exclude": true}]}]}, {"scope": "arg", "name": "Amarillo", "group": "amarillo", "color": {"50": "#FFFAE8", "100": "#FFF1C0", "200": "#FFE997", "300": "#FFE06E", "400": "#FFD745", "500": "#FFCE1C", "600": "#D8AE18", "700": "#B18F15", "800": "#8A6F12", "900": "#634F0E"}, "instance": [{"name": "Ma\u00edz", "code": "arg-maiz", "description": "", "scope": "arg", "related_color": "500", "parent_group": "amarillo", "color": "#FFCE1C", "variant": [{"variant": "light", "color": "#FFE997", "name": "Ma\u00edz claro", "code": "arg-maiz-light"}, {"variant": "dark", "color": "#B18F15", "name": "Ma\u00edz oscuro", "code": "arg-maiz-dark"}], "alias": [{"code": "arg-maiz", "exclude": false}, {"code": "maiz", "exclude": true}]}]}, {"scope": "arg", "name": "Fucsia", "group": "fucsia", "color": {"50": "#FCDDE6", "100": "#F8B6C9", "200": "#F48EAB", "300": "#F16798", "400": "#ED3F85", "500": "#EC407A", "600": "#D72C6B", "700": "#C2185B", "800": "#9A144A", "900": "#721038"}, "instance": [{"name": "Ar\u00e1ndano", "code": "arg-arandano", "description": "", "scope": "arg", "related_color": "700", "parent_group": "fucsia", "color": "#C2185B", "variant": [{"variant": "light", "color": "#EC407A", "name": "Ar\u00e1ndano claro", "code": "arg-arandano-light"}, {"variant": "dark", "color": "#721038", "name": "Ar\u00e1ndano oscuro", "code": "arg-arandano-dark"}, {"variant": "half", "color": "#E18CAD", "name": "Ar\u00e1ndano medio tono", "code": "arg-arandano-half"}, {"variant": "lighter", "color": "#FCDDE6", "name": "Ar\u00e1ndano muy claro", "code": "arg-arandano-lighter"}], "alias": [{"code": "arg-arandano", "exclude": false}, {"code": "arandano", "exclude": true}]}, {"name": "Fucsia", "code": "arg-fucsia", "description": "", "scope": "arg", "related_color": "500", "parent_group": "fucsia", "color": "#EC407A", "variant": [{"variant": "light", "color": "#F16798", "name": "Fucsia claro", "code": "arg-fucsia-light"}, {"variant": "dark", "color": "#9A144A", "name": "Fucsia oscuro", "code": "arg-fucsia-dark"}], "alias": [{"code": "arg-fucsia", "exclude": false}, {"code": "cereza", "exclude": true}, {"code": "fucsia", "exclude": true}]}, {"name": "Rosado", "code": "arg-rosado", "description": "", "scope": "arg", "related_color": "200", "parent_group": "fucsia", "color": "#F48EAB", "variant": [{"variant": "light", "color": "#FCDDE6", "name": "Rosado claro", "code": "arg-rosado-light"}, {"variant": "dark", "color": "#ED3F85", "name": "Rosado oscuro", "code": "arg-rosado-dark"}, {"variant": "half", "color": "#FAC7D5", "name": "Rosado medio tono", "code": "arg-rosado-half"}], "alias": [{"code": "arg-rosado", "exclude": false}]}]}, {"scope": "arg", "name": "Violeta", "group": "violeta", "color": {"50": "#E9E6F2", "100": "#D3CEE5", "200": "#BEB5D8", "300": "#A89DCB", "400": "#9284BE", "500": "#8561B2", "700": "#6A1B99", "800": "#4B0F7A", "900": "#2C035C", "600": "#773EA5"}, "instance": [{"name": "Lavanda", "code": "arg-lavanda", "description": "", "scope": "arg", "related_color": "400", "parent_group": "violeta", "color": "#9284BE", "variant": [], "alias": [{"code": "arg-lavanda", "exclude": false}, {"code": "lavanda", "exclude": true}]}, {"name": "Uva", "code": "arg-uva", "description": "", "scope": "arg", "related_color": "700", "parent_group": "violeta", "color": "#6A1B99", "variant": [], "alias": [{"code": "arg-uva", "exclude": false}, {"code": "uva", "exclude": true}]}]}, {"scope": "arg", "name": "Negro", "group": "negro", "color": {"50": "#F0F0F0", "100": "#E9E9E9", "200": "#DDDDDD", "300": "#838383", "150": "#DEE2E6", "75": "#F2F2F2", "500": "#555555", "600": "#444444", "900": "#141414", "25": "#FFFFFF"}, "instance": [{"name": "Negro", "code": "arg-negro", "description": "Elementos b\u00e1sicos", "scope": "arg", "related_color": "900", "parent_group": "negro", "color": "#141414", "variant": [{"variant": "lighter", "color": "#F0F0F0", "name": "Negro muy claro", "code": "arg-negro-lighter"}, {"variant": "light", "color": "#DDDDDD", "name": "Gris", "code": "arg-negro-light"}], "alias": [{"code": "arg-negro", "exclude": false}, {"code": "negro", "exclude": true}, {"code": "black", "exclude": true}, {"code": "gray-base", "exclude": true}]}, {"name": "Default", "code": "arg-default", "description": "", "scope": "arg", "related_color": "300", "parent_group": "negro", "color": "#838383", "variant": [], "alias": [{"code": "arg-default", "exclude": false}, {"code": "default", "exclude": true}]}, {"name": "Gray light", "code": "arg-gray-light", "description": "", "scope": "arg", "related_color": "200", "parent_group": "negro", "color": "#DDDDDD", "variant": [], "alias": [{"code": "arg-gray-light", "exclude": false}, {"code": "gray-light", "exclude": true}]}, {"name": "Gray hover", "code": "arg-gray-hover", "description": "", "scope": "arg", "related_color": "100", "parent_group": "negro", "color": "#E9E9E9", "variant": [], "alias": [{"code": "arg-gray-hover", "exclude": false}, {"code": "gray-hover", "exclude": true}]}, {"name": "Gray hover light", "code": "arg-gray-hover-light", "description": "", "scope": "arg", "related_color": "50", "parent_group": "negro", "color": "#F0F0F0", "variant": [], "alias": [{"code": "arg-gray-hover-light", "exclude": false}, {"code": "gray-hover-light", "exclude": true}]}, {"name": "Gris intermedio", "code": "arg-gris-intermedio", "description": "", "scope": "arg", "related_color": "500", "parent_group": "negro", "color": "#555555", "variant": [], "alias": [{"code": "arg-gris-intermedio", "exclude": false}, {"code": "gray", "exclude": true}, {"code": "grisintermedio", "exclude": true}, {"code": "gris-area", "exclude": true}, {"code": "gris", "exclude": false}]}, {"name": "Gray dark", "code": "arg-gray-dark", "description": "", "scope": "arg", "related_color": "600", "parent_group": "negro", "color": "#444444", "variant": [], "alias": [{"code": "arg-gray-dark", "exclude": false}, {"code": "gray-dark", "exclude": true}]}, {"name": "Gray border", "code": "arg-gray-border", "description": "", "scope": "arg", "related_color": "150", "parent_group": "negro", "color": "#DEE2E6", "variant": [], "alias": [{"code": "arg-gray-border", "exclude": false}, {"code": "gray-border", "exclude": true}]}, {"name": "Gris niebla", "code": "arg-gris-niebla", "description": "", "scope": "arg", "related_color": "75", "parent_group": "negro", "color": "#F2F2F2", "variant": [], "alias": [{"code": "arg-gris-niebla", "exclude": false}, {"code": "gray-lighter", "exclude": true}]}, {"name": "Gray background", "code": "arg-gray-background", "description": "", "scope": "arg", "related_color": "25", "parent_group": "negro", "color": "#FFFFFF", "variant": [], "alias": [{"code": "arg-gray-background", "exclude": false}, {"code": "gray-background", "exclude": true}]}]}, {"scope": "arg", "name": "Turquesa", "group": "turquesa", "color": {"50": "#DCF1F0", "100": "#C0E5E3", "200": "#A4D9D7", "300": "#88CECB", "400": "#6CC3BE", "500": "#50B7B2", "600": "#459E99", "700": "#3B8681", "800": "#306D69", "900": "#255450"}, "instance": [{"name": "Palta", "code": "arg-palta", "description": "", "scope": "arg", "related_color": "500", "parent_group": "turquesa", "color": "#50B7B2", "variant": [{"variant": "half", "color": "#A8DBD9", "name": "Palta medio tono", "code": "arg-palta-half"}, {"variant": "lighter", "color": "#C0E5E3", "name": "Palta muy claro", "code": "arg-palta-lighter"}], "alias": [{"code": "arg-palta", "exclude": false}, {"code": "palta", "exclude": true}]}, {"name": "Verde azulado", "code": "arg-verde-azulado", "description": "", "scope": "arg", "related_color": "700", "parent_group": "turquesa", "color": "#3B8681", "variant": [], "alias": [{"code": "arg-verde-azulado", "exclude": false}, {"code": "verde-azulado", "exclude": true}, {"code": "verdeazulado", "exclude": true}]}, {"name": "Eucalipto", "code": "arg-eucalipto", "description": "", "scope": "arg", "related_color": "800", "parent_group": "turquesa", "color": "#306D69", "variant": [{"variant": "lighter", "color": "#A4D9D7", "name": "Eucalipto muy claro", "code": "arg-eucalipto-lighter"}, {"variant": "dark", "color": "#255450", "name": "Eucalipto oscuro", "code": "arg-eucalipto-dark"}], "alias": [{"code": "arg-eucalipto", "exclude": false}]}]}, {"scope": "arg", "name": "Azul", "group": "azul", "color": {"50": "#CDEBFA", "100": "#9AD7F5", "200": "#68C3EF", "300": "#35AFEA", "400": "#039BE5", "500": "#0581C6", "600": "#0767A7", "700": "#084E87", "800": "#0A3468", "900": "#0C1A49"}, "instance": [{"name": "Cielo", "code": "arg-cielo", "description": "", "scope": "arg", "related_color": "400", "parent_group": "azul", "color": "#039BE5", "variant": [], "alias": [{"code": "arg-cielo", "exclude": false}, {"code": "cielo", "exclude": true}, {"code": "celeste", "exclude": true}]}, {"name": "Escarapela", "code": "arg-escarapela", "description": "", "scope": "arg", "related_color": "200", "parent_group": "azul", "color": "#68C3EF", "variant": [], "alias": [{"code": "arg-escarapela", "exclude": false}, {"code": "escarapela", "exclude": true}, {"code": "celesteargentina", "exclude": true}, {"code": "celeste-argentina", "exclude": false}]}, {"name": "Enlace", "code": "arg-enlace", "description": "Enlace", "scope": "arg", "related_color": "600", "parent_group": "azul", "color": "#0767A7", "variant": [{"variant": "dark", "color": "#084E87", "name": "Enlace oscuro", "code": "arg-enlace-dark"}, {"variant": "light", "color": "#0581C6", "name": "Enlace claro", "code": "arg-enlace-light"}], "alias": [{"code": "arg-enlace", "exclude": false}]}]}, {"scope": "arg", "name": "Rojo", "group": "rojo", "color": {"50": "#FCDDDC", "100": "#F9BBB9", "200": "#F69896", "300": "#F27673", "400": "#EF5350", "500": "#E14543", "600": "#D43635", "700": "#C62828", "800": "#A12222", "900": "#7C1C1C"}, "instance": [{"name": "Rojo", "code": "arg-rojo", "description": "Atenci\u00f3n o peligro", "scope": "arg", "related_color": "700", "parent_group": "rojo", "color": "#C62828", "variant": [{"variant": "light", "color": "#E14543", "name": "Rojo claro", "code": "arg-rojo-light"}, {"variant": "dark", "color": "#7C1C1C", "name": "Rojo oscuro", "code": "arg-rojo-dark"}, {"variant": "lighter", "color": "#FCDDDC", "name": "Rojo muy claro", "code": "arg-rojo-lighter"}], "alias": [{"code": "arg-rojo", "exclude": false}, {"code": "danger", "exclude": true}, {"code": "rojo", "exclude": true}]}, {"name": "Tomate", "code": "arg-tomate", "description": "", "scope": "arg", "related_color": "400", "parent_group": "rojo", "color": "#EF5350", "variant": [{"variant": "light", "color": "#F69896", "name": "Tomate claro", "code": "arg-tomate-light"}, {"variant": "dark", "color": "#C62828", "name": "Tomate oscuro", "code": "arg-tomate-dark"}], "alias": [{"code": "arg-tomate", "exclude": false}, {"code": "complementary", "exclude": true}, {"code": "tomate", "exclude": true}]}]}, {"scope": "arg", "name": "Naranja", "group": "naranja", "color": {"50": "#FDE7BF", "100": "#FBCE80", "200": "#F9B640", "300": "#F79D00", "400": "#F38500", "500": "#EF6C00", "600": "#CE5701", "700": "#AE4203", "800": "#8D2D04", "900": "#6C1805"}, "instance": [{"name": "Marr\u00f3n claro", "code": "arg-marron-claro", "description": "", "scope": "arg", "related_color": "800", "parent_group": "naranja", "color": "#8D2D04", "variant": [{"variant": "light", "color": "#CE5701", "name": "Marr\u00f3n claro claro", "code": "arg-marron-claro-light"}, {"variant": "dark", "color": "#6C1805", "name": "Marr\u00f3n claro oscuro", "code": "arg-marron-claro-dark"}], "alias": [{"code": "arg-marron-claro", "exclude": false}, {"code": "marron-claro", "exclude": true}]}, {"name": "Naranja", "code": "arg-naranja", "description": "", "scope": "arg", "related_color": "500", "parent_group": "naranja", "color": "#EF6C00", "variant": [{"variant": "light", "color": "#EF6C00", "name": "Naranja claro", "code": "arg-naranja-light"}, {"variant": "dark", "color": "#6C1805", "name": "Naranja oscuro", "code": "arg-naranja-dark"}], "alias": [{"code": "arg-naranja", "exclude": false}, {"code": "naranjaoscuro", "exclude": true}, {"code": "naranja", "exclude": true}]}, {"name": "Mandarina", "code": "arg-mandarina", "description": "", "scope": "arg", "related_color": "300", "parent_group": "naranja", "color": "#F79D00", "variant": [{"variant": "light", "color": "#FBCE80", "name": "Mandarina claro", "code": "arg-mandarina-light"}, {"variant": "dark", "color": "#CE5701", "name": "Mandarina oscuro", "code": "arg-mandarina-dark"}], "alias": [{"code": "arg-mandarina", "exclude": false}, {"code": "mandarina", "exclude": true}]}]}, {"scope": "arg", "name": "Blanco", "group": "blanco", "color": {"150": "#FFFFFF"}, "instance": [{"name": "Blanco", "code": "arg-blanco", "description": "", "scope": "arg", "related_color": "150", "parent_group": "blanco", "color": "#FFFFFF", "variant": [], "alias": [{"code": "arg-blanco", "exclude": false}, {"code": "white", "exclude": true}, {"code": "arg-white", "exclude": false}]}]}, {"scope": "arg", "name": "Ocre", "group": "ocre", "color": {"50": "#FAF8ED", "100": "#F4F0DB", "200": "#EAE1B7", "300": "#E9CE8C", "400": "#E7BA61", "500": "#C98941", "600": "#AA5821", "700": "#8C2701", "800": "#6F2001", "900": "#511901"}, "instance": [{"name": "Arena", "code": "arg-arena", "description": "", "scope": "arg", "related_color": "200", "parent_group": "ocre", "color": "#EAE1B7", "variant": [{"variant": "light", "color": "#FAF8ED", "name": "Arena claro", "code": "arg-arena-light"}, {"variant": "dark", "color": "#E7BA61", "name": "Arena oscuro", "code": "arg-arena-dark"}, {"variant": "half", "color": "#F5F0DB", "name": "Arena medio tono", "code": "arg-arena-half"}], "alias": [{"code": "arg-arena", "exclude": false}]}, {"name": "Amarillo", "code": "arg-amarillo", "description": "Foco o alerta", "scope": "arg", "related_color": "400", "parent_group": "ocre", "color": "#E7BA61", "variant": [{"variant": "light", "color": "#EAE1B7", "name": "Amarillo claro", "code": "arg-amarillo-light"}, {"variant": "dark", "color": "#AA5821", "name": "Amarillo oscuro", "code": "arg-amarillo-dark"}, {"variant": "half", "color": "#F3DDB0", "name": "Amarillo medio tono", "code": "arg-amarillo-half"}], "alias": [{"code": "arg-amarillo", "exclude": false}, {"code": "warning", "exclude": true}, {"code": "amarillo", "exclude": true}, {"code": "amarillo-intenso", "exclude": true}]}, {"name": "Marr\u00f3n oscuro", "code": "arg-marron-oscuro", "description": "", "scope": "arg", "related_color": "900", "parent_group": "ocre", "color": "#511901", "variant": [], "alias": [{"code": "arg-marron-oscuro", "exclude": false}]}]}, {"scope": "arg", "name": "Morado", "group": "morado", "color": {"150": "#3A3796"}, "instance": [{"name": "Azul morado", "code": "arg-azul-morado", "description": "", "scope": "arg", "related_color": "150", "parent_group": "morado", "color": "#3A3796", "variant": [], "alias": [{"code": "arg-azul-morado", "exclude": false}]}]}]}, {"name": "MiArgentina", "space": "miarg", "hidden_space": false, "description": "", "data": [{"scope": "miarg", "name": "Azul MiArgentina", "group": "azul", "color": {"150": "#3526C3"}, "instance": [{"name": "Azul MiArgentina", "code": "miarg-azul", "description": "Azul principal para aplicaciones MiArgentina", "scope": "miarg", "related_color": "150", "parent_group": "azul", "color": "#3526C3", "variant": [{"variant": "half", "color": "#6B66CC", "name": "Azul MiArgentina medio tono", "code": "miarg-azul-half"}], "alias": [{"code": "miarg-azul", "exclude": false}]}]}, {"scope": "miarg", "name": "Celeste MiArgentina", "group": "celeste", "color": {"150": "#2CB9EE"}, "instance": [{"name": "Celeste MiArgentina", "code": "miarg-celeste", "description": "", "scope": "miarg", "related_color": "150", "parent_group": "celeste", "color": "#2CB9EE", "variant": [], "alias": [{"code": "miarg-celeste", "exclude": false}]}]}, {"scope": "miarg", "name": "Amarillo claro MiArgentina", "group": "amarillo-claro", "color": {"150": "#ffe9b8"}, "instance": [{"name": "Amarillo claro MiArgentina", "code": "miarg-amarillo-claro", "description": "", "scope": "miarg", "related_color": "150", "parent_group": "amarillo-claro", "color": "#ffe9b8", "variant": [], "alias": [{"code": "miarg-amarillo-claro", "exclude": false}]}]}, {"scope": "miarg", "name": "Rosa claro MiArgentina", "group": "rosa-claro", "color": {"150": "#EECCCF"}, "instance": [{"name": "Rosa claro MiArgentina", "code": "miarg-rosa-claro", "description": "", "scope": "miarg", "related_color": "150", "parent_group": "rosa-claro", "color": "#EECCCF", "variant": [], "alias": [{"code": "miarg-rosa-claro", "exclude": false}]}]}, {"scope": "miarg", "name": "Verde claro MiArgentina", "group": "verde-claro", "color": {"150": "#CFEEDC"}, "instance": [{"name": "Verde claro MiArgentina", "code": "miarg-verde-claro", "description": "", "scope": "miarg", "related_color": "150", "parent_group": "verde-claro", "color": "#CFEEDC", "variant": [], "alias": [{"code": "miarg-verde-claro", "exclude": false}]}]}, {"scope": "miarg", "name": "Azul oscuro MiArgentina", "group": "azul-oscuro", "color": {"150": "#222C50"}, "instance": [{"name": "Azul oscuro MiArgentina", "code": "miarg-oscuro", "description": "", "scope": "miarg", "related_color": "150", "parent_group": "azul-oscuro", "color": "#222C50", "variant": [], "alias": [{"code": "miarg-oscuro", "exclude": false}]}]}, {"scope": "miarg", "name": "Gris MiArgentina", "group": "gris", "color": {"150": "#7E848E"}, "instance": [{"name": "Gris MiArgentina", "code": "miarg-gris", "description": "", "scope": "miarg", "related_color": "150", "parent_group": "gris", "color": "#7E848E", "variant": [], "alias": [{"code": "miarg-gris", "exclude": false}]}]}, {"scope": "miarg", "name": "Celeste claro MiArgentina", "group": "celeste-claro", "color": {"150": "#BEE6F6"}, "instance": [{"name": "Celeste claro MiArgentina", "code": "miarg-celeste-claro", "description": "", "scope": "miarg", "related_color": "150", "parent_group": "celeste-claro", "color": "#BEE6F6", "variant": [], "alias": [{"code": "miarg-celeste-claro", "exclude": false}]}]}]}, {"name": "Bandera de la Rep\u00fablica Argentina", "space": "bandera", "hidden_space": false, "description": "De acuerdo al <a href=\"https://www.argentina.gob.ar/normativa/nacional/decreto-1650-2010-175328\">Decreto  1650/2010</a>, que establece las medidas, caracter\u00edsticas de la tela, colores y accesorios de la Bandera Argentina.", "data": [{"scope": "bandera", "name": "Amarillo", "group": "amarillo", "color": {"150": "#FCBF49"}, "instance": [{"name": "Amarillo Bandera", "code": "bandera-amarillo", "description": "Color amarillo oficial para la bandera Argentina", "scope": "bandera", "related_color": "150", "parent_group": "amarillo", "color": "#FCBF49", "variant": [], "alias": [{"code": "bandera-amarillo", "exclude": false}]}]}, {"scope": "bandera", "name": "Celeste", "group": "celeste", "color": {"150": "#75AADB"}, "instance": [{"name": "Celeste Bandera", "code": "bandera-celeste", "description": "Color celeste oficial para la bandera Argentina", "scope": "bandera", "related_color": "150", "parent_group": "celeste", "color": "#75AADB", "variant": [], "alias": [{"code": "bandera-celeste", "exclude": false}]}]}, {"scope": "bandera", "name": "Marr\u00f3n", "group": "marron", "color": {"150": "#843511"}, "instance": [{"name": "Marr\u00f3n Bandera", "code": "bandera-marron", "description": "Color marr\u00f3n oficial para la bandera Argentina", "scope": "bandera", "related_color": "150", "parent_group": "marron", "color": "#843511", "variant": [], "alias": [{"code": "bandera-marron", "exclude": false}]}]}]}, {"name": "Gendarmer\u00eda Nacional", "space": "gna", "hidden_space": false, "description": "", "data": [{"scope": "gna", "name": "Verde jade", "group": "verde-jade", "color": {"150": "#006666"}, "instance": [{"name": "Verde oscuro Gendarmer\u00eda", "code": "gna-verde-jade", "description": "", "scope": "gna", "related_color": "150", "parent_group": "verde-jade", "color": "#006666", "variant": [], "alias": [{"code": "gna-verde-jade", "exclude": false}, {"code": "verde-jade", "exclude": true}, {"code": "verdejade", "exclude": true}]}]}, {"scope": "gna", "name": "Verde aloe", "group": "verde-aloe", "color": {"150": "#4FBB73"}, "instance": [{"name": "Verde claro Gendarmer\u00eda", "code": "gna-verde-aloe", "description": "", "scope": "gna", "related_color": "150", "parent_group": "verde-aloe", "color": "#4FBB73", "variant": [], "alias": [{"code": "gna-verde-aloe", "exclude": false}, {"code": "verde-aloe", "exclude": true}]}]}, {"scope": "gna", "name": "Verde cemento", "group": "verde-cemento", "color": {"150": "#B4BEBA"}, "instance": [{"name": "Gris Gendarmer\u00eda", "code": "gna-verde-cemento", "description": "", "scope": "gna", "related_color": "150", "parent_group": "verde-cemento", "color": "#B4BEBA", "variant": [], "alias": [{"code": "gna-verde-cemento", "exclude": false}, {"code": "verde-cemento", "exclude": true}, {"code": "verdecemento", "exclude": true}]}]}]}, {"name": "Ciudad del Vaticano", "space": "vatican", "hidden_space": false, "description": "", "data": [{"scope": "vatican", "name": "Yellow", "group": "yellow", "color": {"300": "#FFF200", "500": "#FFCC20"}, "instance": [{"name": "Yellow", "code": "vatican-yellow", "description": "", "scope": "vatican", "related_color": "300", "parent_group": "yellow", "color": "#FFF200", "variant": [], "alias": [{"code": "vatican-yellow", "exclude": false}]}, {"name": "Dark yellow", "code": "vatican-dark-yellow", "description": "", "scope": "vatican", "related_color": "500", "parent_group": "yellow", "color": "#FFCC20", "variant": [], "alias": [{"code": "vatican-dark-yellow", "exclude": false}]}]}, {"scope": "vatican", "name": "black", "group": "black", "color": {"400": "#BDBEC0", "700": "#515356"}, "instance": [{"name": "Light Grey", "code": "vatican-light-grey", "description": "", "scope": "vatican", "related_color": "400", "parent_group": "black", "color": "#BDBEC0", "variant": [], "alias": [{"code": "vatican-light-grey", "exclude": false}]}, {"name": "Grey", "code": "vatican-grey", "description": "", "scope": "vatican", "related_color": "700", "parent_group": "black", "color": "#515356", "variant": [], "alias": [{"code": "vatican-grey", "exclude": false}]}]}, {"scope": "vatican", "name": "gold", "group": "gold", "color": {"500": "#A88D37"}, "instance": [{"name": "Gold", "code": "vatican-gold", "description": "", "scope": "vatican", "related_color": "500", "parent_group": "gold", "color": "#A88D37", "variant": [], "alias": [{"code": "vatican-gold", "exclude": false}]}]}, {"scope": "vatican", "name": "Red", "group": "red", "color": {"500": "#C9252C"}, "instance": [{"name": "Red", "code": "vatican-red", "description": "", "scope": "vatican", "related_color": "500", "parent_group": "red", "color": "#C9252C", "variant": [], "alias": [{"code": "vatican-red", "exclude": false}]}]}]}];
    
if (typeof exports !== "undefined") {
    module.exports = {
        ponchoColorDefinitionsList,
    };
}


/**
 * Configuración de colores www.argentina.gob.ar
 *
 * MIT License
 *
 * Copyright (c) 2024 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
class Color { //jslint-ignore-line
    /**
     * Inicializa la clase Color con un listado de definiciones de colores.
     * @param {array} colorDefinitions Listado de definiciones de colores
     */
    constructor(colorDefinitions){
        if(!this.isValidColorDefinitionList(colorDefinitions)){
            console.error("No se pasado por argumento el listado de color");
            return;
        }
        this.definitions = colorDefinitions;
    }




    
    /**
     * Remueve acentos y caracteres especiales.
     *
     * @param {string} data Cadena de texto a limpiar.
     * @example
     * // returns Accion Murcielago arbol nino
     * replaceChars("Acción Murciélago árbol niño")
     * @returns {string} Cadena de texto sin acentos.
     */
    replaceChars = (data) => {
        if(typeof replaceSpecialChars === "function"){
            return replaceSpecialChars(data);
        }
        return data;
    };


    /**
     *
     * @param {array} definitions
     * @returns {boolean}
     */
    isValidColorDefinitionList(definitions){
        return (
            Array.isArray(definitions) &&
            definitions.length > 0 &&
            definitions[0].hasOwnProperty('space')
        );
    }


    /**
     * Listado de colores
     * @returns {object}
     */
    get list(){
        let result = this.definitions
        .flatMap( m => m.data.flatMap(i => i.instance.map(x => x)) );

        return result || [];
    }


    /**
     * Buscador de colores.
     *
     * @param {string} value Color a buscar.
     * @returns {object}
     */
    findColor = value => {
        if(typeof value !== "string" || value.trim().length === 0){
            console.error(
                "findColor:",
                "El valor a buscar debe ser una cadena de texto.");
            return [];
        }
        let searchTerm = value.toLowerCase();
        let searchList = [
            ...this.variables.map(([code, color]) => [code, color]),
            ...this.colors];

        let searchResults = searchList.filter( function(item){
            if( item[0].includes( searchTerm ) ){
                return item;
            }
        }).map(([code, color]) => [code, color]);

        return searchResults;
    }


    /**
     *
     * @param {*} colorDefinitions
     * @returns
     */
    get variables(){
        let collect = [];

        this.list.flatMap(m => {
            const {alias, color, description, code, variant=[], name} = m;

            alias.forEach(function(a){
                collect.push( [a.code, color, description, code, name] );

                variant.forEach(function(value){
                    if(!a.exclude){
                        collect.push([
                            `${a.code}-${value.variant}`,
                            value.color, 
                            "", 
                            code, 
                            value.name
                        ]);
                    }
                });
            })
        });
        return collect.sort();
    };


    /**
     * Listado de espacios de color disponibles
     * @returns {array} Espacios ordenados alfabéticamente
     */
    get spaces(){
        return this.definitions.map(m => m.space).sort();
    }


    /**
     * Obtiene los grupos de colores dentro de un espacio específico
     * @param {string} space Nombre del espacio de color
     * @returns {array} Listado de grupos ordenados alfabéticamente
     */
    groupsBySpace = space => {
        if (typeof space !== 'string') {
            throw new TypeError('groupsBySpace: El argumetno debe ser un string');
        }
        const spaceToLower = space.toLocaleLowerCase();
        const data = this.definitions
            .find(f => f.space == spaceToLower)?.data?.map(m => m.group);

        const result = data ? data.sort() : [];
        return result;
    }


    /**
     * Colores poncho a hexa
     *
     * @see https://argob.github.io/poncho/identidad/colores/
     * @param {string} color Nombre de color Poncho.
     * @example
     * // returns "#2897d4"
     * getColor("celeste")
     * @returns {string} Color en formato hexadecimal.
     */
    ponchoColor = (color, mode = "hex") => {
        const defaultColor = "#999999";

        if (typeof color !== "string" || color.trim() === "") {
            console.warn(`El valor pasado es inválido.`);
            return defaultColor;
        }

        const normalizedColor = this.replaceChars(color).toLowerCase();
        const colorDefinition = this.variables?.find(v => v[0] === normalizedColor) ||
                                this.colors?.find(c => c[0] === normalizedColor);


        const hexColor = !colorDefinition ? defaultColor : colorDefinition[1];
        const lowerCaseMode = mode.trim().toLowerCase();

        switch (lowerCaseMode) {
            case "rgb":
                return this.hexToRgb(hexColor);
            case "hsl":
                return this.rgbToHsl(...this.hexToRgb(hexColor));
            default:
                return hexColor;
        }
    };


    /**
     * Listado de colores 
     * @returns 
     */
    get colors(){
        const colorList = this.definitions
            .map(space => space.data)
            .flatMap(function(spaceGroups){

                return spaceGroups.flatMap(function(groupColor){
                    const {color, group, scope} = groupColor;
                    return Object.entries(color).map(function(colorValues){
                        const [label, value] = colorValues;
                        return [`${scope}-${group}-${label}`, value]
                    });
                });
        });

        return colorList || [];
    }


    /**
     * Definición por color
     *
     * @see colorDefinitionsList
     * @param {string} color Nombre del cólor a buscar.
     * @returns {string|boolean}
     */
    colorDefinitions = (ponchoColor) => {
        if(typeof ponchoColor !== "string" || !ponchoColor.trim()){
            return;
        }

        const lowerCasePonchoColor = this.replaceChars(ponchoColor).toLowerCase();
        let result;
        let gSpace = "";

        // Iteración por espacios (space)
        for(let i = 0; i <= this.definitions.length - 1; i += 1){
            const {data, space} = this.definitions[i];
            gSpace = space;

            // Itero por cada grupo de color dentro de data
            for(let y = 0; y <= data.length - 1; y += 1) {
                const {instance} = data[y];

                // Itero sobre las instancias de color
                for(let x = 0; x <= instance.length - 1; x += 1) {
                    const {alias, variant} = instance[x];
                    
                    if ( alias.some(s => s.code == lowerCasePonchoColor) ) {
                        result = instance[x];
                        break;
                    }
                    else if( variant.some(s => s.code == lowerCasePonchoColor) ){
                        result = instance[x];
                        break;
                    }
                }
                if (result) {
                    break;
                }
            }
        }

        return result;
    };


    /**
     * Grupo de color
     * @param {string} name Nombre del grupo
     * @returns
     */
    colorGroup = (themeSpace, spaceGroup) => {
        if(typeof spaceGroup == undefined || !spaceGroup?.trim()){
            return;
        }

        let result;
        for(let i = 0; i <= this.definitions.length -1; i += 1){
            const {data, space} = this.definitions[i];
            result = data.find(obj => (obj.group==spaceGroup && space==themeSpace));
            if (result) break;
        }
        return result;
    };


    /**
     * Espacio de color
     * @param {string} name Nombre del espacio
     * @returns
     */
    colorSpace = (space) => {
        if(typeof space == undefined || !space?.trim()){
            return;
        }

        return this.definitions.find(obj => obj.space==space);
    };


    /**
     * Retorna el código de color poncho por hexadecimal.
     * @param {string} value Valor hexadecimal a buscar
     * @see colorDefinitionsList
     * @example
     * // {
     * //    "description": "",
     * //    "name": "Mandarina",
     * //    "color": "#f79525",
     * //    "code": "mandarina",
     * //    "alias": [
     * //        "mandarina"
     * //    ]
     * // }
     * findByHex("#f79525");
     * @returns {object} Objecto con la defición del color
     */
    colorByHex = (hexColor) => {
        if(!this.isValidHex(hexColor)){
            return;
        }

        var result = [];
        const targetColor = this.cleanHex(hexColor);

        for(let i = 0; i <= this.definitions.length -1; i += 1){
            let {data} = this.definitions[i];

            for(let entry of data){
                const {instance} = entry;
                for(let item of instance){
                    const {color} = item;
                    if( this.cleanHex(color) == targetColor ){
                        result.push(item);
                    }
                }
            }
        }
        return result;
    };


    /**
     * Hace un refactor del número hexa
     *
     * @param {string} value Valor hexadecimal
     * @returns {string}
     */
    cleanHex = value => {
        let hex = value
            .toString()
            .replace("#", "")
            .trim()
            .toUpperCase();

        if (hex.length < 3 || hex.length > 6){
            return false;
        } else if(hex.length == 3){
            hex = Array.from(hex).map(a => a.repeat(2)).join("");
        }
        return `#${hex}`;
    };


    /**
     * Valida un color hexadecimal
     * @param {string} hexColor Color hexadecimal
     * @returns {boolean}
     */
    isValidHex = (hexColor) => {
        if (hexColor === null || hexColor === undefined) {
            return false;
        }

        if (typeof hexColor !== 'string') {
            return false;
        }

        const regx = new RegExp(/^#?([A-Fa-f0-9]{3}|[A-Fa-f0-9]{6})$/);
        if (!regx.test(hexColor)) {
            console.warn("Invalid hex color format:", hexColor);
            return false;
        }
        return true;
    };


    /**
     * Convierte un color RGB a HSL.
     * 
     * @param {number} r Color rojo (Red).
     * @param {number} g Color verde (Green).
     * @param {number} b Color blue (Blue).
     * @returns {object} Array con el siguiente formato: [11, '1.1%', '1.1%']
     */
    rgbToHsl = (r, g, b) => {
        // 1. Normalizar los valores RGB a un rango de 0 a 1
        const rNorm = r / 255;
        const gNorm = g / 255;
        const bNorm = b / 255;
      
        // 2. Encontrar el valor máximo (Cmax) y el valor mínimo (Cmin)
        const cmax = Math.max(rNorm, gNorm, bNorm);
        const cmin = Math.min(rNorm, gNorm, bNorm);
        const delta = cmax - cmin;
      
        // 3. Calcular la luminancia (L)
        const l = ((cmax + cmin) / 2) * 100;
      
        // 4. Calcular la saturación (S)
        let s = 0;
        if (delta !== 0) {
            s = (delta / (1 - Math.abs(2 * l / 100 - 1))) * 100;
        }
      
        // 5. Calcular el tono (H)
        let h = 0;
        if (delta !== 0) {
            switch (cmax) {
                case rNorm:
                    h = 60 * (((gNorm - bNorm) / delta) % 6);
                break;
                case gNorm:
                    h = 60 * ((bNorm - rNorm) / delta + 2);
                break;
                case bNorm:
                    h = 60 * ((rNorm - gNorm) / delta + 4);
                break;
            }
        }
      
        // Asegurarse de que el tono esté en el rango de 0 a 360
        if (h < 0) {
            h += 360;
        }
      
        return [Math.round(h),`${s.toFixed(1)}%`, `${l.toFixed(1)}%`];
    };


    /**
     * Converson de HEX a RGB.
     * @param {string} hexColor Color hexadecimal
     * @returns {object}
     */
    hexToRgb = hexColor => {
        if (!this.isValidHex(hexColor)) {
            return;
        }

        const hex = this.cleanHex(hexColor);
        const cleanedHex = (hex.startsWith("#") ? hex.slice(1) : hex);

        const red = parseInt(cleanedHex.slice(0, 2), 16);
        const green = parseInt(cleanedHex.slice(2, 4), 16);
        const blue = parseInt(cleanedHex.slice(4, 6), 16);

        return [red, green, blue];
    }



    /**
     * Imprime el nombre de un color
     * 
     * @param  {array} args Array list [arg, arg, arg]
     * @param  {array} options object Objeto con opciones para los switch.
     * @example
     * // maíz - azul a verde
     * colorName(
     *     ["arg-maiz", "arg-azul", "arg-verde"], 
     *     {
     *         switchLastConnector: {'i': "a", "o": "a"}, 
     *         defaultLastConnector: "a", 
     *         listConnector: " - "
     *     }
     * )
     * @returns {string}
     */
    colorName = (args, options={}) => {
        if(typeof args == "undefined"){
            return
        }

        if(args.length < 1){
            console.error("Error.", "Debe pasar al menos un argumento.");
            return;
        }

        if(typeof args == "string"){
            args = [args];
        }

        if(!args.every(e => typeof e === "string")){
            console.error("Error.", "Solo se admiten cadenas de texto");
            return;
        }

        // Options
        const defaultConnectorSwitch = {"i": "e", "o": "u"};
        const defaultConnector = "y";
        const defaultListConnector = ", ";

        const optionConnectorSwitch = (typeof options == "object" && 
            options.hasOwnProperty('switchLastConnector') ? 
            options.switchLastConnector : defaultConnectorSwitch);
        const optionDefaultConnector = (typeof options == "object" && 
            options.hasOwnProperty('defaultLastConnector') ? 
            options.defaultLastConnector : defaultConnector);
        const optionDefaultListConnector = (typeof options == "object" && 
            options.hasOwnProperty('listConnector') ? 
            options.listConnector : defaultListConnector);


        const getColorName = (arg) => {
            const result = this.variables.find(f => (f[0] == arg)); 
            return typeof result != "undefined" ? result[4] : arg;
        };

        if (args.length === 1) {
            return getColorName(args.join(""));
        }

        const totalArgs = args.length;
        const lastArg = args.pop(totalArgs - 1);
        const firstCharName = Array.from( getColorName(lastArg) )[0].toLowerCase();
        const connector = (optionConnectorSwitch[firstCharName] || 
                optionDefaultConnector);
    
        const result = `${args.map(m => getColorName(m)).join(optionDefaultListConnector)} ${connector}` 
                + ` ${getColorName(lastArg)}`; 
    
        return result.toLowerCase();
    };
}


if (typeof exports !== "undefined") {
    module.exports = {Color};
}

/**
 * Configuración de colores www.argentina.gob.ar
 * 
 * MIT License
 * 
 * Copyright (c) 2024 Argentina.gob.ar
 * 
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */

/**
 * Códigos de color válidos para utilizar en ilustraciones. 
 */
const illustrationColors = [
    "arg-azul",
    "arg-arena",
    "arg-amarillo",
    "arg-palta",
    "arg-verde",
    "arg-arandano",
    "arg-rosado",
    "miarg-azul",
];

const headersBackground = {
    solid: [
        "bg-arg-azul",
        "bg-arg-rojo",
        "bg-arg-info",
        "bg-arg-eucalipto",
        "bg-arg-palta",
        "bg-arg-arandano",
        "bg-arg-negro-light"
    ],
    mixed: [
        "bg-mix-azul-info",
        "bg-mix-info-azul",
        "bg-mix-palta-azul",
        "bg-mix-azul-palta"
    ],

};

const ponchoGradients = [
    ["arg-azul", "arg-info"],
    ["arg-azul", "arg-palta"],
    ["arg-maiz", "arg-verdin"],
    ["miarg-oscuro", "miarg-azul"],
    ["arg-fucsia-800", "arg-fucsia-200"],
    ["arg-naranja-700", "arg-naranja-200"],
    ["arg-turquesa-900", "arg-turquesa-200"],
    ["arg-azul", "miarg-azul"]
];

/**
 * Variaciones de color
 */
const colorVariations = {
    high: [
        'arg-azul', 'arg-eucalipto', 'arg-verde', 'arg-naranja', 'arg-rojo', 
        'arg-arandano', 'arg-uva', 'arg-cielo', 'arg-palta', 'arg-verdin', 
        'arg-amarillo', 'arg-tomate', 'arg-fucsia', 'arg-lavanda', 'arg-negro'
    ],
    medium: [
        "arg-info","arg-verde-azulado","arg-verdin","arg-amarillo","arg-tomate",
        "arg-fucsia","arg-lavanda","arg-palta","arg-lima","arg-maiz",
        "arg-gris-intermedio"
    ]
};


// @legacy Creo ponchoColor y color como una variable global.
var ponchoColor;
var color;
if (typeof Color !== 'undefined') {
    color = new Color(ponchoColorDefinitionsList);
    ponchoColor = color.ponchoColor;
}


if (typeof exports !== "undefined") {
    module.exports = {
        colorVariations, illustrationColors, headersBackground, color, ponchoGradients
    };
}

/**
 * charMap
 * 
 * @requires charMap
 * 
 * @license MIT
 *
 * Copyright (c) 2026
 * Dirección Nacional de Servicios Digitales,
 * Subsecretaría de Tecnologías de la Información
 * y las Comunicaciones.
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */
const charMap = new Map([
    ['à', 'a'], ['á', 'a'], ['â', 'a'], ['ä', 'a'], ['æ', 'a'], ['ã', 'a'],
    ['å', 'a'], ['ā', 'a'], ['ă', 'a'], ['ą', 'a'],
    ['ç', 'c'], ['ć', 'c'], ['č', 'c'],
    ['đ', 'd'], ['ď', 'd'],
    ['è', 'e'], ['é', 'e'], ['ê', 'e'], ['ë', 'e'], ['ē', 'e'], ['ė', 'e'],
    ['ę', 'e'], ['ě', 'e'],
    ['ğ', 'g'], ['ǵ', 'g'],
    ['ḧ', 'h'],
    ['î', 'i'], ['ï', 'i'], ['í', 'i'], ['ī', 'i'], ['į', 'i'], ['ì', 'i'],
    ['ı', 'i'], ['İ', 'I'],
    ['ł', 'l'],
    ['ḿ', 'm'],
    ['ñ', 'n'], ['ń', 'n'], ['ǹ', 'n'], ['ň', 'n'],
    ['ô', 'o'], ['ö', 'o'], ['ò', 'o'], ['ó', 'o'], ['œ', 'o'], ['ø', 'o'],
    ['ō', 'o'], ['õ', 'o'], ['ő', 'o'],
    ['ṕ', 'p'],
    ['ŕ', 'r'], ['ř', 'r'],
    ['ß', 's'], ['ś', 's'], ['š', 's'], ['ş', 's'], ['ș', 's'],
    ['ť', 't'], ['ț', 't'],
    ['û', 'u'], ['ü', 'u'], ['ù', 'u'], ['ú', 'u'], ['ū', 'u'], ['ǘ', 'u'],
    ['ů', 'u'], ['ű', 'u'], ['ų', 'u'],
    ['ẃ', 'w'],
    ['ẍ', 'x'],
    ['ÿ', 'y'], ['ý', 'y'],
    ['ž', 'z'], ['ź', 'z'], ['ż', 'z'],
    ['À', 'A'], ['Á', 'A'], ['Â', 'A'], ['Ä', 'A'], ['Æ', 'A'], ['Ã', 'A'],
    ['Å', 'A'], ['Ā', 'A'], ['Ă', 'A'], ['Ą', 'A'],
    ['Ç', 'C'], ['Ć', 'C'], ['Č', 'C'],
    ['Đ', 'D'], ['Ď', 'D'],
    ['È', 'E'], ['É', 'E'], ['Ê', 'E'], ['Ë', 'E'], ['Ē', 'E'], ['Ė', 'E'],
    ['Ę', 'E'], ['Ě', 'E'],
    ['Ğ', 'G'], ['Ǵ', 'G'],
    ['Ḧ', 'H'],
    ['Î', 'I'], ['Ï', 'I'], ['Í', 'I'], ['Ī', 'I'], ['Į', 'I'], ['Ì', 'I'],
    ['Ł', 'L'],
    ['Ḿ', 'M'],
    ['Ñ', 'N'], ['Ń', 'N'], ['Ǹ', 'N'], ['Ň', 'N'],
    ['Ô', 'O'], ['Ö', 'O'], ['Ò', 'O'], ['Ó', 'O'], ['Œ', 'O'], ['Ø', 'O'],
    ['Ō', 'O'], ['Õ', 'O'], ['Ő', 'O'],
    ['Ṕ', 'P'],
    ['Ŕ', 'R'], ['Ř', 'R'],
    ['Ś', 'S'], ['Š', 'S'], ['Ş', 'S'], ['Ș', 'S'],
    ['Ť', 'T'], ['Ț', 'T'],
    ['Û', 'U'], ['Ü', 'U'], ['Ù', 'U'], ['Ú', 'U'], ['Ū', 'U'], ['Ǘ', 'U'],
    ['Ů', 'U'], ['Ű', 'U'], ['Ų', 'U'],
    ['Ẃ', 'W'],
    ['Ẍ', 'X'],
    ['Ÿ', 'Y'], ['Ý', 'Y'],
    ['Ž', 'Z'], ['Ź', 'Z'], ['Ż', 'Z']
]);


if (typeof exports !== "undefined") {
    module.exports = { charMap };
}


/**
 * POPOVER
 * 
 * @license MIT
 *
 * Copyright (c) 2026
 * Dirección Nacional de Servicios Digitales,
 * Subsecretaría de Tecnologías de la Información
 * y las Comunicaciones.
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */
var content_popover = document.getElementById("content-popover");

function popshow(){
    if (!content_popover){
        return;
    }
    content_popover.classList.toggle("hidden");
}

function pophidde(){
    if (!content_popover){
        return;
    }
    content_popover.classList.add("hidden");
}

/**
 * @file collections.js
 * @description Utility functions for flattening nested objects and arrays.
 *
 * MIT License
 *
 * Copyright (c) 2024 Agustin Bouillet / Secretaría de Innovación Pública
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */


/**
 * Aplana un objeto anidado en un objeto plano usando `__` como
 * separador de claves.
 *
 * Las claves del objeto resultante representan la ruta completa al
 * valor original, concatenando cada nivel con doble guión bajo (`__`).
 *
 * @param {Object} obj - El objeto a aplanar. Puede tener cualquier
 *   nivel de anidamiento.
 * @param {string} prefix - Prefijo acumulado para las claves. Usar
 *   cadena vacía `""` en la llamada inicial.
 * @returns {Object} Un nuevo objeto plano sin propiedades anidadas.
 *
 * @example
 * flattenObject({ a: { b: { c: 1 } } }, "")
 * // => { "a__b__c": 1 }
 *
 * @example
 * const direccion = { ciudad: "Mendoza", cp: "5500" };
 * flattenObject({ nombre: "Juan", direccion }, "")
 * // => {
 * //   nombre: "Juan",
 * //   "direccion__ciudad": "Mendoza",
 * //   "direccion__cp": "5500"
 * // }
 */
function flattenObject(obj, prefix) {
    const flattened = {};
    for (const key in obj) {
        const value = obj[key];
        const newKey = (prefix ? `${prefix}__${key}` : key);

        if (typeof value === "object" && value !== null) {
            Object.assign(flattened, flattenObject(value, newKey));
        } else {
            flattened[newKey] = value;
        }
    }
    return flattened;
}


/**
 * Aplana un array de objetos anidados, transformando cada elemento
 * con {@link flattenObject}.
 *
 * Útil para normalizar colecciones de registros con estructura
 * jerárquica antes de procesarlos, filtrarlos o renderizarlos
 * en una tabla plana.
 *
 * @param {Object[]} entries - Array de objetos que pueden tener
 *   propiedades anidadas.
 * @returns {Object[]} Nuevo array donde cada objeto está
 *   completamente aplanado.
 *
 * @example
 * flattenNestedObjects([
 *   { id: 1, info: { nombre: "Ana", cargo: "Dev" } },
 *   { id: 2, info: { nombre: "Luis", cargo: "QA" } }
 * ])
 * // => [
 * //   { id: 1, "info__nombre": "Ana", "info__cargo": "Dev" },
 * //   { id: 2, "info__nombre": "Luis", "info__cargo": "QA" }
 * // ]
 */
function flattenNestedObjects(entries) {
    return entries.map(entry => {
        return flattenObject(entry, "");
    });
}


if (typeof exports !== "undefined") {
    module.exports = {flattenObject, flattenNestedObjects};
}


/**
 * @file connect.js
 * @description Fetch con manejo automático de errores CORS mediante
 * un proxy configurable.
 *
 * MIT License
 *
 * Copyright (c) 2024 Agustin Bouillet / Secretaría de Innovación Pública
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */


/**
 * Realiza una petición HTTP y devuelve la respuesta como JSON.
 *
 * Intenta la petición directamente contra `uri`. Si falla con un
 * error de red o CORS y `useCorsProxy` es `true`, reintenta a través
 * de `corsProxyUrl` sin credenciales. Si el segundo intento también
 * falla, lanza un error con el mensaje de ambos fallos.
 *
 * @async
 * @param {string} uri - URL del recurso a consultar.
 * @param {Object} [options={}] - Opciones de configuración.
 * @param {boolean} [options.useCorsProxy=true] - Habilita el
 *   fallback al proxy CORS cuando la petición directa falla.
 * @param {string} [options.corsProxyUrl=""] - URL base del proxy
 *   CORS. La URI del recurso se añade codificada al final.
 * @param {string} [options.credentials="same-origin"] - Política
 *   de credenciales: `"include"`, `"same-origin"` u `"omit"`.
 * @param {...*} [options.fetchOptions] - Cualquier otra opción
 *   válida para la API `fetch` nativa (method, headers, body…).
 * @returns {Promise<*>} Objeto o array resultante de parsear el
 *   cuerpo de la respuesta como JSON.
 * @throws {Error} Si la respuesta HTTP no es satisfactoria o si
 *   fallan tanto la petición directa como la del proxy.
 *
 * @example
 * // Uso básico — fallback a proxy CORS activado por defecto
 * const data = await fetch_json("https://arg.gob.ar/data.json");
 *
 * @example
 * // Sin proxy CORS
 * const data = await fetch_json(
 *     "https://arg.gob.ar/data.json",
 *     { useCorsProxy: false }
 * );
 *
 * @example
 * // Con credenciales y proxy personalizado
 * const data = await fetch_json(
 *     "https://arg.gob.ar/data.json",
 *     {
 *         credentials: "include",
 *         corsProxyUrl: "https://mi-proxy.example.com/?url="
 *     }
 * );
 */
async function fetch_json(uri, options={}) {
    const {
        useCorsProxy = true,
        corsProxyUrl = "",
        credentials = "same-origin",
        ...fetchOptions
    } = options;

    const defaultOptions = {
        method: "GET",
        headers: {
            "Accept": "application/json",
            "Content-Type": "application/json"
        },
        credentials: credentials,
        redirect: "follow"
    };

    const opts = Object.assign({}, defaultOptions, fetchOptions);

    try {
        const response = await fetch(uri, opts);
        if (!response.ok) {
            throw new Error(
                `HTTP error! status: ${response.status}`
            );
        }
        return await response.json();

    } catch (error) {
        const isCorsOrNetwork = (
            error.message.includes("CORS") ||
            error.message.includes("Network") ||
            error.name === "TypeError"
        );

        if (useCorsProxy && isCorsOrNetwork) {
            try {
                const proxyUri =
                    `${corsProxyUrl}${encodeURIComponent(uri)}`;
                console.warn(
                    "CORS error detectado. "
                    + `Intentando con proxy: ${proxyUri}`
                );

                const proxyOpts = { ...opts, credentials: "omit" };
                const proxyResponse = await fetch(proxyUri, proxyOpts);

                if (!proxyResponse.ok) {
                    throw new Error(
                        `HTTP error! status: ${proxyResponse.status}`
                    );
                }
                return await proxyResponse.json();

            } catch (proxyError) {
                console.error("Error con proxy CORS:", proxyError);
                throw new Error(
                    "Fetch fallido directo y con proxy. "
                    + `Error original: ${error.message}`
                );
            }
        }

        throw error;
    }
}


/**
 * copyToClipboard
 * 
 * Copia el contenido de texto de un elemento HTML al portapapeles usando la API `Clipboard`.
 * 
 * MIT License
 *
 * Copyright (c) 2023 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */

/**
 * COPY TO CLIPBOARD
 *
 * @summary Copia el contenido de texto de un elemento HTML al
 * portapapeles del sistema usando la API Clipboard.
 *
 * @description Acepta un selector CSS o directamente un elemento
 * HTMLElement. Si el selector no coincide con ningún elemento o
 * el elemento no es válido, la función retorna sin efecto. Al
 * copiar con éxito, ejecuta el callback opcional pasando el
 * elemento como argumento.
 *
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 *
 * @param {string|HTMLElement} selector Selector CSS (ej: ".clase",
 *     "#id") o referencia directa a un elemento HTMLElement cuyo
 *     texto se desea copiar.
 * @param {function} [callback] Función opcional que se ejecuta
 *     tras copiar el texto con éxito. Recibe el elemento copiado
 *     como primer argumento.
 * @returns {void}
 *
 * @example
 * // Copiar el contenido de un elemento por selector
 * copyToClipboard("#mi-elemento");
 *
 * @example
 * // Copiar con callback de confirmación
 * copyToClipboard(".codigo", (el) => {
 *     el.classList.add("copiado");
 * });
 *
 * @example
 * // Pasar directamente un elemento HTMLElement
 * const el = document.querySelector(".resultado");
 * copyToClipboard(el, () => alert("¡Copiado!"));
 */
function copyToClipboard(selector, callback) {
    const element = (typeof selector === "string" ?
            document.querySelector(selector) : selector);

    if (!element || !(element instanceof HTMLElement)) {
        return;
    }

    const copyText = element;
    if (!copyText) {
        console.error(
            "[copyToClipboard] No se puede encontrar el elemento."
        );
        return;
    }
    const str = copyText.textContent;
    navigator.clipboard.writeText(str)
        .then(function () {
            if (typeof callback === "function") {
                callback(copyText);
            }
        }, function () {
            console.error(
                "[copyToClipboard] No se puede copiar el texto."
            );
        });
}


/**
 * MIT License
 *
 * Copyright (c) 2024 Agustín Bouillet
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */

/**
 * GAPI LEGACY
 *
 * Converts a Google Sheets API v4 response into the legacy v3
 * structure expected by older integrations.
 *
 * The Google Sheets API v4 returns a flat `values` array of arrays.
 * This function transforms that into the feed/entry format used by
 * the deprecated v3 API, where each column is keyed as
 * `gsx$<columnName>` and its value is stored under `$t`.
 *
 * Column names are normalized: spaces, slashes, and underscores are
 * removed and the name is lowercased.
 *
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 *
 * @example
 * // Input (Google Sheets API v4 response)
 * const response = {
 *   values: [
 *     ["name", "age"],
 *     ["Alice", "30"],
 *     ["Bob",   "25"]
 *   ]
 * };
 *
 * gapi_legacy(response);
 * // Returns:
 * // {
 * //   feed: {
 * //     entry: [
 * //       { "gsx$name": { "$t": "Alice" },
 * //         "gsx$age":  { "$t": "30" } },
 * //       { "gsx$name": { "$t": "Bob" },
 * //         "gsx$age":  { "$t": "25" } }
 * //     ]
 * //   }
 * // }
 *
 * @param  {object} response
 *   Google Sheets API v4 response object.
 * @param  {Array<Array<string>>} response.values
 *   2D array where the first row contains column headers and
 *   subsequent rows contain data values.
 * @throws {TypeError} If `response` is falsy, has no `values`
 *   property, or `values` is not a 2D array.
 * @return {object} Object matching the v3 feed/entry structure.
 */
const gapi_legacy = (response) => {

  if (
    !response ||
    !response.values ||
    response.values.length === 0
  ) {
    throw new TypeError("Invalid response format");
  }

  if (
    !Array.isArray(response.values) ||
    !Array.isArray(response.values[0])
  ) {
    throw new TypeError(
      "Invalid response format: values should be arrays"
    );
  }

  const keys = response.values[0];
  const regex = / |\/|_/ig;
  let entry = [];

  response.values.forEach((v, k) => {
    if (k > 0) {
      let zip = {};
      for (const i in keys) {
        const d = v.hasOwnProperty(i) ? v[i].trim() : "";
        const key = keys[i].toLowerCase().replace(regex, "");
        zip[`gsx$${key}`] = {"$t": d};
      }
      entry.push(zip);
    }
  });

  return {"feed": {"entry": entry}};
};


if (typeof exports !== "undefined") {
  module.exports = gapi_legacy;
}


/**
 * headStyle
 * Inserta un bloque de estilos CSS en el elemento <head> del documento.
 * 
 * MIT License
 *
 * Copyright (c) 2023 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */

/**
 * HEAD STYLE
 *
 * @summary Inserta un bloque de estilos CSS en el elemento <head>
 * del documento.
 *
 * @description Crea un elemento <style> con el id indicado y lo
 * agrega al <head>. Si ya existe un elemento con el mismo id y
 * las mismas definiciones, la función no hace nada. Si existe el
 * id pero con definiciones distintas, reemplaza el bloque
 * existente. El parámetro mediaType permite limitar los estilos
 * a un media query específico.
 *
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 *
 * @param {string} id Nombre único para identificar el bloque de
 *     estilos en el DOM. Si se omite o no es válido, se usa el
 *     valor por defecto "argob-custom-css".
 * @param {string} styleDefinitions Cadena con las definiciones
 *     CSS a insertar dentro del elemento <style>.
 * @param {string} [mediaType] Valor del atributo media del
 *     elemento <style>. Permite aplicar estilos condicionalmente
 *     según el media query indicado.
 * @returns {undefined}
 *
 * @example
 * // Insertar estilos simples
 * // <style id="custom-id">div { border: 2px solid red }</style>
 * headStyle("custom-id", `div { border: 2px solid red }`);
 *
 * @example
 * // Insertar estilos con media query
 * // <style id="custom-id" media="all and (max-width: 500px)">
 * //     div { border: 2px solid red }
 * // </style>
 * headStyle(
 *     "custom-id",
 *     `div { border: 2px solid red }`,
 *     "all and (max-width: 500px)"
 * );
 */
const headStyle = (id, styleDefinitions, mediaType) => {
    if (typeof id !== "string" || id.trim() === "") {
        console.warn("No se ha provisto un _id_ válido. Se usará: "
            + "'argob-custom-css'.");
        id = "argob-custom-css";
    }

    if (typeof styleDefinitions !== "string"
            || styleDefinitions.trim() === "") {
        console.warn("No se ha provisto definición de estilos. "
            + "Se pasa por alto la petición.");
        return;
    }

    const styleExists = document.getElementById(id);
    if (styleExists !== null) {
        const sameContent = styleExists.textContent.trim()
            === styleDefinitions.trim();
        if (sameContent) {
            console.warn("[addHeadStyle] Una definición de estilos "
                + "con las mismas definiciones ya existe.");
            return;
        } else {
            styleExists.remove();
            console.warn("[addHeadStyle] Un estilo con el mismo "
                + "_id_ existe, pero tiene definiciones distintas."
                + " Se pisa.");
        }
    }

    document.querySelectorAll("head").forEach(h => {
        const tag = document.createElement("style");
        tag.setAttribute("rel", "stylesheet");
        tag.id = id;
        if (typeof mediaType === "string" && mediaType.trim() !== "") {
            tag.setAttribute("media", mediaType);
        }

        tag.textContent = styleDefinitions;

        h.appendChild(tag);
    });
};


/**
 * @license MIT
 *
 * Copyright (c) 2026
 * Dirección Nacional de Servicios Digitales,
 * Subsecretaría de Tecnologías de la Información
 * y las Comunicaciones.
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */

/**
 * Remueve acentos y caracteres especiales.
 *
 * Reemplaza caracteres Unicode fuera del rango ASCII básico por sus
 * equivalentes sin tilde o acento usando un mapa de caracteres
 * predefinido. Los caracteres que no figuran en el mapa se conservan
 * sin modificar.
 *
 * @param {string} data Cadena de texto a limpiar.
 * @returns {string} Cadena sin acentos ni caracteres especiales.
 *   Retorna una cadena vacía si el argumento no es un string válido.
 * @example
 * replaceSpecialChars("Acción Murciélago árbol niño");
 * // → "Accion Murcielago arbol nino"
 */
const replaceSpecialChars = (data) => {
    if (typeof data !== "string" || data.trim().length === 0) {
        console.warn(
            "replaceSpecialChars: Debe pasar una cadena de texto."
        );
        return "";
    }

    return data.replace(
        /[^\u0000-\u007F]/g,
        char => charMap.get(char) || char
    );
};



if (typeof exports !== "undefined") {
    module.exports = { replaceSpecialChars };
}

/**
 * HTML utilities
 *
 * @summary Validadores y herramientas para manipulación de
 * código HTML.
 *
 * ADVERTENCIA
 *
 * Estas funciones JavaScript no fueron realizadas con el propósito de
 * proporcionar seguridad contra ataques externos en aplicaciones. Para
 * proteger aplicaciones web construidas con JavaScript, es crucial
 * implementar medidas de seguridad adicionales como validación de datos en
 * el lado del servidor, protección contra inyección de código (XSS) y el
 * uso de bibliotecas y frameworks que promuevan prácticas de
 * seguridad sólidas.
 *
 * Si no está seguro de cómo utilizarla y los posibles riesgos que corre al
 * exponerla en su sitio web, tome el recaudo de asesorarse con
 * un especialista.
 *
 *
 *
 * MIT License
 *
 * Copyright (c) 2024 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rights to use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */


/**
 * Impide que se impriman etiquetas HTML peligrosas.
 *
 * @summary Sanitiza HTML bloqueando etiquetas peligrosas y atributos
 * de eventos. Permite opcionalmente excluir ciertas etiquetas seguras
 * de la sanitización.
 *
 * @description
 * Recorre la cadena recibida y escapa los caracteres `<` y `>`.
 * Si se indican etiquetas en `exclude`, éstas son restauradas luego
 * del escape, pero con sus atributos peligrosos eliminados: event
 * handlers (`onclick`, `onerror`, etc.), `javascript:` en `href` y
 * en `src`, y `data:` URIs no-imagen en `src`.
 *
 * Las siguientes etiquetas siempre permanecen bloqueadas,
 * independientemente de lo que se pase en `exclude`:
 * `script`, `iframe`, `object`, `embed`, `applet`, `meta`,
 * `link`, `style`, `base`, `form`.
 *
 * @param {string}   str           Cadena de texto a sanitizar.
 * @param {string[]} [exclude=[]]  Lista de nombres de etiquetas HTML
 *   que deben preservarse en el resultado. Pasar `["*"]` para
 *   permitir todas las etiquetas de la lista segura predeterminada.
 *
 * @returns {string} Cadena con el HTML sanitizado. Las etiquetas no
 *   incluidas en `exclude` quedan escapadas como entidades HTML.
 *
 * @example <caption>Escapar todo el HTML</caption>
 * secureHTML('<h1>Hola</h1>');
 * // "&lt;h1&gt;Hola&lt;/h1&gt;"
 *
 * @example <caption>Preservar etiquetas seguras</caption>
 * secureHTML('<h1>Hello world!</h1> <a href="#">Link</a>', ["a"]);
 * // '&lt;h1&gt;Hello world!&lt;/h1&gt; <a href="#">Link</a>'
 *
 * @example <caption>Bloquear event handlers en atributos</caption>
 * secureHTML('<a onclick="alert(1)" href="#">X</a>', ["a"]);
 * // '<a href="#">X</a>'
 *
 * @example <caption>Permitir todas las etiquetas seguras</caption>
 * secureHTML('<p>Texto</p><script>alert(1)</script>', ["*"]);
 * // '<p>Texto</p>&lt;script&gt;alert(1)&lt;/script&gt;'
 */
const secureHTML = (str, exclude=[]) => {
    if(typeof str !== "string" || str.trim().length === 0){
        console.error("secureHTML:", "Solo admite cadenas de texto.");
        return str;
    }

    if(!Array.isArray(exclude)){
        console.error(
            "secureHTML:", "El segundo argumento debe ser un Array.");
        return;
    }

    const secureList = [
        // Contenedores y estructura
        "div", "section", "article", "aside", "header",
        "footer", "main", "nav",
        "figure", "figcaption", "details", "summary", "dialog",

        // Texto y formato
        "p", "span", "br", "hr", "pre", "code", "kbd", "samp", "var",
        "blockquote", "cite", "q", "abbr", "address", "time", "mark", "small",
        "s", "del", "ins", "sub", "sup", "wbr",

        // Énfasis y estilos
        "strong", "b", "em", "i", "u", "dfn",

        // Títulos
        "h1", "h2", "h3", "h4", "h5", "h6",

        // Listas
        "ul", "ol", "li", "dl", "dt", "dd",

        // Tablas
        "table", "thead", "tbody", "tfoot",
        "tr", "th", "td", "caption", "col", "colgroup",

        // Enlaces y multimedia
        "a", "img", "picture", "source", "audio", "video", "track",

        // Interactivos
        "button", "progress", "meter"
    ]

    // Lista de etiquetas peligrosas que SIEMPRE deben bloquearse
    const dangerousTags = [
        'script', 'iframe', 'object', 'embed', 'applet',
        'meta', 'link', 'style', 'base', 'form'
    ];

    // Lista de atributos peligrosos que ejecutan JavaScript
    const dangerousAttrs = [
        'on\\w+', // onclick, onerror, onload, etc.
        'formaction',
        'action',
        'srcdoc',
        'eval'
    ];

    // Validar que no se intente excluir etiquetas peligrosas
    const hasDangerousExclusion = exclude.some(tag =>
        dangerousTags.includes(tag.toLowerCase())
    );

    if(hasDangerousExclusion){
        console.error(
            "[secureHTML]",
            "No se puede incluir etiquetas peligrosas:",
            dangerousTags.join(", ")
        );
        // Filtrar las etiquetas peligrosas del exclude
        exclude = exclude.filter(tag =>
            !dangerousTags.includes(tag.toLowerCase())
        );
    }

    if(exclude.some(e => e === "*")){
        exclude = secureList;
    }

    // Sanitizar imágenes ANTES de escapar si 'img' está en exclude
    let preprocessedStr = str;
    const imgAllowed = exclude.includes('img') ||
        (exclude.includes('*') && secureList.includes('img'));

    if(imgAllowed){
        preprocessedStr = preprocessedStr
            // Bloquear javascript: en src (con comillas)
            .replace(
                /(<img\s[^>]*?src\s*=\s*["'])javascript:[^"']*["']/gi,
                '$1"'
            )
            // Bloquear javascript: en src (sin comillas)
            .replace(
                /(<img\s[^>]*?src\s*=\s*)javascript:[^\s>]*/gi,
                '$1""'
            )
            // Bloquear data: URIs que NO son image/* (con comillas)
            .replace(
                /(<img\s[^>]*?src\s*=\s*["'])data:(?!image\/)[^"']*["']/gi,
                '$1"'
            )
            // Bloquear data: URIs que NO son image/* (sin comillas)
            .replace(
                /(<img\s[^>]*?src\s*=\s*)data:(?!image\/)[^\s>]*/gi,
                '$1""'
            );
    }

    // Escapar todos los < y >
    let replaceString = preprocessedStr.toString()
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

    if(exclude.length > 0){
        // Restaurar las etiquetas permitidas
        const tagPattern = exclude.map(tag => tag.toLowerCase()).join("|");
        const regexStart = new RegExp(
            "&lt;(" + tagPattern + ")(\\s[^>]*?)?&gt;", "gi");
        const regexEnd = new RegExp(
            "&lt;\/(" + tagPattern + ")&gt;", "gi");

        replaceString = replaceString
            .replace(regexStart, (_match, tag, attrs) => {
                // Si no hay atributos, retornar la etiqueta limpia
                if(!attrs){
                    return `<${tag}>`;
                }

                // Limpiar atributos peligrosos
                let cleanAttrs = attrs;
                dangerousAttrs.forEach(attr => {
                    // Eliminar atributos con comillas
                    const attrRegexQuoted = new RegExp(
                        `\\s${attr}\\s*=\\s*["'][^"']*["']`, 'gi'
                    );
                    cleanAttrs = cleanAttrs.replace(attrRegexQuoted, '');

                    // Eliminar atributos sin comillas
                    const attrRegexUnquoted = new RegExp(
                        `\\s${attr}\\s*=\\s*[^\\s"'>]+`, 'gi'
                    );
                    cleanAttrs = cleanAttrs.replace(attrRegexUnquoted, '');
                });

                // Validar hrefs javascript: (con comillas)
                cleanAttrs = cleanAttrs.replace(
                    /href\s*=\s*["']javascript:[^"']*["']/gi,
                    'href="#"'
                );

                // Validar hrefs javascript: (sin comillas)
                cleanAttrs = cleanAttrs.replace(
                    /href\s*=\s*javascript:[^\s>]*/gi,
                    'href="#"'
                );

                // Bloquear data: URIs en href (con comillas)
                cleanAttrs = cleanAttrs.replace(
                    /href\s*=\s*["']data:[^"']*["']/gi,
                    'href="#"'
                );

                // Bloquear data: URIs en href (sin comillas)
                cleanAttrs = cleanAttrs.replace(
                    /href\s*=\s*data:[^\s>]*/gi,
                    'href="#"'
                );

                return `<${tag}${cleanAttrs}>`;
            })
            .replace(regexEnd, "</$1>");
    }

    return replaceString;
};


if (typeof exports !== "undefined") {
    module.exports = {secureHTML};
}


/**
 * Slugify
 * 
 * @requires charMap
 * 
 * @license MIT
 *
 * Copyright (c) 2026
 * Dirección Nacional de Servicios Digitales,
 * Subsecretaría de Tecnologías de la Información
 * y las Comunicaciones.
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */
const slugifyMap = new Map([
    ...Array.from(charMap.entries()),
    ['·', '-'], ['/', '-'], ['_', '-'], [',', '-'], [':', '-'], [';', '-']
]);


/**
 * Convierte una cadena de texto a formato slug.
 *
 * Transforma el texto a minúsculas, reemplaza espacios y caracteres
 * especiales por guiones, elimina caracteres no alfanuméricos y
 * colapsa los guiones consecutivos.
 *
 * @param {string} str Cadena de texto a convertir.
 * @returns {string} Cadena en formato slug.
 *   Retorna el argumento original si no es un string válido.
 * @example
 * slugify("El murciélago remolón parece un niño");
 * // → "el-murcielago-remolon-parece-un-nino"
 * @example
 * slugify("Arroz & Porotos: una receta sencilla");
 * // → "arroz-and-porotos-una-receta-sencilla"
 */

const slugify = (str) => {
    if (typeof str !== "string" || str.trim().length === 0) {
        console.warn("slugify: Debe pasar una cadena de texto.");
        return str;
    }

    return str.toLowerCase()
        .replace(/\s+/g, "-")
        .replace(
            /[^\u0000-\u007F]/g,
            char => slugifyMap.get(char) || char
        )
        .replace(/&/g, "-and-")
        .replace(/[^\w\-]+/g, "")
        .replace(/-+/g, "-")
        .replace(/^-+|-+$/g, "");
};

if (typeof exports !== "undefined") {
    module.exports = { slugify, charMap };
}

/**
 * MIT License
 *
 * Copyright (c) 2026
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */


/**
 * Convierte una cadena de texto a formato title case.
 *
 * Cuando `allWords` es `true` (comportamiento por defecto), cada
 * palabra de la cadena comienza con mayúscula y el resto de sus
 * letras se convierten a minúsculas. Cuando `allWords` es `false`,
 * solo la primera letra de toda la cadena se capitaliza y el resto
 * se convierte a minúsculas, equivalente a sentence case.
 *
 * La función ignora espacios al inicio y al final de la cadena
 * mediante `trim()` antes de procesar el texto.
 *
 * @param {string} str - Cadena a transformar.
 * @param {boolean} [allWords=true] - Si es `true`, aplica title
 *   case a todas las palabras. Si es `false`, solo capitaliza la
 *   primera letra de la cadena (sentence case).
 * @returns {string} Cadena transformada. Retorna el argumento
 *   original sin modificar si no es un string válido o está vacío.
 *
 * @example
 * toTitleCase("hola mundo cruel");
 * // → "Hola Mundo Cruel"
 *
 * @example
 * toTitleCase("hola mundo cruel", false);
 * // → "Hola mundo cruel"
 *
 * @example <caption>Cadena con espacios al inicio/fin</caption>
 * toTitleCase("  hola mundo  ");
 * // → "Hola Mundo"
 *
 * @example <caption>Valor no válido</caption>
 * toTitleCase(null);
 * // → null  (con advertencia en consola)
 */
const toTitleCase = (str, allWords = true) => {
    if (typeof str !== "string" || str.trim().length === 0) {
        console.warn(
            "[toTitleCase] Debe ingresar una cadena de texto."
        );
        return str;
    }

    const trimmed = str.trim();

    if (!allWords) {
        return (
            trimmed[0].toUpperCase() + trimmed.slice(1).toLowerCase()
        );
    }

    return trimmed.replace(
        /\S+/g,
        word => word[0].toUpperCase() + word.slice(1).toLowerCase()
    );
};


if (typeof exports !== "undefined") {
    module.exports = { toTitleCase };
}


/**
 * MIT License
 *
 * Copyright (c) 2026
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */

/**
  * Asigna un valor a un elemento del DOM y dispara un evento
  * tras un retraso.
  * 
  * @param {string|Element} selector - Selector CSS o elemento del DOM.
  * @param {*} [value] - Valor opcional a asignar al elemento.
  * @param {string} eventType - Tipo de evento a disparar (ej. "input").
  * @param {number} [timeout=50] - Retraso en milisegundos.
  * @param {Object} [eventOptions={}] - Opciones para el evento.
  * @returns {number|undefined} ID del temporizador o undefined si falla.
  */
function triggerEvent(selector, value, eventType, timeout=50, 
                      eventOptions={}) {
    let element;
    if(selector instanceof Element){
        element = selector;
    } else if(typeof selector === "string" && selector !== ""){
        element = document.querySelector(selector);
    }

    if(!element){
        console.error(
            "[triggerEvent]", 
            "Debe incorporar un selector o un objeto Element."
        );
        return;
    }

    if(typeof eventType !== "string" || eventType.trim() === ""){
        console.error(
            "[triggerEvent]", 
            "Debe incorporar un eventType válido."
        );
        return;
    }

    if(typeof eventOptions !== "object" || eventOptions === null || 
        Array.isArray(eventOptions)){
        console.error(
            "[triggerEvent]", 
            "Debe incorporar un eventOptions válido (debe ser un objeto)."
        );
        return;
    }

    return setTimeout(function(){
        if(value !== undefined){
            element.value = value;
        }

        const event = new Event(eventType, eventOptions);
        element.dispatchEvent(event);
    }, timeout);
}



if (typeof exports !== "undefined") {
    module.exports = { triggerEvent };
}

/**
 * Helpers para manejar los json provenientes de Google Sheets.
 * 
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 */
class GapiSheetData {
    constructor(options){
        const defaults = {
            gapi_key: "AIzaSyCq2wEEKL9-6RmX-TkW23qJsrmnFHFf5tY",
            gapi_uri: "https://sheets.googleapis.com/v4/spreadsheets/"
        };
        let opts = Object.assign({}, defaults, options);
        this.gapi_key = opts.gapi_key;
        this.gapi_uri = opts.gapi_uri;
    }


    /**
     * URI para obtener el json de google sheet.
     * 
     * @param {string} page Nombre de la página a obtener.
     * @param {string} spreadsheet Id del documento Google Sheet.
     * @param {string} api_key Google API Key.
     * @returns {string} URL
     */
    url = (page, spreadsheet, api_key) => {
        if(!page || typeof page !== "string"){
            throw new Error("El parámetro 'page' es requerido.");
        }
        if(!spreadsheet || typeof spreadsheet !== "string"){
            throw new Error("El parámetro 'spreadsheet' es requerido.");
        }
        const key = api_key || this.gapi_key;
        return [
            this.gapi_uri, spreadsheet, "/values/",
            encodeURIComponent(page), "?key=", key, "&alt=json"
        ].join("");
    };


    /**
     * Retorna los elementos del json estructurados en feed,
     * entries y headers.
     *
     * @param {object} json Respuesta JSON de la API de Google Sheets.
     * @returns {{feed: object[], entries: object[], headers: object}}
     */
    json_data = (json) => {
        if(!json || !json.values || !json.values.length){
            throw new Error(
                "El parámetro 'json' debe contener una propiedad 'values'"
                + " con al menos una fila."
            );
        }
        const feed = this.feed(json);
        return {
            "feed": feed,
            "entries": this.entries(feed),
            "headers": this.headers(feed)
        };
    };


    /**
     * Retorna con una estructura más cómoda para usar
     * @param {object} response Feed Json 
     * @returns {object}
     */
    feed = (response, lowercase = true) => {
        const rawKeys = response.values[0];
        const regex = / |\/|_/ig;
        const keyCount = rawKeys.length;
        const processedKeys = new Array(keyCount);
        for(let i = 0; i < keyCount; i++){
            processedKeys[i] = lowercase
                ? rawKeys[i].toLowerCase().replace(regex, "")
                : rawKeys[i].replace(regex, "");
        }

        const rows = response.values;
        const len = rows.length;
        const entry = new Array(len - 1);
        for(let k = 1; k < len; k++){
            const v = rows[k];
            const zip = {};
            for(let i = 0; i < keyCount; i++){
                zip[processedKeys[i]] = i < v.length ? v[i].trim() : "";
            }
            entry[k - 1] = zip;
        }
        return entry;
    };


    /**
     * Variables.
     */
    gapi_feed_row = (data, separator="-", filter_prefix=true) => {
        const prefix = filter_prefix ? "filtro-" : "";
        const feed_keys = Object.entries(data);
        const clean = k => k.replace("gsx$", "")
                            .replace(prefix, "").replace(/-/g, separator);
        let list = {};
        feed_keys.map(v => list[clean(v[0])] = v[1]["$t"]);
        return list;
    };

    /**
     * Retrona las entradas excluyendo el primer row, ya que 
     * pertenece a los headers.
     * 
     * @param {object} feed 
     * @returns {object}
     */
    entries = (feed) => {
        return feed.slice(1);
    };

    /**
     * Obtiene el primer row que es igual a los headers.
     * @param {*} feed 
     * @returns 
     */
    headers = (feed) => {
        return feed[0];
    };
};



if (typeof exports !== "undefined") {
    module.exports = GapiSheetData;
}

/**
 * 
 */
ponchoTableLegacyPatch = () => {
    document
        .querySelectorAll("select[id=ponchoTableFiltro]")
        .forEach(element => {
            // const node = element.closest(".form-group");
            const node = element.parentElement;
            const newElement = document.createElement("div");
            newElement.id = "ponchoTableFiltro";
            newElement.classList.add("row");
            node.parentElement.appendChild(newElement);
            node.remove();
    });
};


function ponchoTable(opt) {
    // if (!opt || typeof opt !== "object" || Array.isArray(opt)) {
    //     throw new TypeError("ponchoTable: `opt` debe ser un objeto de configuración.");
    // }

    // const hasDataSource = opt.jsonData || opt.jsonUrl ||
    //     (opt.hojaNombre && opt.idSpread) ||
    //     (opt.hojaNumero && opt.idSpread);

    // if (!hasDataSource) {
    //     throw new Error(
    //         "ponchoTable: Se requiere una fuente de datos. " +
    //         "Definí `jsonData`, `jsonUrl`, o bien `idSpread` con `hojaNombre` o `hojaNumero`."
    //     );
    // }

    ponchoTableLegacyPatch();
    return ponchoTableDependant(opt);
}


/**
 * PONCHO TABLE
 *
 * @summary PonchoTable con filtros dependientes
 *
 * @author Agustín Bouillet <abouillet@sicyt.gob.ar>
 * @requires jQuery, slugify
 * @see https://github.com/argob/poncho/blob/master/src/js/poncho-table/readme.md
 * @see https://datatables.net
 *
 *
 * MIT License
 *
 * Copyright (c) 2022 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
const ponchoTableDependant = opt => {
    var gapi_data;
    var filtersList = [];

    var wizard = (opt.hasOwnProperty("wizard") && opt.wizard ?
            true : false);

    var emptyLabel = (opt.hasOwnProperty("emptyLabel") && opt.emptyLabel ?
            opt.emptyLabel : "Todos");
    var filtro = {};

    var orderFilter = (opt.hasOwnProperty("orderFilter") && opt.orderFilter ?
            opt.orderFilter : false);

    var resetValues = (opt.hasOwnProperty("resetValues") && typeof opt.resetValues == "boolean" ? 
            opt.resetValues : true);

    var asFilter = {};

    var allowedTags = ["*"];

    var pushState = (opt.hasOwnProperty("pushState") && 
        opt.pushState == true ? true : false);

    var copyResults = (opt.hasOwnProperty("copyResults") && 
        opt.copyResults == true ? true : false);

    // urlParams dependiente de las opciones copyResults o pushState
    var urlParams = false;
    if(opt.hasOwnProperty("urlParams") && opt.urlParams == true){
        urlParams = true;

    } else if( copyResults == true || pushState == true){
        urlParams = true;
    }

    let markdownOptions = {
        "tables": true,
        "simpleLineBreaks": true,
        "extensions": [
            "details",
            "images",
            "alerts",
            "numbers",
            "ejes",
            "button",
            "target",
            "bootstrap-tables",
            "video"
        ]
    };

    // Loader
    document.querySelector("#ponchoTable").classList.add("state-loading");

    if (jQuery.fn.DataTable.isDataTable("#ponchoTable")) {
        jQuery("#ponchoTable").DataTable().destroy();
    }


    /**
     * Ordena alfanuméricamente
     * @example
     * // ["Arroz", "zorro"]
     * ["zorro", "Arroz"].sort(_sortAlphaNumeric)
     * @return {object}
     */
    const sortAlphaNumeric = (a, b) => {
        return a.toString().localeCompare(b.toString(), "es", {numeric: true});
    };


    /**
     * Objeto agrupando filtros descendentes y ascendentes.
     * 
     * @param {object} data Array con la configuración realizada por el 
     * usuario en `orderFilter`.
     * @example
     * // {
     * //     asc: ["filtro-estado", "filtro-categoria"], 
     * //     desc: ["filtro-ubicacion"]
     * // }
     * [["filtro-ubicacion", "desc"],[ "filtro-estado"], "filtro-categoria"]
     * @returns {object}
     */
    const _getOrderType = (data) => {
        if (!Array.isArray(data)) {
            return { asc: [], desc: [] };
        }

        return data.reduce((acc, item) => {
            const [field, order="asc"] = (Array.isArray(item) ? 
                    item : [item, 'asc']);

                    const orderToLower = order.toLowerCase();
            const validKey = (["asc", "desc"].includes(orderToLower) ? 
                    orderToLower : "asc");

            acc[validKey].push(field);
            return acc;
        }, {asc: [], desc: []});
    };


    /**
     * De acuerdo a las opciones del usuario, ordena el listado o lo deja
     * en la secuencia en la que llega.
     *
     * @summary Si `orderFilter` es _boolean_ y es true, entonces todos usan sort.
     * Si `orderFilter` es array filtro según la disponibilidad del filtro.
     * 
     * @see sortAlphaNumeric()
     * @param {object} data Array con el contenido de cada filtro.
     * @param {string} filter Nombre del filtro.  
     * @returns {object}
     */
    const _sortAlphaNumeric = (data, filter) => {
        // filter debe ser string
        if(typeof filter !== "string"){
            console.error(
                "Error:", 
                `_filter_ debe ser string. Recibió: ${typeof filter}`);
            return;
        }
        // data debe ser array
        if(!Array.isArray(data)){
            console.error(
                "Error:", 
                `_data_ debe ser object. Recibió: ${typeof data}`);
            return;
        }

        // Validación
        if(typeof orderFilter === "boolean" && orderFilter){
            return data.sort(sortAlphaNumeric);
        } 

        const orderType = _getOrderType(orderFilter);
        const {asc, desc} = orderType;

        if(Array.isArray(orderFilter) && asc.includes(filter)){
            return data.sort(sortAlphaNumeric);
        } else if(desc.includes(filter)){
            return data.sort(sortAlphaNumeric).reverse();
        }

        return data;
    };


    /**
     * Resultados únicos
     *
     * @param {object} list Array del que se quiere obtener
     * resultados únicos.
     * @returns {object}
     */
    const distinct = list => [... new Set(list)];


    /**
     * Select option
     *
     * @summary Crea un tag _option_ para un _select_.
     * @param {integer} parent Índice según el listado de filtros.
     * @param {string} label Valor para el label o texto visible.
     * @param {string} value Valor para el attributo _value_.
     * @param {boolean} selected Si el item debe mostrarse seleccionado.
     * @return {object}
     */
    const _optionSelect = (parent=0, label, value, selected=false) => {
            var select_option = document.createElement("option");
            select_option.value = value.toString().trim();
            select_option.dataset.column = parent;
            select_option.textContent = label.toString().trim();
            if(selected){
                select_option.setAttribute("selected", "selected");
            }
            return select_option;
    };


    /**
     * Prepara el término para ser buscado por REGEX
     *
     * @summary Escapa caracteres especiales utilizados en la sintáxis
     * de expresiones regulares.
     * @see replaceSpecialChars() en poncho.min.js
     * @param {string} term Término a buscar.
     * @example
     * // return Simbrón \(3\.180\)
     * _searchTerm("Simbrón (3.180)")
     * @return {string}
     */
    const _searchTerm = (term="") => {
        return term.toString().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    };


    /**
     * Evita un valor negativo
     */
    const _parentElement = value => (value <= 0 ? 0 : value);


    /**
     * Retorna los valores de los filtros
     */
    const _filterValues = () => {
        return [...document.querySelectorAll("[data-filter]")]
            .map(e => e.value);
    };


    /**
     * Showdown habilitado.
     *
     * Verifica si la librería _showdown_ está disponible.
     * @returns {boolean}
     */
    const _isMarkdownEnable = () => {
        if(typeof showdown !== "undefined" &&
            showdown.hasOwnProperty("Converter")){
                return true;
        }
        return false;
    };


    /**
     * Verifica si las extensiones showdown están definidas.
     *
     * @param {object} extensions
     * @returns {boolean}
     */
    const _isShowdownExtensionEnable = () => {
        const markdownOptions = _markdownOptions();
        const r = markdownOptions.extensions.every(e => {
            try {
                showdown.extension(e);
                return true;
            } catch (error) {
                return false;
            }
        });
        return r;
    };


    /**
     * Opciones para el componente showdonwjs
     *
     * @summary Si el usuario asigno opciones y extensiones, las usa; de otro
     * modo, usa las que están por defecto.
     * @returns {object}
     */
    const _markdownOptions = () => {
        if(opt.hasOwnProperty("markdownOptions") &&
                opt.markdownOptions === "object"){
            return opt.markdownOptions;
        }
        return markdownOptions;
    };


    /**
     * Convierte un string con sintaxis markdown
     * @param {stirng} str Cadena de texto a convertir
     * @returns {string}
     */
    const _markdownConvert = str => {
        if( typeof str !== "string" ){
            return;
        }
        if( !_isMarkdownEnable() ){
            return str;
        }
        
        let converter;
        if(_isShowdownExtensionEnable()){
            converter = new showdown.Converter( _markdownOptions() );
            return converter.makeHtml(str);
        }

        converter = new showdown.Converter();
        return converter.makeHtml(str);
    };


    /**
     * Botón poncho
     *
     * @summary Imprime un botón bootstrap.
     * @param {string} label Label para el botón.
     * @param {string} value Href para el botón.
     * @return {undefined}
     */
    const button = (label, value, ariaLabel=false) => {

        const srText = (ariaLabel ? `: ${ariaLabel}` : "")
            .replaceAll("*", "") + " (Abre en una nueva ventana)";

        const sr = document.createElement("span");
        sr.className = "sr-only";
        sr.textContent = srText;

        const btn = document.createElement("a");
        btn.classList.add("btn", "btn-primary", "btn-sm", "margin-btn");
        btn.href = value;
        btn.target = "_blank";
        btn.setAttribute("rel", "noopener noreferrer");
        btn.textContent = label;
        btn.appendChild(sr);

        return btn.outerHTML;
    };


    /**
     * Formato de fecha
     *
     * @summary Agrega una etiqueta datetime para mejorar la indexación
     * y el ordenamiento.
     * @return {undefined}
     */
    const tdDate = value => {
        const dateSplit = value.split("/");
        const finalDateIso = new Date(
            dateSplit[2], dateSplit[1] - 1, dateSplit[0]
        );

        const datetime = finalDateIso.toISOString().split("T")[0];

        const hiddenSpan = document.createElement("span");
        hiddenSpan.style.display = "none";
        hiddenSpan.textContent = datetime;

        const time = document.createElement("time");
        time.setAttribute("datetime", datetime);
        time.textContent = value;

        return hiddenSpan.outerHTML + time.outerHTML;
    };


    /**
     * Imprime los filtros
     *
     * @param {object} gapi_data Objeto con la información separada del
     * documento Google Sheet
     */
    const _createFilters = gapi_data => {
        // Contenedor
        document
            .querySelectorAll("#ponchoTableFiltro")
            .forEach(e => e.innerHTML = "");

        // Imprime cada uno de los filtros
        Object.keys(filtro).forEach((f, key) => {
            const columna = filtro[f][0].columna ? filtro[f][0].columna : 0;
            let toSort = filtro[f].map(e => e.value)
            let list_filter = _sortAlphaNumeric(toSort, f);

            const tplCol = document.createElement("div");

            if(opt.hasOwnProperty("filterClassList")){
                const classList = (typeof opt.filterClassList === "string" ?
                        opt.filterClassList.split(" ") : opt.filterClassList);
                tplCol.classList.add(...classList);
            } else {
                const cols = Math.floor(12 / Object.keys(filtro).length);
                tplCol.classList.add("col-sm-12", `col-md-${cols}`);
            }
            tplCol.dataset.index = key;
            tplCol.dataset.filterName = f;

            // If wizzard
            if(wizard && key > 0){
                tplCol.style.display = "none";
            }

            const tplForm = document.createElement("div");
            tplForm.className = "form-group";

            const formLabel = document.createElement("label");
            formLabel.setAttribute("for", f);
            formLabel.textContent = gapi_data.headers[`filtro-${f}`];

            const select = document.createElement("select");
            select.classList.add("form-control");
            select.dataset.filter = 1;
            select.name = f;
            select.id = f;

            select.appendChild(_optionSelect(columna, emptyLabel, "", true));
            list_filter.forEach(item => {
                if(!item){
                    return;
                }
                select.appendChild(_optionSelect(columna, item, item, false));
            });

            tplForm.appendChild(formLabel);
            tplForm.appendChild(select);
            tplCol.appendChild(tplForm);
            const tableFiltroCont = document.querySelector("#ponchoTableFiltro");
            tableFiltroCont.appendChild(tplCol);
        });
    };


    /**
     * Imprime la tabla
     *
     * @param {object} gapi_data Objeto con la información separada del
     * documento Google Sheet
     */
    const _createTable = gapi_data => {
        // Table thead > th
        const thead = document.querySelector("#ponchoTable thead");
        thead.innerHTML = "";

        const theadTr = document.createElement("tr");
        Object.keys(gapi_data.headers).forEach((header, key) => {
            const th = document.createElement("th");
            th.textContent = gapi_data.headers[header];
            th.setAttribute("scope", "col");
            theadTr.appendChild(th);
        });
        thead.appendChild(theadTr);

        // Table caption
        const tableCaption = document.querySelector("#ponchoTable caption");
        tableCaption.innerHTML = "";
        tableCaption.textContent = opt.tituloTabla;

        // Tbody instance
        const tableTbody = document.querySelector("#ponchoTable tbody");
        tableTbody.innerHTML = "";

        // CONTENIDO FILAS
        gapi_data.entries.forEach((entry, key) => {

            if(!Object.values(entry).some(f => String(f).trim())){
                return;
            }

            // si se desea modificar la entrada desde opciones
            entry = (typeof opt.customEntry === "function" &&
                opt.customEntry !== null ? opt.customEntry(entry) : entry);

            // Inserta el row.
            const tbodyRow = tableTbody.insertRow();
            tbodyRow.id = "id_" + key;

            // Recorro cada uno de los títulos
            Object.keys(gapi_data.headers).forEach(header => {
                let filas = entry[header];

                if (header.startsWith("btn-") && filas != "") {

                    let ariaLabel = false;
                    let repl = "";
                    const getAriaLabel = header.split("-").slice(-1);
                    if(gapi_data.headers.hasOwnProperty(getAriaLabel)){
                        ariaLabel = entry[ getAriaLabel ];
                        repl = `-${getAriaLabel}`;
                    }
                    const label = header.replace("btn-", "").replace(repl, "").replaceAll("-", " ");
                    // const refactorLabel = (ariaLabel ? 
                    //         label.replace(repl,"") : label);
                    filas = button(label, filas, ariaLabel);

                } else if (header.startsWith("fecha-") && filas != "") {
                    filas = tdDate(filas);
                }

                const cell = tbodyRow.insertCell();
                cell.dataset.title = gapi_data.headers[header];
                if (filas == ""){
                    cell.className = "hidden-xs";
                }

                // Si showdown está incluido lo uso
                // @todo Usar showdown fuera de la función. Usarlo en options.
                let allowed_tags = (opt.hasOwnProperty("allowedTags") ?
                        opt.allowedTags : allowedTags);

                // Las etiquetas `<a>` y `<time>` junto con `<span>`, están
                // permitidas si existen los prefijos _btn-_ y _fecha-_
                // respectivamente.
                if(header.startsWith("btn-") && filas != ""){
                    allowed_tags = [...allowed_tags, "a", "span"];
                } else if(header.startsWith("fecha-") && filas != ""){
                    allowed_tags = [...allowed_tags, "span", "time"];
                }

                const cleannedText = secureHTML(filas, allowed_tags);
                if(_isMarkdownEnable()){
                    cell.innerHTML = _markdownConvert(cleannedText);
                } else {
                    cell.innerHTML = cleannedText;
                }
            });
        });
    };


    /**
     * Matriz filtro
     *
     * @summary Reune los filtros y por cada uno de ellos guarda los
     * datos —únicos—, de esa entrada.
     * @param {object} gapi_data Objeto con la información separada del
     * documento Google Sheet
     * @example
     * {
     *    nombre_filtro : [
     *        {
     *            columna: 0,
     *            value: "elemento"
     *        },
     *        ...
     *    ]
     * }
     * @return {object}
     */
    const flterMatrix = (gapi_data, filtersList) => {
        let filters = {};
        filtersList.forEach((filter, key) => {
            let entiresByFilter = [];
            if(asFilter.hasOwnProperty(filtersList[key])){
                entiresByFilter = asFilter[filtersList[key]];
            } else {
                entiresByFilter = gapi_data.entries.map(entry => entry[filter]);
            }

            const uniqueEntries = _sortAlphaNumeric(
                distinct(entiresByFilter), filter
            );

            filter = filter.replace("filtro-", "");
            filters[filter] = [];
            uniqueEntries.forEach(entry => {
                filters[filter].push({"columna": key, "value": entry});
            });
        });
        return filters;
    };


    /* HELPERS FILTRO DEPENDIENTE */
    /**
     * Valida los parents
     *
     * @param {integer} parent Índice (filtro) seleccionado.
     * @return {boolean}
     */
    const _validateSteps = (parent, entry, label, values) => {
        // Verifico que por cada entrada el valor(label), se
        // encuentre en cada uno de los parents.
        // El bucle termina cuando llega al índice seleccionado.
        const range = [...Array(_parentElement(parent + 1)).keys()];
        const results = range.map(i => {
            // Chequeo si el valor del select es igual al parent o
            // si en su defecto, está vacío.
            if(
                (
                (entry[filtersList[_parentElement(parent-1)]] ==
                values[_parentElement(parent-1)]) &&
                (entry[filtersList[_parentElement(parent)]] == label)
                ) ||  values[_parentElement(parent-1)] == "")
            {
                return true;
            }
            return false;
        });
        return results.every(e => e);
    };

    /**
     * Trae todos los elementos de un filtro en base a su parent.
     *
     * @param {integer} parent Indice de filtro seleccionado.
     * @param {integer} children Indice del hijo del seleccionado.
     * @param {string} label value del filtro seleccionado.
     * @return {object} Listado de elementos únicos para el select.
     */
    const _allFromParent = (parent, children, label) => {
        // Early return si no hay datos
        if (!gapi_data?.entries?.length) {
            return [];
        }

        const parentIndex = _parentElement(parent);
        const childIndex = _parentElement(children);
        const isCustom = _isCustomFilter(children, filtro);
        const isEmptyLabel = label === "";

        // Cachear las claves de filtersList para evitar accesos repetidos
        const parentFilterKey = filtersList[parentIndex];
        const childFilterKey = filtersList[childIndex];
        const childKey = _getFilterKey(childFilterKey);

        // Pre-calcular filtros custom si es necesario
        let refactorFilter;
        if (isCustom) {
            refactorFilter = filtro[childKey].map(({columna, value}) => {
                const toCompare = _toCompareString(value);
                return {columna, value, toCompare}
            });

            // Si no hay filtros custom, retornar vacío
            if (!refactorFilter.length) {
                return [];
            }
        }

        // Usar Set para eliminar duplicados eficientemente
        const uniqueItems = new Set();

        // Un solo bucle sin flatMap
        for (const entry of gapi_data.entries) {
            // Verificación temprana del parent
            if (!isEmptyLabel && entry[parentFilterKey] !== label) {
                continue;
            }

            const evaluatedEntry = entry[childFilterKey];
            if (!evaluatedEntry) continue;

            if (isCustom) {
                // const entryLower = _toCompareString(evaluatedEntry);
                // Buscar coincidencias en filtros custom
                // for (const item of refactorFilter) {
                //     const {value, toCompare} = item;
                //     if (entryLower.includes( toCompare )) {
                //         uniqueItems.add( value );
                //     }
                // }

                for (const item of refactorFilter) {
                    const {value} = item;
                    uniqueItems.add(value);
                }

            } else {
                uniqueItems.add(evaluatedEntry);
            }
        }

        // Early return si no hay items únicos
        if (uniqueItems.size === 0) {
            return [];
        }

        // Convertir Set a Array y ordenar
        return uniqueItems;
        return _sortAlphaNumeric( Array.from(uniqueItems), childFilterKey );
    };


    /**
     * Prepara un string para una comparación case sensitive y sin
     * caracteres especiales.
     * @param {string} value Valor a comparar.
     * @returns {boolean}
     */
    // const _toCompareString = value => replaceSpecialChars(value.toLowerCase());
    const _toCompareString = value => slugify(value);


    /**
     * Lista los valores que deben ir en un filtro según su parent.
     *
     * @param {integer} parent Indice de filtro seleccionado.
     * @param {string} label value del filtro seleccionado.
     * @param {integer} children Indice del hijo del seleccionado.
     */
    const _filterOptionList = (parent, children, label) => {
        // Early return si no hay datos
        if (!gapi_data?.entries?.length) {
            return [];
        }

        const adjustedChildren = (children === filtersList.length ?
                children - 1 : children);
        const values = _filterValues();
        const parentIndex = _parentElement(adjustedChildren - 1);
        const childIndex = _parentElement(adjustedChildren);
        const isCustom = _isCustomFilter(adjustedChildren, filtro);

        // Cachear las claves de filtersList para evitar accesos repetidos
        const parentFilterKey = filtersList[parentIndex];
        const childFilterKey = filtersList[childIndex];
        const childKey = _getFilterKey(childFilterKey);
        const adjustedChildrenFilterKey = filtersList[adjustedChildren];

        // Pre-calcular filtros custom si es necesario
        let refactorFilter;
        if (isCustom) {
            refactorFilter = filtro[childKey].map(({columna, value}) => {
                const toCompare = _toCompareString(value);
                return {columna, value, toCompare}
            });

            // Si no hay filtros custom, retornar vacío
            if (!refactorFilter.length) {
                return [];
            }
        }

        const uniqueItems = new Set();

        for (const entry of gapi_data.entries) {
            // Verificaciones tempranas para evitar procesamiento innecesario

            if (entry[parentFilterKey] !== label){
                continue;
            }
            if (!_validateSteps(parent, entry, label, values)){
                continue;
            }

            const evaluatedEntry = entry[childFilterKey];
            if (!evaluatedEntry){
                continue;
            }

            if (isCustom) {
                const entryLower = _toCompareString(evaluatedEntry);

                // Buscar coincidencias en filtros custom
                for (const item of refactorFilter) {
                    const {toCompare, value} = item;
                    if (entryLower.includes( toCompare )) {
                        uniqueItems.add( value );
                    }
                }

            } else {
                uniqueItems.add(evaluatedEntry);
            }
        }

        // Early return si no hay items únicos
        if (uniqueItems.size === 0) {
            return [];
        }

        // Convertir Set a Array y ordenar
        return _sortAlphaNumeric(
            Array.from(uniqueItems), adjustedChildrenFilterKey
        );
    };

    /**
     * Cache para las claves de filtros
     * @type {Array|null}
     */
    let _filtersKeysCache = null;

    /**
     * Obtiene las claves de filtros con cache
     * @returns {Array}
     */
    const _getFiltersKeys = () => {
        if (_filtersKeysCache === null) {
            _filtersKeysCache = Object.keys(filtro);
        }
        return _filtersKeysCache;
    };

    /**
     * Construye la clave de filtro custom
     * @param {integer} key Indice de filtro
     * @returns {string}
     */
    const _getCustomFilterKey = key => {
        const filtersKeys = _getFiltersKeys();
        return `filtro-${filtersKeys[key]}`;
    };

    /**
     * Remueve el prefijo `filtro-`
     * @param {string} value 
     * @returns {string}
     */
    const _getFilterKey = value => String(value).replace("filtro-", "");
 
    /**
     * Tiene filtros personalizados
     * @param {integer} key Indice de filtro
     * @returns {boolean}
     */
    const _isCustomFilter = key => {
        const filterKey = _getCustomFilterKey(key);
        return asFilter.hasOwnProperty(filterKey);
    };

    /**
     * Listado de filtros personalizado
     * @param {integer} key Indice de filtro
     * @returns {object}
     */
    const _customFilter = key => {
        const filterKey = _getCustomFilterKey(key);
        return asFilter.hasOwnProperty(filterKey) ? asFilter[filterKey] : [];
    };


    /**
     * Filtra select hijos en base a un item del padre.
     *
     * @param {integer} filterIndex Índice de filtro o número de filtro.
     * @param {string} label Label del indice seleccionado
     * @return {void}
     */
    const _dependantFilters = (filterIndex, label) => {
        const filtros = _getFiltersKeys();
        const filterValues = _filterValues();
        const filtrosLength = filtros.length;

        // Redibujo los _option_ por cada `select` (filtro).
        // Hago un `for()` iniciando en el hijo de filterIndex.
        for(let i = filterIndex + 1; i < filtrosLength; i++){
            let itemList = _filterOptionList(filterIndex, i, label);

            if(itemList.length === 0){
                itemList = _allFromParent(filterIndex, i, label);
            }

            const select = document.querySelector(`#${filtros[i]}`);
            if (!select) continue;

            // Usar DocumentFragment para mejor rendimiento DOM
            const fragment = document.createDocumentFragment();
            fragment.appendChild(_optionSelect(i, emptyLabel, "", true));

            // Cachear el valor de filterValues[i] para evitar accesos repetidos
            const currentFilterValue = filterValues[i];

            itemList.forEach(e => {
                const trimmedValue = e.trim();
                if(!trimmedValue){
                    return;
                }
                // Mantengo el filtro del hijo si existe en el
                // listado filtrado.
                const checked = currentFilterValue === e;
                fragment.appendChild(_optionSelect(i, e, e, checked));
            });

            // Un solo reflow del DOM
            select.innerHTML = "";
            select.appendChild(fragment);
        }
    };


    /**
     * Asigna clases a un contenedor
     * @param {string} elementId ID del elemento
     * @param {Array|string} classList Clases a asignar
     * @returns {undefined}
     */
    const _setContainerClassList = (elementId, classList) => {
        if (!classList) return;

        const element = document.getElementById(elementId);
        if (!element) return;

        element.removeAttribute("class");
        const classes = Array.isArray(classList) ? classList : [classList];
        element.classList.add(...classes);
    };

    /**
     * Asigna selectores al contenedor de los filtros.
     * @returns {undefined}
     */
    const _filtersContainerClassList = () => {
        _setContainerClassList("ponchoTableFiltroCont", opt.filterContClassList);
    };

    /**
     * Asigna selectores al contenedor del buscador.
     * @returns {undefined}
     */
    const _searchContainerClassList = () => {
        _setContainerClassList("ponchoTableSearchCont", opt.searchContClassList);
    };


    /**
     * Si la URL tiene un valor por _hash_ lo obtiene considerandolo su id.
     * @returns {void}
     */
    const hasHash = () => {
        let hash = window.location.hash.replace("#", "");
        return hash || false;
    };


    /**
     * Visualización de la tabla
     *
     * @param {boolean} visibility Oculta y muestra la tabla.
     * @returns {undefined}
     */
    _hideTable = (visibility=true) => {
        const display = (visibility ? "none" : "block");
        const reverseDisplay = (visibility ? "block" : "none");
        document
            .querySelectorAll(
                `[data-visible-as-table="true"],#ponchoTable_wrapper`)
            .forEach(element => element.style.display = display);

        document
            .querySelectorAll(`[data-visible-as-table="false"]`)
            .forEach(element => element.style.display = reverseDisplay);
    };


    /**
     * Tipo de tabla responsive.
     * 
     * @param {string} type Uno de los tres tipo de columna.
     * @returns {string|undefined}
     */
    _responsiveType = function(type){
        if(typeof type !== "string"){
            console.error("El tipo de columna responsive debe ser un string.");
            return;
        }
        const typeToLower = type.toLowerCase();
        const types = ["none", "column", "inline"];
        if(!types.includes(typeToLower)){
            console.error("El tipo de columna responsive es inválido.");
            return;
        }

        return typeToLower;
    }


    /**
     * Valida las columnas para la tabla responsive
     * 
     * @param {object} cols Array con los números de columna válidos.
     * @returns {object|undefined}
     */
    _responsiveColumns = function(cols){
        if(!Array.isArray(cols)){
            console.error("Las columnas ocultas deben ");
            return;
        }

        if(!cols.every(e => typeof e === "number")){
            console.error("Solo son válidos los númerso enteros para columnas");
            return;
        }

        let sanitizedArray = [... new Set(cols)];
        const hasZeroAsigned = sanitizedArray.indexOf(0);
        const removedElement = (hasZeroAsigned !== -1 ? sanitizedArray.splice( 
                hasZeroAsigned, 1) : sanitizedArray);

        if(removedElement){
            console.warn(
                "la columna 0 no se puede asignar. Se borra la asignación.");
        }
        if(sanitizedArray.length < 1){
            console.error(
                `No hay columnas asignadas en el array: ${sanitizedArray}`);
            return;
        }

        return sanitizedArray;
    }


    /**
     * Compone el objeto para colsDefs.
     * 
     * @param {object} columns Array con los números de columna válidos.
     * @param {string} type Tipo de columna válido
     * @param {boolean} orderable Especifica si se puede ordenar por la columna.
     * @returns {object}
     */
    _responsiveCols = function(columns, orderable, type="none"){
        columns = _responsiveColumns(columns);

        if(!columns){
            return {};
        }

        return { 
            className: _responsiveType(type),
            orderable: (typeof orderable === "boolean" ? orderable : false),
            targets: columns                  
        };
    }


    /**
     * Asignación de prioridades en la versión responsive.
     * 
     * @example 
     * _responsivePriorities([1,2]);
     * // [{responsivePriority: 1, targets: 2}]
     * @param {*} priorities 
     */
    function _responsivePriorities(priorities){
        if(!Array.isArray(priorities)){
            console.error("`responsivePriorities`, debe ser un array.");
            return [];
        }
        const results = priorities.map(m => {
            const [responsivePriority=false, targets=false] = m;
            if(typeof responsivePriority !== "number"){
                console.error("El orden de prioridad debe ser un número.");
                return;
            }
            if(typeof targets !== "number"){
                console.warn(
                    `La asignación de columna debe ser un número. Se 
                    elimina el valor: "${targets}".`)
                return {responsivePriority};
            }
            return {responsivePriority, targets};
        });
        
        return results.filter(f => f);
    }


    /**
     * Modifica el tamaño de las columnas
     * @param {object} def Array con definiciones de ancho y target
     * @returns {object}
     */
    function _columnsWidth(def){
        if(!Array.isArray(def)){
            console.error("`columnsWidth`, debe ser un array.");
            return [];
        }
        const regex = /(?<value>[0-9]+)(?<measure>\%|px|em|rem|pt)/;
        const results = def.map(m => {
            const [width=false, targets=false] = m;
            if(!regex.test(width)){
                console.error(
                    "El valor asignado al ancho de columna no es válido.");
                return;
            }
            if(typeof targets !== "number"){
                console.warn(
                    `La asignación de columna debe ser un número. Se 
                    elimina el valor: "${targets}".`)
                return {width};
            }
            return {width, targets};
        });

        return results.filter(f => f);
    }


    /**
     * Ejecuta un evento
     * 
     * @param {string} selector Selector html
     * @param {string} value Valor para definir en el input
     * @param {string} eventType Tipo de evento, ej: click, change, keypress
     */
    function _eventDispatcher(selector, value, eventType){
        const element = document.querySelectorAll(`#${selector}`);
        element.forEach(ele => {
            setTimeout(function(){
                ele.value = value;
                const event = new Event(eventType);
                ele.dispatchEvent(event);
            },50)
        });
    }


    /**
     * 
     */
    function _resetForm(){
        const filters = filtersList.map(m => _getFilterKey(m));

        document
            .querySelectorAll(`#ponchoTableSearch`)
            .forEach(function(e){
                e.value = '';
            _eventDispatcher("ponchoTableSearch", "", "keyup");
        });

        for(let filter of filters){
            document
                .querySelectorAll(`#${filter}`)
                .forEach(function(e){
                    e.selectedIndex = 0;
            });
            _eventDispatcher(filter, "", "change");
        }
    }


    /**
     * Permite restablecer los filtros de búsqueda y el input search.
     * @returns {undefined}
     */
    function _resetFormButton() {
        // Verificación temprana
        if (!resetValues) {
            return;
        }

        // Remover botones existentes
        try {
            document
                .querySelectorAll("#poncho-table-reset-form")
                .forEach(e => e.remove());
        } catch (error) {
            console.error(error);
        }

        // Buscar contenedor de info
        const info = document.querySelector("#ponchoTable_info");
        if (!info) {
            return;
        }

        // Crear y configurar botón de reset
        const resetBtn = document.createElement("a");
        resetBtn.id = "poncho-table-reset-form";
        resetBtn.href = "#";
        resetBtn.textContent = "Restablecer";
        resetBtn.setAttribute("aria-label", "Restablecer resultados de la tabla");
        resetBtn.classList.add("js-pt-reset-form");

        // Agregar evento al botón
        resetBtn.addEventListener("click", e => {
            e.preventDefault();
            _resetForm();
        });

        // Agregar botón al contenedor
        const infoContainer = info.parentElement;
        infoContainer.classList.add("ponchotable-share");
        infoContainer.appendChild(resetBtn);
    }

    
    /**
     * window pushState
     * 
     * @param {string} url Url
     * @returns {undefined}
     */
    function _pushState(url){
        if (!pushState) {
            console.log('sin pushstate')
            return;
        }
        window.history.pushState({}, "", url);
    }


    /**
     * Imprime la url
     * @summary Imprime la url con varios métodos
     */
    function _shareLink(){
        if(!urlParams){
            return;
        }

        // @todo Permitir que se mantengan parámetros seteados previamente.
        // const searchUrl = new URLSearchParams(window.location.search);
        // let searchValues = Object.entries(Object.fromEntries(searchUrl));
        const url = new URL(window.location.pathname, window.location.origin);

        const filters = filtersList.map(m => _getFilterKey(m));
        const inputs = [ ...filters, "ponchoTableSearch" ];
        const inputValuesConcat = inputs.map(function(input){
            const v = document.getElementById(input);
            if(v){
                return [input, v.value];
            }
            return [];
        });


        if(!inputValuesConcat.some(s => s.length > 0)){
            return;
        }

        if(inputValuesConcat.some(e => e[1].length > 0)){
            _sharing();
        } else {
            document
                .querySelectorAll("#ponchoTableShareButton")
                .forEach(e => e.remove());
        }

        // Agrego parámetros
        inputValuesConcat.forEach(input => {
            let [key, value] = input;
            key = (key == "ponchoTableSearch" ? "buscar" : key);
            if(value.trim() == ""){
                return;
            }
            url.searchParams.append(key, value);
        });

        // Crea un tag <a/>
        document.querySelectorAll(".js-sharelink-tag").forEach(function(e){
            e.innerHTML = "";
            const label = e.dataset.label;
            const link = document.createElement("a");
            link.href = url.href;

            let refactorLabel = (label ? label : url.href);
            link.textContent = refactorLabel;

            e.appendChild(link);
        });

        // Imprime la url como texto en un attributo o en el cuerpo de la 
        // etiqueta.
        document.querySelectorAll(".js-sharelink-text").forEach(function(e){
            // Si el usuario agregó el dataset attr, imprimo la url 
            // en el attributo pasado como valor.
            const attr = e.dataset.attr;
            if(attr){
                e.setAttribute(attr, url.href);
            } else {
                e.innerHTML = url.href;
            }
        }); 

        _pushState(url.href);
    }


    /**
     * Crea un listener para copiar a porta-papeles
     * @returns {undefined}
     */
    function _copyToClipboard(){
        if(typeof copyToClipboard != "function"){
            return;
        }
        const toclipboard = document.querySelectorAll("[data-toclipboard]");
        toclipboard.forEach(elem => {
            const id = elem.dataset.toclipboard;
            elem.addEventListener("click", (e) => {
                e.preventDefault();
                copyToClipboard(`#${id}`);
            });
        });
    }


    /**
     * Crea un botón para compartir resultados
     * @returns {undefined}
     */
    function _sharing(){
        if(!copyResults){
            return;
        }

        try {
            document
                .querySelectorAll("#ponchoTableShareButton")
                .forEach(e => e.remove());
        } catch (error) {
            console.error("Error:", "No se encuentra el selector");
        }

        // 1. Crear el contenedor principal: <div class="dropdown">
        const dropdownDiv = document.createElement('div');
        dropdownDiv.classList.add('dropdown');
        dropdownDiv.id = "ponchoTableShareButton";

        // 2. Crear el botón: <button ...>
        const button = document.createElement('button');
        button.classList.add('btn', 'btn-sm', 'btn-default', 'dropdown-toggle');
        button.setAttribute('type', 'button');
        button.setAttribute('id', 'share-table-data');
        button.setAttribute('data-toggle', 'dropdown');
        button.setAttribute('aria-haspopup', 'true');
        button.setAttribute('aria-expanded', 'false');

        // Texto del botón
        button.textContent = 'Compartir resultados';

        // Span caret
        const caretSpan = document.createElement('span');
        caretSpan.classList.add('caret');
        button.appendChild(document.createTextNode(' '));
        button.appendChild(caretSpan);

        // 3. Crear el menú desplegable: <div class="dropdown-menu ...">
        const dropdownMenu = document.createElement('div');
        dropdownMenu.classList.add('dropdown-menu', 'p-y-1', 'p-x-1');
        dropdownMenu.setAttribute('aria-labelledby', 'share-table-data');

        // 4. Crear el párrafo para el enlace: <p class="js-sharelink-tag ...">
        const shareLinkP = document.createElement('p');
        shareLinkP.classList.add('js-sharelink-tag', 'm-b-0', 'small');
        shareLinkP.setAttribute('id', 'foo');

        // 5. Crear el enlace para copiar: <a href="#" ...>
        const copyLink = document.createElement('a');
        copyLink.setAttribute('href', '#');
        copyLink.setAttribute('data-toclipboard', 'foo');
        copyLink.classList.add(
            'small', 'btn', 'btn-sm', 'btn-default', 'm-b-0', 'm-t-1');
        copyLink.textContent = 'Copiar al portapapeles';

        // 6. Ensamblar la estructura
        dropdownMenu.appendChild(shareLinkP);
        dropdownMenu.appendChild(copyLink);

        dropdownDiv.appendChild(button);
        dropdownDiv.appendChild(dropdownMenu);

        const info = document.querySelector("#ponchoTable_info");
        const infoContainer = info.parentElement;
        infoContainer.classList.add("ponchotable-share");
        infoContainer.appendChild(dropdownDiv);

        // _styleOnHead();
        _copyToClipboard();
    }


    /**
     * Inicializa DataTable() y modifica elementos para adaptarlos a
     * GoogleSheets y requerimientos de ArGob.
     */
    const initDataTable = () => {
        const searchType = jQuery.fn.DataTable.ext.type.search;
        searchType.string = data => {
            return (!data ?
                "" :
                (typeof data === "string" ?
                    replaceSpecialChars(data) :
                    data));
        };

        searchType.html = data => {
            return (!data ?
                "" :
                (typeof data === "string" ?
                    replaceSpecialChars(data.replace( /<.*?>/g, "")) :
                    data));
        };

        /**
         * Instacia DataTable()
         */
        let dataTableOptions = {
            initComplete: (settings, json) => {
                if(wizard){
                    _hideTable();
                }
            },
            lengthChange: false,
            autoWidth: false,
            pageLength: opt.cantidadItems,
            columnDefs: [
                { 
                    type: "html-num",
                    targets: opt.tipoNumero
                },
                { 
                    targets: opt.ocultarColumnas, 
                    visible: false 
                }
            ],
            ordering: opt.orden,
            order: [
                [opt.ordenColumna - 1, opt.ordenTipo]
            ],
            dom: "<\"row\"<\"col-sm-6\"l><\"col-sm-6\"f>>" +
                "<\"row\"<\"col-sm-12\"i>>" +
                "<\"row\"<\"col-sm-12\"tr>>" +
                "<\"row\"<\"col-md-offset-3 col-md-6 "
                + "col-sm-offset-2 col-sm-8\"p>>",
            language: {
                sProcessing: "Procesando...",
                sLengthMenu: "Mostrar _MENU_ registros",
                sZeroRecords: "No se encontraron resultados",
                sEmptyTable: "Ningún dato disponible en esta tabla",
                sInfo: "_TOTAL_ resultados",
                sInfoEmpty: "No hay resultados",
                //"sInfoFiltered": "(filtrado de un total de _MAX_ registros)",
                sInfoFiltered: "",
                sInfoPostFix: "",
                sSearch: "Buscar:",
                sUrl: "",
                sInfoThousands: ".",
                sLoadingRecords: "Cargando...",
                oPaginate: {
                    sFirst: "<<",
                    sLast: ">>",
                    sNext: ">",
                    sPrevious: "<"
                },
                oAria: {
                    sSortAscending:
                        ": Activar para ordenar la columna "
                        + "de manera ascendente",
                    sSortDescending:
                        ": Activar para ordenar la columna de "
                        + "manera descendente",
                    paginate: {
                        first: "Ir a la primera página",
                        previous: "Ir a la página anterior",
                        next: "Ir a la página siguiente",
                        last: "Ir a la última página"
                    }
                }
            }
        };

        // Ancho de columnas
        if(typeof opt.columnsWidth !== "undefined" && opt.columnsWidth){
            dataTableOptions.columnDefs = dataTableOptions.columnDefs.concat(
                _columnsWidth(opt.columnsWidth));
        }

        /**
         * Opciones responsive
         */
        if(typeof opt.responsiveDetailsColumns !== "undefined" && 
                opt.responsiveDetailsColumns.length > 0){

            const responsiveDetails = _responsiveCols(
                opt.responsiveDetailsColumns, 
                opt.responsiveDetailsOrderable, 
                opt.responsiveDetailsType);

            const priorities = _responsivePriorities(opt.responsivePriorities);

            dataTableOptions.columnDefs = dataTableOptions.columnDefs.concat(
                responsiveDetails, priorities);

            dataTableOptions.responsive = true;
        }

        let tabla = jQuery("#ponchoTable").DataTable(dataTableOptions);

        /**
         * Buscador por palabra
         * @summary Ejecuta la búsqueda en cada keyup.
         */
        jQuery("#ponchoTableSearch").keyup(function() {
            tabla
                .search(jQuery.fn.DataTable.ext.type.search.string(this.value))
                .draw();
            _shareLink();
        });


        // REMUEVE LOS FILTROS
        jQuery("#ponchoTable_filter").parent().parent().remove();

        // MUESTRA FILTRO PERSONALIZADO
        const ponchoTableOption = 
            document.querySelectorAll("#ponchoTableFiltro option");
        if (ponchoTableOption.length > 1) {
            document
                .querySelector("#ponchoTableFiltroCont")
                .style.display = "block";
        }


        /**
         * Valida si un componente select tiene options con value.
         *
         * @summary El objeto de éste método es evitar traer selects que tengan
         * options vacíos.
         * @param {string} selector Selector del elemento select
         * @returns {boolean}
         */
        const _selectHasValues = selector => {
            const options = document.querySelectorAll(`${selector} option`);
            const result = Object.values(options).map(m => m.value).some(s => s);
            return result;
        }


        /**
         * Modo wizard para los filtros.
         *
         * @param {object} filters Listado de filtros.
         * @param {interger} column Indice de columna.
         * @param {string} valFilter Value del select
         * @returns {undefined}
         */
        const _wizardFilters = (filters, column=0, valFilter="") => {
            let tableStatus = false;

            filters.forEach((filter, key) => {
                const selectHasValues = _selectHasValues(`#${filter}`);
                let displayStatus = "none";

                if(selectHasValues && valFilter && key <= column + 1){
                    displayStatus = "block";

                } else if(selectHasValues && !valFilter &&  key <= column + 1){
                    const nextFilter = document
                        .querySelectorAll(`#${filters[column + 1]}`)
                    nextFilter.forEach(element => element.innerHTML = "");
                    displayStatus = "block";
                    tableStatus = false;
                }

                const currentFilter = document
                    .querySelectorAll(`[data-filter-name="${filter}"]`)
                currentFilter
                    .forEach(element => element.style.display = displayStatus);
            });

            if(
                _selectHasValues(`#${filters[column]}`) &&
                valFilter &&
                !_selectHasValues(`#${filters[column + 1]}`)
            ){
                tableStatus = true;
            }


            if(tableStatus){
                _hideTable(false);
            } else {
                _hideTable();
            }
        };


        /**
         * Filtro en el change de cada select (filtro).
         *
         * @summary Por por cada interacción con un filtro, obtiene el índice de
         * columna y lo pasa con el valor del select a _dependantFilters(). Ésta
         * funciión redibuja los filtros en de forma dependiente según el valor
         * de la elección.
         * @see replaceSpecialChars() on poncho.min.js
         * @return {undefined}
         */
        jQuery("select[data-filter]").change(function() {
            const column = jQuery(this).find("option:selected").data("column");
            const valFilter = jQuery(this).find("option:selected").val();

            _dependantFilters(column, valFilter);

            // Restablece los datos en la tabla
            tabla.columns().search("").columns().search("").draw();

            const filters = Object.keys(filtro);
            const filterValues = _filterValues();
            const filterIndex = filter => {
                return Object
                        .keys(gapi_data.headers)
                        .indexOf(`filtro-${filter}`);
            };

            filterValues.forEach((f, k) => {
                const columnIndex = filterIndex(filters[k]);
                const term = _searchTerm(filterValues[k]);
                const cleanTerm = _searchTerm(
                    replaceSpecialChars(filterValues[k])
                );

                if(_isCustomFilter(k, filtro)){
                    tabla.columns(columnIndex)
                        .search(_toCompareString(filterValues[k]));
                } else {
                    tabla
                        .columns(columnIndex)
                        .search(
                            (filterValues[k] ? `^(${term}|${cleanTerm})$` : ""),
                            true, false, true
                        );
                }
            });

            tabla.draw();
            if(wizard){
                _wizardFilters(filters, column, valFilter);
            }
            _shareLink();
        });


        function filterParams(filterList, str){
            const regex = new RegExp('filter(?<index>(?:[1-9][0-9]|[1-9]))', '');
            const regexResult = regex.exec(str);

            if(regexResult === null){
                return str;
            }

            const filters = filterList.map(m => m.replace("filtro-", ""));
            const filter = filters[ regexResult.groups.index - 1 ];
            return (typeof filter !== "undefined" ? filter : str);
        }


        // Si está habilitada la búsqueda por hash.
        if(opt.hasOwnProperty("hash") && opt.hash){
            const term = hasHash();
            const searchTerm = (term ? decodeURIComponent(term) : "");
            const element = document.querySelectorAll("#ponchoTableSearch");
            element.forEach(ele => {
                ele.value = searchTerm;
                tabla
                    .search(jQuery.fn.DataTable.ext.type.search.string(searchTerm))
                    .draw();
            });
        }


        // Si está seteado urlParams habilita los filtros y búsquedas por
        // Url.
        if(urlParams){
            const u = new URLSearchParams(window.location.search);
            for (const key of u.keys()){
                let value =  u.get(key);
                let refactorKey = filterParams(filtersList, key);

                if(value.trim() == ""){
                    return;
                }

                if(key == "buscar"){
                    _eventDispatcher(`ponchoTableSearch`, value, "keyup");
                } else {
                    _eventDispatcher(refactorKey, value, "change");
                }
            };
        }
    } // end initDataTable


    /**
     * Permite definir el orden de los headers.
     * @param {*} headers {object}
     * @param {*} order
     * @returns
     */
    const _headersOrder = (headers) => {
        if(opt.hasOwnProperty("headersOrder") && opt.headersOrder.length > 0){
            let refactorHeaders = {};
            for(i of opt.headersOrder){
                if( headers.hasOwnProperty(i) ){
                    refactorHeaders[i] = headers[i];
                }
            }
            return refactorHeaders;
        }
        return headers;
    };


    /**
     * Imprime DataTable
     *
     * @param {object} data JSON data
     */
    const render = data => {

        // Defino la variable global
        gapi_data = data;
        // Defino las entradas
        gapi_data.entries = (
            typeof opt.refactorEntries === "function" &&
            opt.refactorEntries !== null ?
            opt.refactorEntries(gapi_data.entries) : gapi_data.entries
        );
        // Defino los headers que se van a utilizar
        gapi_data.headers = (opt.hasOwnProperty("headers") && opt.headers ?
                opt.headers : gapi_data.headers);

        gapi_data.headers = _headersOrder(gapi_data.headers, opt.headersOrder);

        // Listado de filtros
        filtersList = Object
                .keys(gapi_data.headers)
                .filter(e => e.startsWith("filtro-"));
        // Filtro custom
        asFilter = (opt.asFilter ? opt.asFilter(gapi_data.entries) : {});
        // Filtro custom
        filtro = flterMatrix(gapi_data, filtersList);

        _filtersContainerClassList();
        _searchContainerClassList();
        _createTable(gapi_data);
        _createFilters(gapi_data);

        document.querySelector("#ponchoTableSearchCont")
                .style.display = "block";
        document.querySelector("#ponchoTable")
                .classList.remove("state-loading");

        initDataTable();
        _shareLink();
        _resetFormButton();

        setTimeout(() => {
            const ele = document.querySelectorAll(
                `[id^="dt-search-"], #ponchoTable_filter`
            );
            ele.forEach(elem => {
                elem.closest(".row").remove();
            });

        }, 300);

    };


    /**
     * Obtiene el sheet e inicializa la tabla y filtros.
     *
     * @param {string} url URL del dataset JSON
     */
    const getSheetValues = url => {
        jQuery.getJSON(url, function(data){
            const gapi = new GapiSheetData();
            gapi_data = gapi.json_data(data);

            render(gapi_data);
        }); // end async
    };


    /**
     * Obtiene el sheet por número de hoja y nombre del spread.
     *
     * @param {integer} sheetNumber Número de hoja sin iniciar en 0.
     */
    const getSheetName = sheetNumber => {
        const gapi = new GapiSheetData();
        const uriApi = new URL(
            `https://sheets.googleapis.com/v4/spreadsheets/${opt.idSpread}/`
        );
        uriApi.searchParams.set("alt", "json");
        uriApi.searchParams.set("key", gapi.gapi_key);

        jQuery.getJSON(uriApi, function function_name(response) {
            var sheetName = response.sheets[sheetNumber - 1].properties.title;
            const uriSheet = gapi.url(sheetName, opt.idSpread);
            getSheetValues(uriSheet);
        });
    };

    // Según el caso en optiones.
    if (opt.jsonData){
        const headers = Object.fromEntries(
            Object.keys(opt.jsonData[0]).map(e => [e,e])
        );

        const data = {entries: opt.jsonData, headers};
        render(data);
    } else if (opt.jsonUrl) {
        getSheetValues(opt.jsonUrl);
    } else if(opt.hojaNombre && opt.idSpread){
        const url = new GapiSheetData().url(opt.hojaNombre, opt.idSpread);
        getSheetValues(url);
    } else if(opt.hojaNumero && opt.idSpread){
        getSheetName(opt.hojaNumero);
    } else {
        throw "¡Error! No hay datos suficientes para crear la tabla.";
    }

};


/**
 * Agenda
 *
 * @summary Agenda de eventos basada en PonchoTable donde se agrupan las
 * entradas por fecha de inicio, fecha de fin, y categoría.
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 * @requires jQuery, dataTables
 * @see https://github.com/argob/poncho/tree/master/src/js/poncho-table
 *
 *
 * MIT License
 *
 * Copyright (c) 2024 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
class PonchoAgenda {

    DATE_REGEX = /^([1-9]|0[1-9]|[1-2][0-9]|3[0-1])\/([1-9]|0[1-9]|1[0-2])\/([1-9][0-9]{3})$/;

    constructor(options={}){
        options.headers = this._refactorHeaders(options);
        options.headersOrder = this._refactorHeadersOrder(options);

        // Global Options
        this.opts = Object.assign({}, this.defaults, options);

        this.categoryTitleClassList = this.opts.categoryTitleClassList;
        this.itemContClassList = this.opts.itemContClassList;
        this.itemClassList = this.opts.itemClassList;
        this.groupCategory = this.opts.groupCategory;
        this.dateSeparator = this.opts.dateSeparator;
        this.startDateId = this.opts.startDateId;
        this.endDateId = this.opts.endDateId;
        this.timeId = this.opts.timeId;

        this.descriptionId = this.opts.descriptionId;
        this.criteriaOneId = this.opts.criteriaOneId;
        this.criteriaTwoId = this.opts.criteriaTwoId;
        this.criteriaThreeId = this.opts.criteriaThreeId;
    }


    /**
     * Opciones por defecto
     */
    defaults = {
        allowedTags: [
            "strong","span", "dl", "dt", "dd", "img", "em","button", "button",
            "p", "div", "h3", "ul", "li", "time", "a", "h1"],

        criteriaOneId: "destinatarios",
        criteriaThreeId: "destacado",
        criteriaTwoId: "url",
        descriptionId: "descripcion",
        categoryTitleClassList: ["h6", "text-secondary"],
        itemContClassList: ["list-unstyled"],
        itemClassList: ["m-b-2"],
        dateSeparator: "/",
        filterStatus: {
            header: "Estado",
            nextDates: "Próximas",
            pastDates: "Anteriores",
        },
        endDateId: "hasta",
        groupCategory: "filtro-ministerio",
        rangeLabel: "Fechas",
        startDateId: "desde",
        timeId: "horario",
    };


    /**
     * Agrega los indices range y filtro-status al al array si no existieran.
     *
     * @param {object} options Opciones para ponchoTabla y Agenda
     * @returns {object}
     */
    _refactorHeadersOrder = options => {
        if(options.hasOwnProperty("headersOrder") &&
                options.headersOrder.length > 0){
            let order = options.headersOrder;
            for(const i of ["range", "filtro-status"]){
                if(!options.headersOrder.includes(i)){
                    options.headersOrder.push(i);
                }
            }
            return order;
        }
        return [];
    };

    /**
     * Mapea los headers.
     *
     * @return {string} key Key del item.
     */
    _header = (key) => {
        return (this.opts.headers.hasOwnProperty(key) ?
                this.opts.headers[key] : key);
    };

    /**
     * Refactor de headers
     *
     * @summary Agrega los headers de range y filterheader a los
     * asignados en el JSON.
     * @param {object} options Opciones para ponchoTabla y Agenda
     * @returns {object}
     */
    _refactorHeaders = options => {
        let labelStatus = this.defaults.filterStatus.header;
        if(options?.filterStatus?.header){
            labelStatus = options.filterStatus.header;
        }

        let rangeLabel = this.defaults.rangeLabel;
        if(options?.rangeLabel){
            rangeLabel = options.rangeLabel;
        }

        const headers = {
            ...{ "range": rangeLabel},
            ...options.headers,
            ...{"filtro-status": labelStatus}
        };

        return headers;
    }


    /**
     * Showdown habilitado.
     *
     * Verifica si la librería _showdown_ está disponible.
     * @returns {boolean}
     */
    _isMarkdownEnable = () => {
        if(typeof showdown !== "undefined" &&
            showdown.hasOwnProperty("Converter")){
                return true;
        }
        return false;
    };


    /**
     * Opciones para markdown
     * @returns {object}
     */
    _markdownOptions = () => {
        if(this._isMarkdownEnable()){
            if(this.opts.hasOwnProperty("markdownOptions") &&
                typeof this.opts.markdownOptions === "object"){
                return this.opts.markdownOptions;
            }
        }
        return {};
    };


    /**
     * Convierte un string a markdown
     *
     * @param {string} str Cadena de texto a convertir
     * @returns {string}
     */
    _markdownConverter = str => {
        if(this._isMarkdownEnable()){
            const converter = new showdown.Converter(this._markdownOptions());
            return converter.makeHtml(str);
        }
        return str;
    };


    /**
     * Fecha pasada
     *
     * @param {string} fecha Fecha a evaluar
     * @returns {boolean}
     */
    _isPastDate = fecha => {
        if(!this._isValidDateFormat(fecha)){
            console.error(`La fecha no tiene un formato válido: ${fecha}`);
            return false;
        }

        const dateToEvaluate = this._dateParser(fecha).date.getTime();
        const current = this._currentDate().date.getTime();
        return current > dateToEvaluate;
    }


    /**
     * Formato para fecha y hora
     *
     * @param {objecct} date Fecha como objeto {day, month, year}
     * @param {object} time Tiempo como objeto {hours, minutes, seconds}
     * @returns {string}
     */
    _dateTimeFormat = (date, time=false) => {
        const {day, month, year} = date;
        const dateFormat = [day, month, year].join(this.dateSeparator);
        let timeFormat = "";
        if(time){
            timeFormat = [hours, minutes].join(":");
        }
        return dateFormat + timeFormat;
    };


    /**
     * Fecha al momento de ejecutarse el script.
     *
     * @returns {object} Retorna un objeto con: el día, mes, año y el
     * objeto Date en fecha.
     */
    _currentDate = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth() + 1;
        const day = today.getDate();
        const format = [
            this._pad(day),
            this._pad(month),
            year].join(this.dateSeparator);

        return {...this._dateParser(format), ...{format}};
    }

    /**
     * Rellena con ceros a la izquierda
     *
     * @param {string|int} num Numero a rellenar con ceros.
     * @param {int} counter Cantidad total de caracteres.
     * @returns {string}
     */
    _pad = (num, counter=2) => num.toString().padStart(counter, "0");


    /**
     * Parsea una fecha.
     *
     * @param {string} date Fecha en formato dd/mm/yyyy.
     * @param {string} time Tiempo en formato hh:mm:ss
     * @example
     * // {
     * //     day: '09',
     * //     month: '05',
     * //     year: '2012',
     * //     hours: '00',
     * //     minutes: '00',
     * //     date: Wed May 09 2012 00:00:00 GMT-0300...
     * // }
     * this._dateParser("09/05/2012")
     * @returns {object|boolean}
     */
    _dateParser = (date, time="00:00:00") => {
        if(!this._isValidDateFormat(date)){
            console.error(`Formato de fecha incorrecto: ${date}`);
            return;
        }
        const regex = this.DATE_REGEX;
        const result = regex.exec(date);
        const [, day, month, year] = result;
        const objectDate = new Date(`${year}-${month}-${day} ${time}`);

        return {
            day: this._pad(day),
            month: this._pad(month),
            year,
            hours: this._pad(objectDate.getHours()),
            minutes: this._pad(objectDate.getMinutes()),
            "date": objectDate
        }
    }


    /**
     * Valida el formato de la fecha.
     * @summary El formato de fecha aceptado es: dd/mm/yyyy.
     * Al momento de escribir este documento, no hay otro habilitado.
     * @example
     * // true
     * this._isValidDateFormat("09/05/2012")
     *
     * // false
     * this._isValidDateFormat("09/10/15")
     * @param {string} str Fecha en formato dd/mm/yyyy.
     * @returns {boolean}
     */
    _isValidDateFormat = str => {
        const regex = this.DATE_REGEX;
        const result = regex.exec(str);

        return (result !== null ? true : false);
    }


    /**
     * Agrupa contenidos por fecha y la categoría asignada.
     *
     * @param {object} datos JSON a procesar
     * @returns {object}
     */
    _groupByFingerprintAndCategory = (datos) => {
        const agrupados = {};

        for (const dato of datos) {
            const categoria = dato[this.groupCategory];
            const {fingerprint} = dato;
            if (!agrupados[fingerprint]) {
                agrupados[fingerprint] = {};
            }
            if (!agrupados[fingerprint][categoria]) {
                agrupados[fingerprint][categoria] = [];
            }
            agrupados[fingerprint][categoria].push(dato);
        }

        return agrupados;
    }


    /**
     * Rearmo el JSON para agregar filtros.
     *
     * @param {object} jsonData
     * @returns {object}
     */
    _refactorEntries = jsonData => {
        if(!jsonData){
            console.error("No se puede recorrer el script")
        }

        let entries = [];
        jsonData.forEach(element => {
            let desde = element[this.startDateId];
            let hasta = element[this.endDateId];
            // Si la columna `hasta` viene vacía le copio los datos de `desde`.
            hasta = (hasta.trim() === "" ? desde : hasta);

            const {pastDates, nextDates} = this.opts.filterStatus;
            const estado = (this._isPastDate(hasta) ? pastDates : nextDates);
            // dates
            const startDate = this._dateParser(desde);
            const endDate = this._dateParser(hasta);
            const startDateTime = startDate.date.getTime();
            const endDateTime = endDate.date.getTime();
            const fingerprint = [startDateTime, endDateTime].join("_");

            let range = this._dateTimeFormat(startDate);
            if(startDateTime != endDateTime){
                range = `Del ${this._dateTimeFormat(startDate)} al `
                    + `${this._dateTimeFormat(endDate)}`;
            }

            // refactor entry
            const entry = {
                ...element,
                ...{
                    "range": range,
                    "filtro-status": estado,
                    fingerprint,
                    desde,
                    hasta,
                }
            };
            entries.push(entry);
        });

        return entries;
    };


    /**
     * Compone el template para el item de la agenda
     *
     * @param {string} description Descriptión del item de la agenda.
     * @param {string} date Fecha formato dd/mm/yyyy
     * @param {string} time Horario en formato hh:mm:ss
     * @returns {object}
     */
    itemTemplate = (description, destinatarios, url,
            destacados, date, time) => {
        const itemContainer = document.createElement("dl");
                
        // time
        let timeElement;
        if(time){
            const datetime = this._dateParser(date, time);
            timeElement = document.createElement("time");
            timeElement.setAttribute("datetime", datetime.date.toISOString());
            timeElement.textContent = `${datetime.hours}:`
                + `${datetime.minutes}hs.`;
        } else {
            timeElement = document.createElement("span");
            timeElement.textContent = "--:--";
        }

        const data = [
            // Térm, definition, screenreader, dtoff, className
            [
                "Descripción",
                this._markdownConverter(description),
                true, true, "description"],
            [
                this._header(this.criteriaOneId),
                this._markdownConverter(destinatarios),
                false, true, "criteria-one"],
            [
                this._header(this.criteriaThreeId),
                this._markdownConverter(destacados),
                false, true, "criteria-three"],
            [
                this._header(this.criteriaTwoId),
                this._markdownConverter(url),
                false, true, "criteria-two"],
            [
                this._header(this.timeId),
                timeElement.outerHTML,
                false, true, "time"],
        ];

        data.forEach( elem => {
            const [term, definition, srOnly, dtOff, className] = elem;
            if(!definition){
                return;
            }

            const dt = document.createElement("dt");
            dt.textContent = term;
            dt.classList.add("agenda-item__dt", `agenda-item__dt-${className}`);
            if(srOnly){
                dt.classList.add("sr-only");
            }
            
            const dd = document.createElement("dd");
            dd.textContent = definition;
            dd.classList.add("agenda-item__dd", `agenda-item__dd-${className}`);

            if(dtOff){
                itemContainer.appendChild(dt);
            }
            itemContainer.appendChild(dd);
        });

        if(this.itemClassList.some(f=>f)){
            itemContainer.classList.add("agenda-item", ...this.itemClassList);
        }

        return itemContainer;
    };


    /**
     * Reagrupa las entradas dejando, por fecha, las entradas de la categoría.
     *
     * @param {object} entries
     * @returns {object}
     */
    _groupedEntries = entries => {
        let collect = [];
            // Nivel mismas fechas
            Object.values(entries).forEach(ele => {
            var entry;

            // Nivel ministerio
            // Cada iteración es un ministerio.
            Object.values(ele).forEach((element) => {
                var block = "";
                var title = "";

                const itemsContainer = document.createElement("div");
                if(this.itemContClassList.some(f=>f)){
                    itemsContainer.classList.add(...this.itemContClassList);
                }

                // Nivel items por ministerio
                element.forEach(a => {
                    entry = a;
                    if(title != entry[this.groupCategory]){
                        title = entry[this.groupCategory];

                        const titleElement = document.createElement("p");
                        if(this.categoryTitleClassList.some(f=>f)){
                            titleElement.classList.add(
                                ...this.categoryTitleClassList);
                            titleElement.textContent = title;
                            itemsContainer.appendChild(titleElement);
                        }
                    }

                    const item = this.itemTemplate(
                        a.descripcion, a.destinatarios, a.url,
                        a.destacados, a.desde, a.horario);
                    itemsContainer.appendChild(item);
                });

                block += itemsContainer.outerHTML;
                delete entry.fingerprint;
                let customData={};

                customData[this.descriptionId] = block;
                collect.push( {...entry, ...customData} );
            });
        });

        return collect;
    };


    /**
     * Valida si poncho tabla está importado
     * @returns {boolean}
     */
    _ponchoTableExists = () => {
        if(typeof ponchoTable !== "undefined"){
            return true;
        }
        return false;
    };


    /**
     * Imprime la tabla ponchoTable
     *
     * @returns {undefined}
     */
    render = () => {
        if(!this.opts.hasOwnProperty("jsonData")){
            console.error(
                "¡Hay un error en los datos pasados "
                + "a la función `PonchoAgenda`!");
            return;
        }

        const refactorEntries = this._refactorEntries(this.opts.jsonData);
        const groupedByDateAndCategory = 
                this._groupByFingerprintAndCategory(refactorEntries);
        this.opts.jsonData = this._groupedEntries(groupedByDateAndCategory);

        if(this._ponchoTableExists()){
            ponchoTable( this.opts );
        }
    };
};


if (typeof exports !== "undefined") {
    module.exports = PonchoAgenda;
}

/**
 * PONCHO UBICACIÓN
 * 
 * @param {object} options 
 * 
 * 
 * MIT License
 *
 * Copyright (c) 2023 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
var ponchoUbicacion = function(options) {
    var urlProvincias = '/profiles/argentinagobar/themes/contrib/poncho/resources/jsons/geoprovincias.json';
    var urlMunicipios = '/profiles/argentinagobar/themes/contrib/poncho/resources/jsons/geomunicipios.json';
    var urlLocalidades = '/profiles/argentinagobar/themes/contrib/poncho/resources/jsons/geolocalidades.json';
    var provincias;
    var municipios;
    var localidades;
    var iProvincia = jQuery('input[name="submitted[' + options.provincia + ']"]');
    var iMunicipio = jQuery('input[name="submitted[' + options.municipio + ']"]');
    var iLocalidad = jQuery('input[name="submitted[' + options.localidad + ']"]');
    var sProvincia;
    var sMunicipios;
    var sLocalidades;

    function init() {
        urlProvincias = (options.urlProvincias ? options.urlProvincias : urlProvincias);
        urlMunicipios = (options.urlMunicipios ? options.urlMunicipios : urlMunicipios);
        urlLocalidades = (options.urlLocalidades ? options.urlLocalidades : urlLocalidades);

        jQuery.getJSON(urlProvincias, function(data) {
            provincias = parseJsonProvincias(data);
            sProvincia = getSelectProvincias(provincias);
            addProvEvent();
            iProvincia.after(sProvincia);
            jQuery(sProvincia).select2();
        });

        jQuery.getJSON(urlMunicipios, function(data) {
            municipios = parseJsonMunicipios(data);
            sMunicipios = getSelectMunicipios(municipios, sProvincia.val());
            addMunEvent();
            iMunicipio.after(sMunicipios);
            jQuery(sMunicipios).select2();
        });

        jQuery.getJSON(urlLocalidades, function(data) {
            localidades = parseJsonLocalidades(data);
            sLocalidades = getSelectLocalidades(localidades, sProvincia.val());
            addLocEvent();
            iLocalidad.after(sLocalidades);
            jQuery(sLocalidades).select2();
        });
        iProvincia.hide();
        iMunicipio.hide();
        iLocalidad.hide();
    }


    /**
     * 
     * @param {*} data 
     * @returns 
     */
    function parseJsonProvincias(data) {
        provincias = [];
        data.provincias.forEach(function(provincia, index) {
            provincias.push(provincia);
        });
        return provincias;
    }

    /**
    * 
    * @param {*} data 
    * @returns 
    */
    function parseJsonMunicipios(data) {
        return data.municipios.map(municipio => {
            return {
                ...municipio,
                label: municipio.nombre_completo
            };
        });
    }
    
    /**
     * 
     * @param {*} data 
     * @returns 
     */
    function parseJsonLocalidades(data) {
        const seenByProvincia = new Map();
        return data.localidades.filter(localidad => {
            const provinciaId = localidad.provincia.id;
            const label = `${localidad.departamento.nombre} - ${localidad.nombre}`;
            if (!seenByProvincia.has(provinciaId)) {
                seenByProvincia.set(provinciaId, new Set());
            }
            const seenLabels = seenByProvincia.get(provinciaId);
            if (seenLabels.has(label)) {
                return false;
            }
            seenLabels.add(label);
            return true;
        }).map(localidad => {
            return {
                ...localidad,
                label: `${localidad.departamento.nombre} - ${localidad.nombre}`
            };
        });
    }


    /**
     * 
     */
    function addProvEvent() {
        sProvincia.on('change', function(e) {
            iProvincia.val('');
            iMunicipio.val('');
            iLocalidad.val('');
            sMunicipios.children('option:not(:first)').remove();
            sLocalidades.children('option:not(:first)').remove();
            if (sProvincia.val() != '') {
                iMunicipio.val(sMunicipios.find(":selected").text());
                iProvincia.val(sProvincia.find(":selected").text());

                var sAuxM = getSelectMunicipios(municipios, sProvincia.val());
                var sOptM = sAuxM.find('option');
                sMunicipios.append(sOptM);
                sMunicipios.val('');
                
                var sAuxL = getSelectLocalidades(localidades, sProvincia.val());
                var sOptL = sAuxL.find('option');
                sLocalidades.append(sOptL);
                sLocalidades.val('');

            }
        });
    }

    /**
    * 
    */
    function addMunEvent() {
        sMunicipios.on('change', function(e) {
            iMunicipio.val('');
            if (sMunicipios.val() != '') {
                iMunicipio.val(sMunicipios.find(":selected").text());
            }
        });
    }

    /**
     * 
     */
    function addLocEvent() {
        sLocalidades.on('change', function(e) {
            iLocalidad.val('');
            if (sLocalidades.val() != '') {
                iLocalidad.val(sLocalidades.find(":selected").text());
            }
        });
    }


    /**
     * 
     * @param {*} name 
     * @param {*} id 
     * @param {*} optionList 
     * @param {*} required 
     * @param {*} emptyOption 
     * @param {*} selected_item 
     * @returns 
     */
    function getDropDownList(name, id, optionList, required = false,
        emptyOption = false, selected_item = false) {

        var combo = jQuery("<select></select>")
            .attr("id", id).attr("name", name)
            .addClass("form-control form-select")
            .prop('required', required);
        
        if (emptyOption) {
            combo.append("<option value=''>Seleccione una opción</option>");
        }

        jQuery.each(optionList, function(i, el) {
            let selected = '';
            if (selected_item == el.nombre) {
                selected = ' selected="selected"';
            }
            const label = (el.label ? el.label : el.nombre);
            combo.append(
                `<option value="${el.id}"${selected}>${label}</option>`
            );
        });
        return combo;
    }


    /**
     * 
     * @param {*} provincias 
     * @returns 
     */
    function getSelectProvincias(provincias) {
        var provinciasOptions = [];

        provinciasOptions = provincias.sort(function(a, b) {
            var nameA = a.nombre.toUpperCase();
            var nameB = b.nombre.toUpperCase();
            return nameA.localeCompare(nameB);
        });
        var required = iProvincia.prop('required');
        var select = getDropDownList(
            'sProvincias', 'sProvincias', provinciasOptions,
            required, true, iProvincia.val()
        );
        return select;
    }

    /**
    * 
    * @param {*} municipios 
    * @param {*} provincia
    * @returns 
    */
    function getSelectMunicipios(municipios, provincia) {
        var muniSelect = {};
        var required = iMunicipio.prop('required');
        var select = null;
        
        if (iProvincia.val()) {
        muniSelect = municipios
                .filter(function(municipio) {
                    return String(municipio.provincia.id) == String(provincia);
                })
                .sort(function(a, b) {
                    var nameA = a.label.toUpperCase();
                    var nameB = b.label.toUpperCase();
                    return nameA.localeCompare(nameB);
                });
        emptyOption = false;
            select = getDropDownList(
                'sMunicipios', 'sMunicipios',
                muniSelect, required, emptyOption, iMunicipio.val()
            );
        }else {
            select = getDropDownList(
                'sMunicipios', 'sMunicipios',
            [], required, true, false
            );
        }
        
    return select;
    }


    /**
     * 
     * @param {*} localidades 
     * @param {*} provincia 
     * @returns 
     */
    function getSelectLocalidades(localidades, provincia) {
        var locaSelect = {};
        var required = iLocalidad.prop('required');
        var select = null;

        if (iProvincia.val()) {
            locaSelect = localidades
                .filter(function(localidad) {
                    return String(localidad.provincia.id) == String(provincia);
                })
                .sort(function(a, b) {
                    var nameA = a.label.toUpperCase();
                    var nameB = b.label.toUpperCase();
                    return nameA.localeCompare(nameB);
                });
            
             select = getDropDownList(
                'sLocalidades', 'sLocalidades',
                locaSelect, required, emptyOption, iLocalidad.val()
            );
        } else {
            select = getDropDownList(
                'sLocalidades', 'sLocalidades',
                [], required, true, false
            );
        }

        return select;
    }

    init();
};


/**
 * PonchoCharts
 * 
 * The MIT License (MIT)
 *
 * Copyright (c) 2016 Presidencia de la Nación Argentina
 *
 * Permission is hereby granted, free of charge, to any person obtaining
 * a copy of this software and associated documentation files (the
 * "Software"), to deal in the Software without restriction, including
 * without limitation the rights to use, copy, modify, merge, publish,
 * distribute, sublicense, and/or sell copies of the Software, and to
 * permit persons to whom the Software is furnished to do so, subject to
 * the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */


/**
 * PONCHO CHART
 *
 * Punto de entrada principal. Valida las opciones obligatorias y
 * decide si los datos se obtienen de un JSON inline, una URL
 * personalizada o la API de Google Sheets.
 *
 * @param {object} opt                    Configuración del gráfico.
 * @param {string} [opt.idSpread]         ID del spreadsheet de Google.
 * @param {string} [opt.hojaNombre]       Nombre de la hoja del spread.
 * @param {string} [opt.jsonUrl]          URL alternativa con datos JSON.
 * @param {string} [opt.jsonInput]        JSON inline (string).
 * @param {string} opt.tipoGrafico        Tipo de gráfico a renderizar.
 * @param {string} opt.idComponenteGrafico ID del elemento canvas/div.
 * @param {string} [opt.posicionLeyendas] Posición de la leyenda.
 * @param {boolean} [opt.mostrarLeyendas] Muestra u oculta la leyenda.
 * @param {boolean} [opt.porcentajes]     Muestra valores con "%".
 * @param {boolean} [opt.ejeYenCero]      Eje Y comienza en cero.
 * @param {string}  [opt.tituloGrafico]   Título visible del gráfico.
 * @param {string}  [opt.idTagTituloGrafico] ID del elemento de título.
 */
function ponchoChart(opt) {
    "use strict";

    if (chequeoOpcionesObligatorias(opt)) {
        if (opt.jsonInput) {
            console.log(opt.jsonInput);
            drawChart(jQuery.parseJSON(opt.jsonInput), opt);
        } else {
            var url = opt.jsonUrl ? opt.jsonUrl :
                "https://sheets.googleapis.com/v4/spreadsheets/"
                + opt.idSpread
                + "/values/"
                + opt.hojaNombre
                + "?alt=json&key=AIzaSyCq2wEEKL9-6RmX-TkW23qJsrmnFHFf5tY";
            jQuery.getJSON(url, function(data) {
                drawChart(data, opt);
            });
        }
    } else {
        if (typeof opt.idSpread == "undefined" || opt.idSpread == "") {
            console.warn(
                "Completar valor para la opción idSpread"
            );
        }
        if (
            typeof opt.hojaNombre == "undefined" ||
            opt.hojaNombre == ""
        ) {
            console.warn(
                "Completar valor para la opción hojaNombre"
            );
        }
        if (
            typeof opt.tipoGrafico == "undefined" ||
            opt.tipoGrafico == ""
        ) {
            console.warn(
                "Completar valor para la opción tipoGrafico"
            );
        }
        if (
            typeof opt.idComponenteGrafico == "undefined" ||
            opt.idComponenteGrafico == ""
        ) {
            console.warn(
                "Completar valor para la opción idComponenteGrafico"
            );
        }
        if (getTipoGrafico(opt.tipoGrafico) == "") {
            console.warn("Ingrese un tipo de gráfico válido");
        }
    }


    /**
     * Retorna el identificador de tipo de gráfico según la elección.
     *
     * @param {string} tipo Nombre legible del tipo de gráfico.
     * @returns {string} Clave interna del tipo, o "" si no es válido.
     */
    function getTipoGrafico(tipo) {
        const options = {
            Line: "line",
            Bar: "bar",
            Pie: "pie",
            Area: "line",
            "Horizontal Bar": "horizontalBar",
            "Stacked Bar": "bar",
            Mixed: "mixed",
            HeatMap: "heatmap",
            TreeMap: "treemap",
            MixedStacked: "mixedStacked",
            default: ""
        };
        return (options[tipo] || options["default"]);
    }


    /**
     * Renderiza un gráfico de torta (pie) con Chart.js.
     *
     * @param {Array}   etiquetas        Etiquetas de cada sector.
     * @param {Array}   datos            Valores numéricos de cada sector.
     * @param {string}  tipoGrafico      Tipo interno ("pie" o "doughnut").
     * @param {Array}   colores          Códigos de color para los sectores.
     * @param {string}  idGrafico        ID del elemento canvas.
     * @param {string}  posicionLeyendas Posición de la leyenda.
     * @param {object}  toltips          Configuración de tooltips.
     * @param {boolean} mostrarLeyendas  Muestra u oculta la leyenda.
     */
    function graficoTorta(
        etiquetas, datos, tipoGrafico, colores, idGrafico,
        posicionLeyendas, toltips, mostrarLeyendas
    ) {
        const $grafica = document.getElementById(idGrafico);
        const dataset = {
            data: datos,
            borderColor: colores,
            backgroundColor: colores,
            borderWidth: 2,
        };
        new Chart($grafica, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: [dataset]
            },
            options: {
                legend: {
                    display: mostrarLeyendas,
                    position: posicionLeyendas
                },
                responsive: true,
                tooltips: toltips,
            }
        });
    }


    /**
     * Renderiza un gráfico de línea con un único dataset.
     *
     * @param {Array}   etiquetas        Etiquetas del eje X.
     * @param {Array}   datos            Valores numéricos.
     * @param {string}  tipoGrafico      Tipo interno ("line").
     * @param {string}  color            Código de color de la línea.
     * @param {string}  label            Nombre del dataset en la leyenda.
     * @param {boolean} empiezaYenCero   Eje Y comienza en cero.
     * @param {string}  idGrafico        ID del elemento canvas.
     * @param {string}  posicionLeyendas Posición de la leyenda.
     * @param {object}  toltips          Configuración de tooltips.
     * @param {boolean} mostrarLeyendas  Muestra u oculta la leyenda.
     */
    function graficoLineaSimple(
        etiquetas, datos, tipoGrafico, color, label,
        empiezaYenCero, idGrafico, posicionLeyendas, toltips,
        mostrarLeyendas
    ) {
        const $grafica = document.getElementById(idGrafico);
        const dataset = {
            data: datos,
            borderColor: color,
            backgroundColor: color,
            borderWidth: 2,
            lineTension: 0,
            fill: false,
            label: label,
        };
        new Chart($grafica, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: [dataset]
            },
            options: {
                legend: {
                    display: mostrarLeyendas,
                    position: posicionLeyendas
                },
                tooltips: toltips,
                responsive: true,
                scales: {
                    yAxes: [{
                        ticks: {
                            beginAtZero: empiezaYenCero,
                            // agrego separador de miles
                            callback: function(value, index, ticks) {
                                return value.toLocaleString("es-AR");
                            }
                        }
                    }]
                }
            }
        });
    }


    /**
     * Renderiza un gráfico de barra o área con un único dataset.
     *
     * @param {Array}   etiquetas        Etiquetas del eje X.
     * @param {Array}   datos            Valores numéricos.
     * @param {string}  tipoGrafico      Tipo interno ("bar" o "line").
     * @param {string}  color            Código de color.
     * @param {string}  label            Nombre del dataset en la leyenda.
     * @param {boolean} empiezaYenCero   Eje Y comienza en cero.
     * @param {string}  idGrafico        ID del elemento canvas.
     * @param {string}  posicionLeyendas Posición de la leyenda.
     * @param {object}  toltips          Configuración de tooltips.
     * @param {boolean} mostrarLeyendas  Muestra u oculta la leyenda.
     */
    function graficoAreaBarraSimple(
        etiquetas, datos, tipoGrafico, color,
        label, empiezaYenCero, idGrafico, posicionLeyendas,
        toltips, mostrarLeyendas
    ) {
        const $grafica = document.getElementById(idGrafico);
        const dataset = {
            data: datos,
            borderColor: color,
            backgroundColor: color,
            borderWidth: 2,
            lineTension: 0,
            label: label,
        };
        new Chart($grafica, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: [dataset]
            },
            options: {
                legend: {
                    display: mostrarLeyendas,
                    position: posicionLeyendas
                },
                tooltips: toltips,
                responsive: true,
                scales: {
                    yAxes: [{
                        ticks: {
                            beginAtZero: empiezaYenCero,
                            // agrego separador de miles
                            callback: function(value, index, ticks) {
                                return value.toLocaleString("es-AR");
                            }
                        }
                    }]
                }
            }
        });
    }


    /**
     * Renderiza un gráfico de barra horizontal con un único dataset.
     *
     * @param {Array}   etiquetas        Etiquetas del eje Y (categorías).
     * @param {Array}   datos            Valores numéricos.
     * @param {string}  tipoGrafico      Tipo interno ("horizontalBar").
     * @param {string}  color            Código de color.
     * @param {string}  label            Nombre del dataset en la leyenda.
     * @param {boolean} empiezaYenCero   Eje X comienza en cero.
     * @param {string}  idGrafico        ID del elemento canvas.
     * @param {string}  posicionLeyendas Posición de la leyenda.
     * @param {object}  toltips          Configuración de tooltips.
     * @param {boolean} mostrarLeyendas  Muestra u oculta la leyenda.
     */
    function graficoBarraHorizontalSimple(
        etiquetas, datos, tipoGrafico, color,
        label, empiezaYenCero, idGrafico, posicionLeyendas,
        toltips, mostrarLeyendas
    ) {
        const $grafica = document.getElementById(idGrafico);
        const dataset = {
            data: datos,
            borderColor: color,
            backgroundColor: color,
            borderWidth: 2,
            lineTension: 0,
            label: label,
        };
        new Chart($grafica, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: [dataset]
            },
            options: {
                legend: {
                    display: mostrarLeyendas,
                    position: posicionLeyendas
                },
                tooltips: toltips,
                responsive: true,
                scales: {
                    xAxes: [{
                        ticks: {
                            beginAtZero: empiezaYenCero,
                            // agrego separador de miles
                            callback: function(value, index, ticks) {
                                return value.toLocaleString("es-AR");
                            }
                        }
                    }]
                }
            }
        });
    }


    /**
     * Renderiza un gráfico con múltiples datasets (línea, barra, área).
     *
     * @param {Array}   etiquetas        Etiquetas del eje X.
     * @param {string}  tipoGrafico      Tipo interno del gráfico.
     * @param {Array}   datos            Array de objetos dataset de Chart.js.
     * @param {string}  idGrafico        ID del elemento canvas.
     * @param {boolean} empiezaYenCero   Eje Y comienza en cero.
     * @param {string}  posicionLeyendas Posición de la leyenda.
     * @param {object}  toltips          Configuración de tooltips.
     * @param {boolean} mostrarLeyendas  Muestra u oculta la leyenda.
     */
    function graficoComplejo(
        etiquetas, tipoGrafico, datos, idGrafico,
        empiezaYenCero, posicionLeyendas, toltips, mostrarLeyendas
    ) {
        const $grafica = document.getElementById(idGrafico);
        new Chart($grafica, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: datos
            },
            options: {
                legend: {
                    display: mostrarLeyendas,
                    position: posicionLeyendas,
                    labels: { textAlign: "center" }
                },
                tooltips: toltips,
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    yAxes: [{
                        ticks: {
                            beginAtZero: empiezaYenCero,
                            // agrego separador de miles
                            callback: function(value, index, ticks) {
                                return value.toLocaleString("es-AR");
                            }
                        }
                    }],
                },
            }
        });
    }


    /**
     * Renderiza un gráfico horizontal con múltiples datasets.
     *
     * @param {Array}   etiquetas        Etiquetas del eje Y (categorías).
     * @param {string}  tipoGrafico      Tipo interno ("horizontalBar").
     * @param {Array}   datos            Array de objetos dataset de Chart.js.
     * @param {string}  idGrafico        ID del elemento canvas.
     * @param {boolean} empiezaYenCero   Eje X comienza en cero.
     * @param {string}  posicionLeyendas Posición de la leyenda.
     * @param {object}  toltips          Configuración de tooltips.
     * @param {boolean} mostrarLeyendas  Muestra u oculta la leyenda.
     */
    function graficoComplejoHorizontal(
        etiquetas, tipoGrafico, datos,
        idGrafico, empiezaYenCero, posicionLeyendas,
        toltips, mostrarLeyendas
    ) {
        const $grafica = document.getElementById(idGrafico);
        new Chart($grafica, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: datos
            },
            options: {
                legend: {
                    display: mostrarLeyendas,
                    position: posicionLeyendas,
                    labels: { textAlign: "center" }
                },
                tooltips: toltips,
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    xAxes: [{
                        ticks: {
                            beginAtZero: empiezaYenCero,
                            // agrego separador de miles
                            callback: function(value, index, ticks) {
                                return value.toLocaleString("es-AR");
                            }
                        }
                    }],
                },
            }
        });
    }


    /**
     * Renderiza un gráfico de barras apiladas (stacked bar).
     *
     * @param {Array}   etiquetas        Etiquetas del eje X.
     * @param {string}  tipoGrafico      Tipo interno ("bar").
     * @param {Array}   datos            Array de objetos dataset de Chart.js.
     * @param {string}  idGrafico        ID del elemento canvas.
     * @param {boolean} empiezaYenCero   Eje Y comienza en cero.
     * @param {string}  posicionLeyendas Posición de la leyenda.
     * @param {object}  toltips          Configuración de tooltips.
     * @param {boolean} mostrarLeyendas  Muestra u oculta la leyenda.
     */
    function graficoComplejoStacked(
        etiquetas, tipoGrafico, datos, idGrafico,
        empiezaYenCero, posicionLeyendas, toltips, mostrarLeyendas
    ) {
        const $grafica = document.getElementById(idGrafico);
        new Chart($grafica, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: datos
            },
            options: {
                legend: {
                    display: mostrarLeyendas,
                    position: posicionLeyendas,
                    labels: { textAlign: "center" }
                },
                tooltips: toltips,
                responsive: true,
                scales: {
                    yAxes: [{
                        ticks: {
                            beginAtZero: empiezaYenCero,
                            // agrego separador de miles
                            callback: function(value, index, ticks) {
                                return value.toLocaleString("es-AR");
                            }
                        },
                        stacked: true,
                    }],
                    xAxes: [{ stacked: true }],
                },
            }
        });
    }


    /**
     * Renderiza un gráfico mixto (barra + línea) con doble eje Y.
     *
     * @param {Array}   etiquetas          Etiquetas del eje X.
     * @param {string}  tipoGrafico        Tipo base ("bar").
     * @param {Array}   datos              Datasets de Chart.js con yAxisID.
     * @param {string}  idGrafico          ID del elemento canvas.
     * @param {boolean} empiezaYenCero     Ejes Y comienzan en cero.
     * @param {string}  posicionLeyendas   Posición de la leyenda.
     * @param {number}  indice             Eje con escala "%": 0=izq,
     *                                     1=der, 2=ambos, 3=ninguno.
     * @param {string}  label1             Etiqueta del eje Y derecho.
     * @param {string}  label2             Etiqueta del eje Y izquierdo.
     * @param {boolean} mostrarLeyendas    Muestra u oculta la leyenda.
     */
    function graficoComplejoMixed(
        etiquetas, tipoGrafico, datos, idGrafico,
        empiezaYenCero, posicionLeyendas, indice, label1, label2,
        mostrarLeyendas
    ) {
        const $grafica = document.getElementById(idGrafico);
        new Chart($grafica, {
            type: tipoGrafico,
            data: {
                labels: etiquetas,
                datasets: datos
            },
            options: {
                legend: {
                    display: mostrarLeyendas,
                    position: posicionLeyendas,
                    labels: { textAlign: "center" }
                },
                tooltips: {
                    enabled: true,
                    mode: "single",
                    callbacks: {
                        label: function(tooltipItems, data) {
                            var text = "";
                            if (indice == 2) {
                                text = "%";
                            } else if (
                                tooltipItems.datasetIndex == indice
                            ) {
                                text = "%";
                            }
                            var value = numeroFormateado(
                                tooltipItems.yLabel
                            );
                            return data.datasets[
                                tooltipItems.datasetIndex
                            ].label + ": " + value + " " + text;
                        }
                    }
                },
                responsive: true,
                scales: {
                    yAxes: [
                        {
                            id: "left-y-axis",
                            type: "linear",
                            position: "left",
                            ticks: {
                                beginAtZero: empiezaYenCero,
                                callback: function(value) {
                                    var text = "";
                                    if (indice == 1 || indice == 2) {
                                        text = "%";
                                    }
                                    return value.toLocaleString("es-AR") + text;
                                }
                            },
                            scaleLabel: {
                                display: true,
                                labelString: label2,
                                fontColor: "black"
                            }
                        },
                        {
                            id: "right-y-axis",
                            type: "linear",
                            position: "right",
                            ticks: {
                                beginAtZero: empiezaYenCero,
                                callback: function(value) {
                                    var text = "";
                                    if (indice == 0 || indice == 2) {
                                        text = "%";
                                    }
                                    return value.toLocaleString("es-AR") + text;
                                }
                            },
                            scaleLabel: {
                                display: true,
                                labelString: label1,
                                fontColor: "black"
                            }
                        }
                    ],
                },
            }
        });
    }


    /**
     * Renderiza un mapa de calor (heatmap) con ApexCharts.
     *
     * @param {Array}   etiquetas        Etiquetas del eje X.
     * @param {Array}   datos            Series de ApexCharts.
     * @param {string}  idGrafico        ID del elemento contenedor.
     * @param {Array}   labelsY          Etiquetas del eje Y (filas).
     * @param {Array}   rango            Rangos de color para la escala.
     * @param {string}  labelX           Texto del tooltip para la fila.
     * @param {string}  labelY           Texto del tooltip para la columna.
     * @param {string}  labelValor       Texto del tooltip para el valor.
     * @param {string}  titulo           Título del gráfico.
     * @param {boolean} mostrarYaxis     Muestra u oculta el eje Y.
     * @param {string}  posicionLeyendas Posición de la leyenda.
     * @param {boolean} mostrarLeyendas  Muestra u oculta la leyenda.
     */
    function graficoHeatMap(
        etiquetas, datos, idGrafico, labelsY, rango,
        labelX, labelY, labelValor, titulo, mostrarYaxis,
        posicionLeyendas, mostrarLeyendas
    ) {
        const $grafica = document.getElementById(idGrafico);

        var options = {
            series: datos,
            chart: {
                height: 650,
                type: "heatmap",
            },
            dataLabels: { enabled: false },
            title: { text: titulo },
            tooltip: {
                custom: function({
                    series, seriesIndex, dataPointIndex, w
                }) {
                    var value = series[seriesIndex][dataPointIndex];
                    value = numeroFormateado(value);
                    return "<div class=\"arrow_box\">" +
                        "<span>" +
                        labelX + ": " + labelsY[seriesIndex] +
                        "<br>" +
                        labelY + ": " +
                        w.globals.labels[dataPointIndex] +
                        "<br>" +
                        labelValor + ": " + value +
                        "</span>" +
                        "</div>";
                }
            },
            plotOptions: {
                heatmap: {
                    shadeIntensity: 0.5,
                    radius: 0,
                    useFillColorAsStroke: false,
                    colorScale: { ranges: rango }
                }
            },
            yaxis: { show: mostrarYaxis },
            legend: {
                show: mostrarLeyendas,
                position: posicionLeyendas,
            },
            responsive: [{
                breakpoint: 1000,
                options: {
                    yaxis: { show: false },
                    legend: {
                        show: mostrarLeyendas,
                        position: "top",
                    },
                },
            }]
        };

        var chart = new ApexCharts($grafica, options);
        chart.render();

        const collection = document.getElementsByClassName(
            "apexcharts-toolbar"
        );
        for (let i = 0; i < collection.length; i++) {
            collection[i].style.display = "none";
        }
    }

    /**
     * Renderiza un mapa de arbol (treemap) con ApexCharts.
     *
     * @param {Array}   datos            Series de ApexCharts.
     * @param {string}  idGrafico        ID del elemento contenedor.
     */
    function graficoTreeMap(datos, idGrafico) {
        const $grafica = document.getElementById(idGrafico);

       //calculo porcentaje sobre total
        var total = 0;
        datos.forEach(function(item) {
          var number = Number(item.y);
          total = total + number;
        })

        var porcentajes = [];
        datos.forEach(function(item) {
          var number = Number(item.y);
          var porcent = (number * 100) / total;
          porcentajes.push(porcent);
        })

        var options = {
          series: [
            {
                data: datos,
            }
          ],
          legend: {
            show: false,
          },
          chart: {
            height: 650,
            type: "treemap",
          },
           tooltip: {
                custom: function({
                    series, seriesIndex, dataPointIndex, w
                }) {
                    var value = series[seriesIndex][dataPointIndex];
                    const seriesName = w.globals.seriesNames[seriesIndex];
                    var data = w.globals.initialSeries[seriesIndex].data[dataPointIndex];
                    const color = data.fillColor;
                    var numero = porcentajes[dataPointIndex];
                    var numeroForma = numeroFormateado(numero);
                    //chequeo variable para mostrar porcentaje sobre el total
                    if (opt.mostrarPorcentajeSobreTotal !== undefined && opt.mostrarPorcentajeSobreTotal === 'si'){
                       return `
                        <div class="apx-custom-tooltip" style="border-left: 10px solid ${color};">
                          <div class="apx-tooltip-header">
                            <span class="apx-tooltip-dot" style="background-color: ${color};"> </span>
                            <span>${data.x}: <strong>${data.y}</strong> - ${numeroForma}%</span>
                          </div>
                        </div>
                      `;
                    } else {
                        return `
                        <div class="apx-custom-tooltip" style="border-left: 10px solid ${color};">
                          <div class="apx-tooltip-header">
                            <span class="apx-tooltip-dot" style="background-color: ${color};"> </span>
                            <span>${data.x}: <strong>${data.y}</strong></span>
                          </div>
                        </div>
                      `;
                    }
                }
            },
        };

        var chart = new ApexCharts($grafica, options);
        chart.render();

        const collection = document.getElementsByClassName(
            "apexcharts-toolbar"
        );
        for (let i = 0; i < collection.length; i++) {
            collection[i].style.display = "none";
        }
    }

     /**
     * Renderiza un grafico mixed stacked, combina stacked bar con line, con Chart.js.
     *
     * @param {Array}   datos            Datasets de Chart.js con yAxisID.
     * @param {string}  idGrafico        ID del elemento contenedor.
     * @param {Array}   etiquetas        Etiquetas del eje X.
     * @param {string}  porcentajeEje    indica el o los ejes y que llevan porcentaje.
     * @param {string}  ejeYderecho      indica si el eje y derecho se muestra o no.
     */
    function graficoMixedStacked(datos, idGrafico, etiquetas, porcentajeEje, ejeYderecho){
        var barChartData = {
            datasets: datos
        };

        var indexPorcentaje = 0;
        if (porcentajeEje !== undefined && porcentajeEje.length > 0){
            indexPorcentaje = porcentajeEje.split('-')[1].substring(1);
            indexPorcentaje = indexPorcentaje - 1;
        }

        if (ejeYderecho !== undefined && ejeYderecho === 'si'){
            const chart = new Chart(document.getElementById(idGrafico),  {
                type: 'bar',
                labels: etiquetas,
                data: barChartData,
                options: {
                    responsive: true,
                    tooltips: {
                      mode: "label",
                      intersect: false,
                      enabled: true,
                       callbacks: {
                            label: function(tooltipItem, data) {
                                 var xLabel = data.datasets[tooltipItem.datasetIndex].label;
                                 var yLabel = tooltipItem.yLabel;
                                 if (tooltipItem.datasetIndex == indexPorcentaje) return xLabel + ': ' + yLabel + '%';
                                 else return xLabel + ': ' + yLabel.toLocaleString("es-AR");
                            }
                        }
                    },
                    elements: {
                        line: {
                            fill: false
                        }
                    },
                    scales: {
                        xAxes: [{
                            display: true,
                            gridLines: {
                                display: false
                            },
                            labels: etiquetas,
                            stacked: true,
                        }],
                        yAxes: [{
                            type: "linear",
                            display: true,
                            position: "left",
                            id: "y-axis-1",
                            gridLines:{
                                display: false
                            },
                            labels: {
                                show:true,

                            },
                            stacked: true,
                            ticks: {
                                // agrego separador de miles
                                callback: function(value, index, ticks) {
                                    return value.toLocaleString("es-AR");
                                }
                            }
                        }, {
                            type: "linear",
                            display: true,
                            position: "right",
                            id: "y-axis-2",
                            gridLines:{
                                display: false
                            },
                            labels: {
                                show:true,

                            },
                            stacked: true,
                            ticks: {
                                // agrego %
                                callback: function(value, index, ticks) {
                                    if (indexPorcentaje !== 0) return value + '%';
                                    else return value;
                                }
                            }
                        }],
                    }
                }
            });
        } else {
            const chart = new Chart(document.getElementById(idGrafico),  {
                type: 'bar',
                labels: etiquetas,
                data: barChartData,
                options: {
                    responsive: true,
                    tooltips: {
                      mode: "label",
                      intersect: false,
                      enabled: true,
                       callbacks: {
                            label: function(tooltipItem, data) {
                                 var xLabel = data.datasets[tooltipItem.datasetIndex].label;
                                 var yLabel = tooltipItem.yLabel;
                                 if (tooltipItem.datasetIndex+1 !== indexPorcentaje) return xLabel + ': ' + yLabel.toLocaleString("es-AR");
                                 else return xLabel + ': ' + yLabel + '%';
                            }
                        }
                    },
                    elements: {
                        line: {
                            fill: false
                        }
                    },
                    scales: {
                        xAxes: [{
                            display: true,
                            gridLines: {
                                display: false
                            },
                            labels: etiquetas,
                            stacked: true,
                        }],
                        yAxes: [{
                            type: "linear",
                            display: true,
                            position: "left",
                            id: "y-axis-1",
                            gridLines:{
                                display: false
                            },
                            labels: {
                                show:true,

                            },
                            stacked: true,
                            ticks: {
                                // agrego separador de miles
                                callback: function(value, index, ticks) {
                                    return value.toLocaleString("es-AR");
                                }
                            }
                        }],
                    }
                }
            });
        }
    }


    /**
     * Inserta el título del gráfico en el elemento indicado.
     *
     * @param {string} idTag  ID del elemento HTML donde se escribe el título.
     * @param {string} titulo Texto del título a insertar.
     */
    function graficaTitulo(idTag, titulo) {
        if (document.getElementById(idTag)) {
            document.getElementById(idTag).innerHTML = titulo;
        }
    }


    /**
     * Verifica que las opciones mínimas requeridas estén presentes.
     *
     * Requiere al menos una fuente de datos (idSpread+hojaNombre,
     * jsonUrl o jsonInput), un tipoGrafico válido y un
     * idComponenteGrafico.
     *
     * @param {object} opt Objeto de configuración del gráfico.
     * @returns {boolean} true si todas las opciones obligatorias existen.
     */
    function chequeoOpcionesObligatorias(opt) {
        var chequeo = false;
        if (
            (
                (opt.idSpread && opt.hojaNombre) ||
                opt.jsonUrl ||
                opt.jsonInput
            ) &&
            (
                typeof opt.tipoGrafico != "undefined" &&
                opt.tipoGrafico != ""
            ) &&
            (
                typeof opt.idComponenteGrafico != "undefined" &&
                opt.idComponenteGrafico != ""
            ) &&
            (getTipoGrafico(opt.tipoGrafico) != "")
        ) {
            chequeo = true;
        }
        return chequeo;
    }


    /**
     * Formatea un número con separadores de miles y coma decimal (es-AR).
     *
     * @param {number|string} numero Valor a formatear.
     * @returns {string} Número formateado, p. ej. "1.234,56".
     */
    function numeroFormateado(numero) {
        var value = numero.toString().replace(".", ",");
        var array = value.split(",");
        var result1 = new Intl.NumberFormat(
            "es-AR",
            { maximumFractionDigits: 2 }
        ).format(array[0]);
        if (array.length > 1) {
            value = result1.concat(",", array[1].substr(0, 2));
        } else {
            value = result1;
        }
        return value;
    }


    /**
     * Procesa los datos crudos de la fuente y llama al constructor
     * del gráfico correspondiente según el tipo configurado en opt.
     *
     * La primera fila del listado define los ejes (eje-x, eje-y1, …),
     * la segunda fila contiene las columnas/labels, y las filas
     * siguientes contienen los valores.
     *
     * @param {object} data Respuesta JSON con la propiedad "values".
     * @param {object} opt  Objeto de configuración del gráfico.
     */
    function drawChart(data, opt) {
        var etiquetas = [];
        var filteredTitleName = [];
        var filteredTitlePos = [];
        var color = "";
        var colores = [];
        var codigosColores = [];
        var columnas = [];
        var valores = [];
        var datos = [];
        var cantDatos = 0;
        var toltips = "";
        var tipoGraficosMixed = [];
        var indicePorcentajeMixed = 0;
        var porcentajesMixed = [];
        var labelsYCortos = [];
        var indiceNombreCorto = 0;
        var posicionLeyendas = opt.posicionLeyendas
            ? opt.posicionLeyendas
            : "top";

        var mostrarLeyendas = "";
        if (typeof opt.mostrarLeyendas == "undefined") {
            mostrarLeyendas = true;
        } else {
            mostrarLeyendas = opt.mostrarLeyendas;
        }

        var mostrarTotal = "";
        if (typeof opt.mostrarTotalStacked == "undefined") {
            mostrarTotal = true;
        } else {
            mostrarTotal = opt.mostrarTotalStacked;
        }

        var tipoGrafico = getTipoGrafico(opt.tipoGrafico);
        var listado = data["values"];

        jQuery.each(Object.keys(listado[0]), function(index, key) {
            if (listado[0][index].substr(0, 5) == "eje-y") {
                var split = listado[0][index].split("-");
                var pos = split[0] + split[1];
                filteredTitleName.push(pos);
                filteredTitlePos.push(index);
            } else if (listado[0][index] == "nombre-corto") {
                if (tipoGrafico == "heatmap") {
                    indiceNombreCorto = index;
                }
            }
        });


        jQuery.each(listado, function(row, value) {
            if (row == 0) {
                jQuery.each(filteredTitlePos, function(index, title) {
                    const regex = new RegExp(
                        "(?<axis>eje-(x|y(?:[1-9]|[1-9][0-9])))" +
                        "-(?<color>[\\w-]*?)" +
                        "(?:-(?<type>linea|barra))?$"
                    );
                    const result = regex.exec(
                        listado[row][filteredTitlePos[index]]
                    );
                    if (!result) {
                        return;
                    }

                    const graphType = result.groups.type;
                    const pos = result.groups.axis.replace("-", "");

                    valores[pos] = [];
                    colores.push(result.groups.color);

                    if (tipoGrafico == "mixed" || tipoGrafico == "mixedStacked") {
                        if (graphType) {
                            if (
                                graphType == "barra" ||
                                graphType == "linea"
                            ) {
                                tipoGraficosMixed.push(graphType);
                            } else {
                                if (index == 0) {
                                    tipoGraficosMixed.push("barra");
                                }
                                if (index == 1) {
                                    tipoGraficosMixed.push("linea");
                                }
                            }
                        } else {
                            if (index == 0) {
                                tipoGraficosMixed.push("barra");
                            }
                            if (index == 1) {
                                tipoGraficosMixed.push("linea");
                            }
                        }
                    }
                });
            }


            if (row == 1) {
                jQuery.each(filteredTitlePos, function(index, title) {
                    if (tipoGrafico != "pie") {
                        if (tipoGrafico == "heatmap") {
                            etiquetas.push(
                                listado[row][filteredTitlePos[index]]
                            );
                        } else {
                            columnas.push(
                                listado[row][filteredTitlePos[index]]
                            );
                            cantDatos = cantDatos + 1;
                        }
                    } else {
                        etiquetas.push(
                            listado[row][filteredTitlePos[index]]
                        );
                    }
                });
            }

            if (row > 1) {
                var label = false;
                jQuery.each(filteredTitlePos, function(index, title) {
                    var split = listado[0][
                        filteredTitlePos[index]
                    ].split("-");
                    var pos = split[0] + split[1];

                    if (tipoGrafico == "pie") {
                        valores[pos].push(
                            listado[row][filteredTitlePos[index]]
                        );
                    } else {
                        if (tipoGrafico == "heatmap") {

                            if (label == false) {
                                columnas.push(listado[row][0]);
                                label = true;
                                cantDatos = cantDatos + 1;
                            }
                            if (index != indiceNombreCorto) {
                                valores[pos].push(
                                    listado[row][filteredTitlePos[index]]
                                );
                            }
                            if (index + 2 == indiceNombreCorto) {
                                if (
                                    typeof listado[row][index + 2] ==
                                    "undefined"
                                ) {
                                    labelsYCortos.push("*");
                                } else {
                                    labelsYCortos.push(
                                        listado[row][index + 2]
                                    );
                                }
                            }

                        } else {

                            if (label == false) {
                                etiquetas.push(listado[row][0]);
                                label = true;
                            }
                            valores[pos].push(
                                listado[row][filteredTitlePos[index]]
                            );
                        }
                    }
                });
            }
        });


        if (tipoGrafico == "pie") {
            var datosTorta = [];

            jQuery.each(
                Object.keys(filteredTitleName),
                function(index, key) {
                    var pos = filteredTitleName[index];
                    if (valores.hasOwnProperty(pos)) {
                        datosTorta.push(valores[pos]);
                    }
                }
            );
            datos = datosTorta;

        } else if (cantDatos == 1) {

            jQuery.each(
                Object.keys(filteredTitleName),
                function(index, key) {
                    var pos = filteredTitleName[index];
                    if (valores.hasOwnProperty(pos)) {
                        datos = valores[pos];
                    }
                }
            );
        }

        if (tipoGrafico == "mixed") {
            var cadena = opt.porcentajesMixed
                ? opt.porcentajesMixed
                : "";
            if (cadena.length > 0) {
                porcentajesMixed = cadena.split(",");
            }
        }

        if (opt.porcentajes == true) {

            if (tipoGrafico == "line" && cantDatos > 1) {
                toltips = {
                    enabled: true,
                    callbacks: {
                        label: function(tooltipItem, data) {
                            var value = data.datasets[
                                tooltipItem.datasetIndex
                            ].data[tooltipItem.index];
                            value = numeroFormateado(value);
                            return data.datasets[
                                tooltipItem.datasetIndex
                            ].label + ": " + value + "%";
                        }
                    },
                    mode: "index",
                    intersect: false,
                };
            } else if (tipoGrafico == "pie") {
                toltips = {
                    enabled: true,
                    callbacks: {
                        label: function(tooltipItem, data) {
                            var value = data.datasets[
                                tooltipItem.datasetIndex
                            ].data[tooltipItem.index];
                            value = numeroFormateado(value);
                            return data["labels"][tooltipItem.index] +
                                ": " + value + "%";
                        }
                    }
                };

            } else if (opt.tipoGrafico == "Stacked Bar") {
                if (mostrarTotal == true) {
                    toltips = {
                        enabled: true,
                        mode: "index",
                        callbacks: {
                            label: function(tooltipItem, data) {
                                var value = data.datasets[
                                    tooltipItem.datasetIndex
                                ].data[tooltipItem.index];
                                value = numeroFormateado(value);
                                return data.datasets[
                                    tooltipItem.datasetIndex
                                ].label + ": " + value + "%";
                            },
                            footer: (tooltipItems, data) => {
                                let total = tooltipItems.reduce(
                                    (a, e) => a + parseFloat(e.yLabel),
                                    0
                                );
                                return "Total: " +
                                    new Intl.NumberFormat("es-AR", {
                                        maximumFractionDigits: 2
                                    }).format(total) + "%";
                            }
                        }
                    };
                } else {
                    toltips = {
                        enabled: true,
                        mode: "index",
                        callbacks: {
                            label: function(tooltipItem, data) {
                                var value = data.datasets[
                                    tooltipItem.datasetIndex
                                ].data[tooltipItem.index];
                                value = numeroFormateado(value);
                                return data.datasets[
                                    tooltipItem.datasetIndex
                                ].label + ": " + value + "%";
                            }
                        }
                    };
                }
            } else {
                toltips = {
                    enabled: true,
                    mode: "index",
                    callbacks: {
                        label: function(tooltipItem, data) {
                            var value = data.datasets[
                                tooltipItem.datasetIndex
                            ].data[tooltipItem.index];
                            value = numeroFormateado(value);
                            return data.datasets[
                                tooltipItem.datasetIndex
                            ].label + ": " + value + "%";
                        }
                    }
                };
            }

        } else {

            if (tipoGrafico == "line" && cantDatos > 1) {
                toltips = {
                    enabled: true,
                    callbacks: {
                        label: function(tooltipItem, data) {
                            var value = data.datasets[
                                tooltipItem.datasetIndex
                            ].data[tooltipItem.index];
                            value = numeroFormateado(value);
                            return data.datasets[
                                tooltipItem.datasetIndex
                            ].label + ": " + value;
                        }
                    },
                    mode: "index",
                    intersect: false,
                };
            } else if (tipoGrafico == "pie") {
                //calculo porcentaje sobre total
                var total = 0;
                datos.forEach(function(item) {
                  var number = Number(item);
                  total = total + number;
                })
                var porcentajes = [];
                datos.forEach(function(item) {
                  var number = Number(item);
                  var porcent = (number * 100) / total;
                  porcentajes.push(porcent);
                })
                toltips = {
                    enabled: true,
                    callbacks: {
                        label: function(tooltipItem, data) {
                            var value = data.datasets[
                                tooltipItem.datasetIndex
                            ].data[tooltipItem.index];
                            value = numeroFormateado(value);
                            //chequeo variable para mostrar porcentaje sobre el total
                            if (opt.mostrarPorcentajeSobreTotal !== undefined && opt.mostrarPorcentajeSobreTotal === 'si'){
                                var numero = porcentajes[tooltipItem.index];
                                var numeroForma = numeroFormateado(numero);
                                return data["labels"][tooltipItem.index] +
                                    ": " + value + ' - ' + numeroForma + '%';
                            } else {
                                return data["labels"][tooltipItem.index] +
                                    ": " + value;
                            }
                        }
                    }
                };

            } else if (
                opt.tipoGrafico == "Stacked Bar" &&
                cantDatos > 1
            ) {
                if (mostrarTotal == true) {
                    toltips = {
                        enabled: true,
                        mode: "index",
                        intersect: false,
                        callbacks: {
                            label: function(tooltipItem, data) {
                                var value = data.datasets[
                                    tooltipItem.datasetIndex
                                ].data[tooltipItem.index];
                                value = numeroFormateado(value);
                                return data.datasets[
                                    tooltipItem.datasetIndex
                                ].label + ": " + value;
                            },
                            footer: (tooltipItems, data) => {
                                let total = tooltipItems.reduce(
                                    (a, e) => a + parseFloat(e.yLabel),
                                    0
                                );
                                return "Total: " +
                                    new Intl.NumberFormat("es-AR", {
                                        maximumFractionDigits: 2
                                    }).format(total);
                            }
                        }
                    };
                } else {
                    toltips = {
                        enabled: true,
                        mode: "index",
                        intersect: false,
                        callbacks: {
                            label: function(tooltipItem, data) {
                                var value = data.datasets[
                                    tooltipItem.datasetIndex
                                ].data[tooltipItem.index];
                                value = numeroFormateado(value);
                                return data.datasets[
                                    tooltipItem.datasetIndex
                                ].label + ": " + value;
                            }
                        }
                    };
                }
            } else {
                toltips = {
                    enabled: true,
                    mode: "index",
                    callbacks: {
                        label: function(tooltipItem, data) {
                            var value = data.datasets[
                                tooltipItem.datasetIndex
                            ].data[tooltipItem.index];
                            value = numeroFormateado(value);
                            return data.datasets[
                                tooltipItem.datasetIndex
                            ].label + ": " + value;
                        }
                    }
                };
            }
        }

        if (tipoGrafico == "pie") {

            colores.forEach(function(valor, indice, array) {
                console.log(valor);
                codigosColores.push(ponchoColor(valor));
            });

            graficoTorta(
                etiquetas, datos, tipoGrafico, codigosColores,
                opt.idComponenteGrafico, posicionLeyendas, toltips,
                mostrarLeyendas
            );
        }

        if (cantDatos == 1) {
            color = ponchoColor(colores[0]);

            if (opt.tipoGrafico == "Line") {
                graficoLineaSimple(
                    etiquetas, datos, tipoGrafico, color, columnas[0],
                    opt.ejeYenCero, opt.idComponenteGrafico,
                    posicionLeyendas, toltips, mostrarLeyendas
                );
            }

            if (tipoGrafico == "bar" || opt.tipoGrafico == "Area") {
                graficoAreaBarraSimple(
                    etiquetas, datos, tipoGrafico, color, columnas[0],
                    opt.ejeYenCero, opt.idComponenteGrafico,
                    posicionLeyendas, toltips, mostrarLeyendas
                );
            }

            if (tipoGrafico == "horizontalBar") {
                graficoBarraHorizontalSimple(
                    etiquetas, datos, tipoGrafico, color, columnas[0],
                    opt.ejeYenCero, opt.idComponenteGrafico,
                    posicionLeyendas, toltips, mostrarLeyendas
                );
            }
        }

        if (cantDatos > 1) {
            if (tipoGrafico == "heatmap") {
                if (
                    (
                        typeof opt.heatMapColors != "undefined" &&
                        opt.heatMapColors != ""
                    ) &&
                    (
                        typeof opt.heatMapColorsRange != "undefined" &&
                        opt.heatMapColorsRange != ""
                    )
                ) {

                    var datosFull = [];
                    var labelX = "labelFila";
                    var labelY = "labelColumna";
                    var labelValor = "labelValor";

                    if (
                        (typeof opt.datosTooltip != "undefined") &&
                        (opt.datosTooltip.length > 0)
                    ) {
                        if (
                            (typeof opt.datosTooltip[0] != "undefined")
                            && (typeof opt.datosTooltip[0].labelFila
                                != "undefined")
                        ) {
                            labelX = opt.datosTooltip[0].labelFila;
                        }
                        if (
                            (typeof opt.datosTooltip[1] != "undefined")
                            && (typeof opt.datosTooltip[1].labelColumna
                                != "undefined")
                        ) {
                            labelY = opt.datosTooltip[1].labelColumna;
                        }
                        if (
                            (typeof opt.datosTooltip[2] != "undefined")
                            && (typeof opt.datosTooltip[2].labelValor
                                != "undefined")
                        ) {
                            labelValor = opt.datosTooltip[2].labelValor;
                        }
                    }

                    jQuery.each(
                        Object.keys(filteredTitleName),
                        function(index, key) {
                            var pos = filteredTitleName[index];
                            if (valores.hasOwnProperty(pos)) {
                                datos = valores[pos];
                                datosFull.push(datos);
                            }
                        }
                    );

                    var series = [];

                    for (var i = 0; i < columnas.length; i++) {
                        var data = [];
                        for (var l = 0; l < etiquetas.length; l++) {
                            var datos = {
                                x: etiquetas[l],
                                y: parseInt(datosFull[l][i])
                            };
                            data.push(datos);
                        }

                        var serie = {
                            name: labelsYCortos[i] != "*"
                                ? labelsYCortos[i]
                                : columnas[i],
                            data: data
                        };

                        series.push(serie);
                    }

                    var rango = [];

                    for (
                        var i = 0;
                        i < opt.heatMapColorsRange.length - 1;
                        i++
                    ) {
                        var data = {
                            from: opt.heatMapColorsRange[i],
                            to: opt.heatMapColorsRange[i + 1],
                            color: ponchoColor(opt.heatMapColors[i])
                        };
                        rango.push(data);
                    }

                    var mostrarYaxis = "";
                    if (typeof opt.mostrarEjeY == "undefined") {
                        mostrarYaxis = true;
                    } else {
                        mostrarYaxis = opt.mostrarEjeY;
                    }

                    graficoHeatMap(
                        etiquetas, series, opt.idComponenteGrafico,
                        columnas, rango, labelX, labelY, labelValor,
                        opt.tituloGrafico, mostrarYaxis,
                        posicionLeyendas, mostrarLeyendas
                    );

                } else {
                    if (
                        typeof opt.heatMapColors == "undefined" ||
                        opt.heatMapColors == ""
                    ) {
                        console.log(
                            "Completar vector con valores para los colores"
                        );
                    }
                    if (
                        typeof opt.heatMapColorsRange == "undefined" ||
                        opt.heatMapColorsRange == ""
                    ) {
                        console.log(
                            "Completar vector con el rango de valores" +
                            " para los colores"
                        );
                    }
                }
            } else {

                var datasets = [];
                var indiceColor = 0;

                colores.forEach(function(valor, indice, array) {
                    codigosColores.push(ponchoColor(valor));
                });
                var indiceMixed = 0;

                jQuery.each(
                    Object.keys(filteredTitleName),
                    function(index, key) {
                        var pos = filteredTitleName[index];
                        if (valores.hasOwnProperty(pos)) {

                            datos = valores[pos];

                            if (opt.tipoGrafico == "Line") {
                                var dataset = {
                                    label: columnas[indiceColor],
                                    data: datos,
                                    borderColor:
                                        codigosColores[indiceColor],
                                    fill: false,
                                    borderWidth: 2,
                                    lineTension: 0,
                                    backgroundColor:
                                        codigosColores[indiceColor],
                                };
                            } else if (
                                opt.tipoGrafico == "Bar" ||
                                opt.tipoGrafico == "Area" ||
                                opt.tipoGrafico == "Horizontal Bar" ||
                                opt.tipoGrafico == "Stacked Bar"
                            ) {
                                var dataset = {
                                    label: columnas[indiceColor],
                                    data: datos,
                                    borderColor:
                                        codigosColores[indiceColor],
                                    backgroundColor:
                                        codigosColores[indiceColor],
                                    borderWidth: 2,
                                    lineTension: 0,
                                };
                            } else if (opt.tipoGrafico == "Mixed") {
                                var tipo = tipoGraficosMixed[indiceMixed];
                                if (tipo == "barra") {
                                    var dataset = {
                                        label: columnas[indiceColor],
                                        data: datos,
                                        backgroundColor:
                                            codigosColores[indiceColor],
                                        yAxisID: "left-y-axis",
                                        type: "bar",
                                    };
                                } else if (tipo == "linea") {
                                    var dataset = {
                                        label: columnas[indiceColor],
                                        data: datos,
                                        borderColor:
                                            codigosColores[indiceColor],
                                        backgroundColor:
                                            codigosColores[indiceColor],
                                        type: "line",
                                        yAxisID: "right-y-axis",
                                        fill: false,
                                    };
                                }
                            } else if (opt.tipoGrafico == 'TreeMap'){
                                //construyo datasets
                                var dataset = {
                                    x: columnas[indiceColor],
                                    y: datos[0],
                                    fillColor: codigosColores[indiceColor],
                                };

                            } else if (opt.tipoGrafico == 'MixedStacked'){
                                let axisId = 'y-axis-1';
                                if (indiceColor === tipoGraficosMixed.length - 1) axisId = 'y-axis-2';

                                let tipo = 'bar';
                                let orden = 2;
                                if (tipoGraficosMixed[indiceColor] === 'linea') {
                                    orden = 1;
                                    tipo = 'line';
                                }

                                //construyo datasets
                                if (opt.ejeYderecho !== undefined && opt.ejeYderecho === 'si'){
                                    var dataset = {
                                        label: columnas[indiceColor],
                                        data: datos,
                                        borderColor: codigosColores[indiceColor],
                                        backgroundColor: codigosColores[indiceColor],
                                        fill: false,
                                        type: tipo,
                                        yAxisID: axisId,
                                        order: orden
                                    };
                                } else {
                                    var dataset = {
                                        label: columnas[indiceColor],
                                        data: datos,
                                        borderColor: codigosColores[indiceColor],
                                        backgroundColor: codigosColores[indiceColor],
                                        fill: false,
                                        type: tipo,
                                        order: orden
                                    };
                                }
                            }

                            datasets.push(dataset);
                            indiceColor = indiceColor + 1;
                            indiceMixed = indiceMixed + 1;
                        }
                    }
                );

                if (tipoGrafico == "mixed") {
                    if (porcentajesMixed.length == 2) {
                        indicePorcentajeMixed = 2;
                    } else if (porcentajesMixed.length == 1) {

                        if (porcentajesMixed[0] == "eje-y1") {
                            indicePorcentajeMixed = 0;
                        } else if (porcentajesMixed[0] == "eje-y2") {
                            indicePorcentajeMixed = 1;
                        }

                    } else {
                        indicePorcentajeMixed = 3;
                    }
                }


                if (opt.tipoGrafico == "Stacked Bar") {
                    graficoComplejoStacked(
                        etiquetas, tipoGrafico, datasets,
                        opt.idComponenteGrafico, opt.ejeYenCero,
                        posicionLeyendas, toltips, mostrarLeyendas
                    );
                } else if (opt.tipoGrafico == "Mixed") {
                    graficoComplejoMixed(
                        etiquetas, "bar", datasets,
                        opt.idComponenteGrafico, opt.ejeYenCero,
                        posicionLeyendas, indicePorcentajeMixed,
                        columnas[0], columnas[1], mostrarLeyendas
                    );
                } else if (opt.tipoGrafico == "Horizontal Bar") {
                    graficoComplejoHorizontal(
                        etiquetas, tipoGrafico, datasets,
                        opt.idComponenteGrafico, opt.ejeYenCero,
                        posicionLeyendas, toltips, mostrarLeyendas
                    );
                }  else if (opt.tipoGrafico == 'TreeMap') {
                    graficoTreeMap(datasets, opt.idComponenteGrafico);
                } else if (opt.tipoGrafico == 'MixedStacked') {
                    graficoMixedStacked(datasets, opt.idComponenteGrafico, etiquetas, opt.porcentajesMixed, opt.ejeYderecho);
                } else {
                    graficoComplejo(
                        etiquetas, tipoGrafico, datasets,
                        opt.idComponenteGrafico, opt.ejeYenCero,
                        posicionLeyendas, toltips, mostrarLeyendas
                    );
                }
            }
        }

        if (
            opt.tituloGrafico != "" &&
            typeof opt.tituloGrafico != "undefined"
        ) {
            graficaTitulo(opt.idTagTituloGrafico, opt.tituloGrafico);
        }
    }
}

/**
 * PONCHO MAP
 *
 * @summary Generador de mapas utilizando OpenStreetMap / leafleft
 *
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 * @requires leaflet.js,leaflet.markercluster.js,leaflet.css,utils.js,
 * MarkerCluster.Default.css,MarkerCluster.css
 * @see https://github.com/argob/poncho/tree/master/src/js/poncho-map
 * @see https://geojson.org/
 * @see https://leafletjs.com/
 *
 * 
 * 
 * MIT License
 *
 * Copyright (c) 2022 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
const PM_TRANSLATE = {
    es: {
        panel_aria_label: "Panel de información",
        reset_theme: "Restablecer",
        cluster_click: "Clic para expandir grupo",
        cluster_large: "Grupo grande de {{count}} ubicaciones",
        cluster_medium: "Grupo mediano de {{count}} ubicaciones",
        cluster_small: "Grupo chico de {{count}} ubicaciones",
        filter_initial: "Hay {{total_results}} puntos en el mapa."
                        + ` <a href="#" class="{{reset_search}}"`
                        + `aria-label="Restablecer valores del mapa">`
                        + "Restablecer mapa</a>",
        filter_no_results: "No se encontraron entradas.",
        filter_select_label: "Seleccione {{header}}",
        filter_select_legend: "Filtrar por {{header}}",
        filter_select_all_option_text: "Todos",
        filter_no_results_by_term: "No encontramos resultados para tu búsqueda.",
        filter_one_result: "{{total_results}} resultado coincide con tu búsqueda.",
        filter_reset_values_link: ` <a href="#" class="{{reset_search}}"`
                        + `aria-label="Restablecer valores del mapa">`
                        + "Restablecer mapa</a>",
        filter_results: "{{total_results}} resultados coinciden con tu búsqueda.",
        filters_aria_label_close_panel: "Cerrar panel de filtros",
        filters_aria_label_open_close_panel: "Abre o cierra el panel de filtros",
        filters_aria_label_panel: "Panel de filtros",
        filters_aria_label_reset: "Restablecer valores del mapa",
        filters_check_all: "Marcar todos",
        filters_close_panel_text: "Cerrar panel",
        filters_has: "Se están usando filtros.",
        filters_reset: "Restablecer mapa",
        map_goto_menu: "Ir al menú del mapa",
        map_aria_label: "Menú para el mapa",
        map_exit: "Salir del mapa",
        map_fit_bounds: "Ajustar marcadores al mapa",
        map_full_view: "Ver mapa completo",
        map_goto_markers: "Ir a los marcadores del mapa",
        map_help_us: "Sugerencias para el mapa",
        map_type_default: "Mapa",
        map_type_satelital: "Mapa satelital",
        openmap_aria_label: "Abrir el punto geográfico en un mapa alternativo",
        openmap_label: "Abrir ubicación en:",
        search_data: "Hacer una búsqueda",
        search_placeholder: "Tu búsqueda",
        search_aria_label: "Buscador",
        theme_aria_label_panel: "Herramienta para cambiar de tema visual",
        theme_change: "Cambiar tema visual",
        theme_description_contrast: "Fondo oscuro con bordes blancos.",
        theme_description_dark: "Fondo oscuro con bordes blancos de contraste medio.",
        theme_description_default: "Colores predeterminados del proveedor del mapa.",
        theme_description_grayscale: "Mapa e interfaz en tonos de gris.",
        theme_description_relax: "Paleta de colores suaves.",
        theme_name_contrast: "Alto contraste",
        theme_name_dark: "Oscuro",
        theme_name_default: "Original",
        theme_name_grayscale: "Gris",
        theme_name_relax: "Relax",
        theme_open_panel: "Seleccionar tema visual del mapa",
        theme_reset: "Restablece el tema del mapa a su configuración original",
        zoom_aria_label_panel: "Herramientas de zoom",
        zoom_goto_panel: "Ir a la herramienta de zoom",
        zoom_in: "Acercar",
        zoom_out: "Alejar",
        close_panel: "Cerrar panel",
        close_aria_panel:  "Cerrar panel de información",
        open_in_new_window: "(Abre en una nueva ventana)",
        contributors: "Colaboradores"
    },
    en: {
        panel_aria_label: "Information panel",
        reset_theme: "Reset",
        cluster_click: "Click to expand group",
        cluster_large: "Large group of {{count}} locations",
        cluster_medium: "Medium group of {{count}} locations",
        cluster_small: "Small group of {{count}} locations",
        filter_initial: "There are {{total_results}} points on the map."
                        + ` <a href="#" class="{{reset_search}}"`
                        + `aria-label="Reset map values">`
                        + "Reset map</a>",
        filter_no_results: "No entries found.",
        filter_select_label: "Select {{header}}",
        filter_select_legend: "Filter by {{header}}",
        filter_select_all_option_text: "All",
        filter_no_results_by_term: "No results found for your search.",
        filter_one_result: "{{total_results}} result matches your search.",
        filter_reset_values_link: ` <a href="#" class="{{reset_search}}"`
                        + `aria-label="Reset map values">`
                        + "Reset map</a>",
        filter_results: "{{total_results}} results match your search.",
        filters_aria_label_close_panel: "Close filters panel",
        filters_aria_label_open_close_panel: "Open or close the filters panel",
        filters_aria_label_panel: "Filters panel",
        filters_aria_label_reset: "Reset map values",
        filters_check_all: "Check all",
        filters_close_panel_text: "Close panel",
        filters_has: "Filters are in use.",
        filters_reset: "Reset map",
        map_goto_menu: "Jump to map menu",
        map_aria_label: "Map menu",
        map_exit: "Exit map",
        map_fit_bounds: "Fit markers to map",
        map_full_view: "Full map view",
        map_goto_markers: "Go to map markers",
        map_help_us: "Map suggestions",
        map_type_default: "Map",
        map_type_satelital: "Satellite map",
        openmap_aria_label: "Open geographic point in an alternative map",
        openmap_label: "Open location in:",
        search_data: "Perform a search",
        search_placeholder: "Your search",
        search_aria_label: "Search",
        theme_aria_label_panel: "Tool to change visual theme",
        theme_change: "Change visual theme",
        theme_description_contrast: "Dark background with white borders.",
        theme_description_dark: "Dark background with medium contrast white borders.",
        theme_description_default: "Default map provider colors.",
        theme_description_grayscale: "Map and interface in grayscale.",
        theme_description_relax: "Soft color palette.",
        theme_name_contrast: "High contrast",
        theme_name_dark: "Dark",
        theme_name_default: "Original",
        theme_name_grayscale: "Grayscale",
        theme_name_relax: "Relax",
        theme_open_panel: "Open the themes panel",
        theme_reset: "Resets the map theme to its original configuration",
        zoom_aria_label_panel: "Zoom tools",
        zoom_goto_panel: "Go to zoom tool",
        zoom_in: "Zoom in",
        zoom_out: "Zoom out",
        close_panel: "Close panel",
        close_aria_panel:  "Close information panel",
        open_in_new_window: "(Opens in a new window)",
        contributors: "Contributors"
    },
};

class PonchoMap {
    constructor(data, options){
        const defaults = {
            pan_by: true,
            render_schema: true,
            accesible_menu_extras: [
                {
                    label: "map_help_us",
                    link: "https://www.argentina.gob.ar/sugerencias",
                    target: "_blank"
                }
            ],
            allowed_tags: [],
            anchor_delay: 0,
            map_breakpoint: {
                large: {
                    lg: {fraction: "3:10", value: 992},
                    md: {fraction: "2:7", value: 768},
                    sm: {fraction: "1:4", value: 576},
                    xl: {fraction: "2:7", value: 1200},
                    xs: {fraction: "1:1", value: 0},
                    xxl: {fraction: "2:7", value: 1400}
                },
                default: {
                    lg: {fraction: "4:10", value: 992},
                    md: {fraction: "2:6", value: 768},
                    sm: {fraction: "1:4", value: 576},
                    xl: {fraction: "2:7", value: 1200},
                    xs: {fraction: "1:1", value: 0},
                    xxl: {fraction: "2:7", value: 1400}
                }
            },
            media_breakpoint: {
                lg: 992,
                md: 768,
                sm: 576,
                xl: 1200,
                xs: 0,
                xxl: 1400
            },
            content_selector: false,
            debug: false,
            default_themes: [
                {
                    aria_label: false,
                    code: "default",
                    description: "theme_description_default",
                    name: "theme_name_default",
                },
                {
                    aria_label: false,
                    code: "contrast",
                    description: "theme_description_contrast",
                    name: "theme_name_contrast",
                },
                {
                    aria_label: false,
                    code: "dark",
                    description: "theme_description_dark",
                    name: "theme_name_dark",
                },
                {
                    aria_label: false,
                    code: "grayscale",
                    description: "theme_description_grayscale",
                    name: "theme_name_grayscale",
                },
                {
                    aria_label: false,
                    code: "relax",
                    description: "theme_description_relax",
                    name: "theme_name_relax",
                }
            ],
            error_reporting: false,
            fit_bounds_onevent: true,
            fit_bounds_options: {
                padding: 0.005,
                maxZoom: 22,
                animate: true,
                duration: 0.25
            },
            hash: false,
            header_icons: [],
            headers: {},
            id: "id",
            id_mixing: [],
            lang: "es",
            latitud: "latitud",
            longitud: "longitud",
            map_align: "center",
            map_anchor_zoom: 16,
            map_background: "#DDD",
            map_init_options: {
                // zoomSnap: .2,
                // zoomControl: false,
                // scrollWheelZoom: false,
                // touchZoom: false,
                // doubleClickZoom: false,
                // scrollWheelZoom: false,
                // boxZoom: false,
                // dragging:false
            },
            map_layers: true,
            map_layers_default: "osm",
            map_opacity: 1,
            map_selector: "map",
            map_style: {},
            map_view: [-40.44, -63.59],
            map_zoom: 4,
            markdown_options: {
                extensions :[
                    "details",
                    "images",
                    "alerts",
                    "numbers",
                    "ejes",
                    "button",
                    "target",
                    "bootstrap-tables",
                    "video"
                ],
                simpleLineBreaks: true,
                tables: true
            },
            marker: "azul",
                marker_cluster_options: {
                maxClusterRadius: 30,
                showCoverageOnHover: false,
                spiderLegPolylineOptions: {
                    color: "#666666",
                    "fill-opacity": 0.5,
                    opacity: 0.5,
                    weight: 1
                },
                spiderfyDistanceMultiplier: 0.5,
                spiderfyOnMaxZoom: true,
                zoomToBoundsOnClick: true
            },
            min_zoom: 2,
            no_info: false,
            open_maps: false,
            open_maps_options: {
                aria_label: "openmap_aria_label",
                items:[
                    {
                        aria_label: false,
                        hreflang: "en",
                        label: "Apple maps",
                        lang: "en",
                        link: "https://maps.apple.com/?q={{latitude}},{{longitude}}",
                        platform: "mac",
                        rel: [
                            "alternate"
                        ],
                        target: "_blank"
                    },
                    {
                        aria_label: false,
                        hreflang: false,
                        label: "Google maps",
                        lang: "en-US",
                        link: "https://www.google.com/maps/search/?api=1&query={{latitude}},{{longitude}}",
                        rel: [
                            "alternate"
                        ],
                        target: "_blank"
                    },
                    {
                        aria_label: false,
                        hreflang: "es",
                        label: `<abbr lang="es" title="Instituto Geográfico Nacional">IGN</abbr> – ArgenMap`,
                        lang: "es",
                        link: "https://mapa.ign.gob.ar/?zoom=17&lat={{latitude}}&lng={{longitude}}&layers=argenmap&marker={{latitude}},{{longitude}}",
                        rel: [
                            "alternate"
                        ],
                        target: "_blank"
                    },
                    {
                        aria_label: false,
                        hreflang: "en",
                        label: "Open street maps",
                        lang: "en",
                        link: "https://www.openstreetmap.org/?mlat={{latitude}}&mlon={{longitude}}#map=16/{{latitude}}/{{longitude}}",
                        rel: [
                            "alternate"
                        ],
                        target: "_blank"
                    }
                ],
                label: "openmap_label"
            },
            render_slider: true,
            reset_zoom: true,
            scope: "",
            scroll: false,
            slider: false,
            slider_selector: ".pm-slider",
            slider_size: false, // large | default
            summary: false,
            template: false,
            template_innerhtml: false,
            template_markdown: false,
            template_structure: {
                // lead: [],
                // header: false,
                // title: "",
                // mixing: [],
                // values: [],
                // exclude: [],
                container_classlist: ["info-container"],
                definition_classlist: [],
                definition_list_classlist:["definition-list"],
                definition_list_tag: "dl",
                definition_tag: "dd",
                term_classlist: ["h6", "fw-bold", "m-b-0", "font-sans-serif"],
                term_tag: "dt",
                title_classlist: ["h4","pm-color-primary","m-t-0"]
            },
            theme: "default",
            theme_map: false,
            theme_tool: true,
            theme_ui: false,
            throw_exceptions: false,
            title: false,
            tooltip: false,
            tooltip_label: false,
            tooltip_options:{
                className: "leaflet-tooltip-own",
                direction: "auto",
                offset: [13,-18],
                opacity: 1,
                permanent: false,
                sticky: false
            }
        };

        // Assign options
        let opts = Object.assign({}, defaults, options);
        this.pan_by = Boolean(opts.pan_by);
        // Set variables
        this.lang = opts.lang;
        this.dictionary = ((opts?.dictionary && opts.dictionary[this.lang])
            ? opts.dictionary[this.lang]
            : PM_TRANSLATE[this.lang]);
        this.error_reporting = opts.error_reporting;
        this.throw_exceptions = opts.throw_exceptions;
        this.scope = opts.scope;
        this.render_slider = opts.render_slider;
        this.template = opts.template;
        this.template_structure = {
            ...defaults.template_structure,
            ...options.template_structure
        };
        this.debug = opts.debug;
        this.render_schema = Boolean(opts.render_schema);
        this.template_innerhtml = opts.template_innerhtml;
        this.template_markdown = opts.template_markdown;
        this.markdown_options = opts.markdown_options;
        this.allowed_tags = opts.allowed_tags;
        this.map_selector = opts.map_selector;
        this.headers = this.setHeaders(opts.headers);
        this.header_icons = opts.header_icons;
        this.hash = opts.hash;
        this.scroll = opts.scroll;
        this.fit_bounds_onevent = opts.fit_bounds_onevent;
        this.fit_bounds_options = opts.fit_bounds_options;
        this.map_view = opts.map_view;
        this.map_init_options = opts.map_init_options;
        this.anchor_delay = opts.anchor_delay;
        this.map_zoom = opts.map_zoom;
        this.min_zoom = opts.min_zoom;
        this.map_anchor_zoom = opts.map_anchor_zoom;
        this.tooltip_options = opts.tooltip_options;
        this.tooltip_label = opts.tooltip_label;
        this.tooltip = opts.tooltip;
        this.marker_cluster_options = opts.marker_cluster_options;
        this.marker_color = opts.marker;
        this._icon_cache = new Map();
        this._marker_color_type = this._getMarkerColorType();
        this.id = opts.id;
        this.id_mixing = opts.id_mixing;
        this.title = opts.title;
        this.map_background = opts.map_background;
        this.theme = opts.theme;
        this.theme_tool = opts.theme_tool;
        this.default_themes = opts.default_themes;
        this.temes_not_visibles = [["transparent", "Transparent"]];
        this.theme_ui = opts.theme_ui;
        this.theme_map = opts.theme_map;
        this.map_opacity = opts.map_opacity;
        this.latitude = opts.latitud;
        this.longitude = opts.longitud;
        this.slider = opts.slider;
        this.slider_size = opts.slider_size;
        this.no_info = opts.no_info;
        this.reset_zoom = opts.reset_zoom;
        this.slider_selector=this._selectorName(opts.slider_selector);
        this.selected_marker;
        this.scope_selector = `[data-scope="${this.scope}"]`;
        this.scope_sufix = `--${this.scope}`;
        this.headersVisibility = this._getHeadersVisibility();
        this.content_selector = (opts.content_selector ?
                opts.content_selector : `.js-content${this.scope_sufix}`);
        this.content_outside = (this.content_selector !==
                `.js-content${this.scope_sufix}` ? true : false);
        this.data = this.formatInput(data);
        this.geometryTypes = [
            "Point",
            "LineString",
            "Polygon",
            "MultiPoint",
            "MultiLineString"
        ];
        this.map_layers = opts.map_layers;
        this.map_layers_default = opts.map_layers_default;
        this.featureStyle = {
            stroke: "dodgerblue",
            "stroke-opacity": 1,
            "stroke-width": 2,
            "fill-opacity": 0.5
        };
        this.accesible_menu_search = [];
        this.accesible_menu_filter = [];
        this.open_maps = opts.open_maps;
        this.open_maps_options = Object.assign(
            {},
            defaults.open_maps_options,
            options?.open_maps_options
        );
        this.media_breakpoint = opts.media_breakpoint;
        this.map_breakpoint = opts.map_breakpoint;
        this.map_breakpoint_fractions = opts.map_breakpoint_fractions;
        this.map_align = opts.map_align;
        this.map_style = opts.map_style;
        this.accesible_menu_extras = opts.accesible_menu_extras;
        this.summary = opts.summary;
        this.geojson;

        // Map tiles
        this.ersiURL ='https://server.arcgisonline.com/arcgis/rest/services/'
            + 'World_Imagery/MapServer/tile/{z}/{y}/{x}';
        this.osmURL = "https://mapa-ign.argentina.gob.ar/osm/{z}/{x}/{-y}.png";

        // Attribution settings
        const attributions = {
            ersi: {
                attributes: {tabindex: -1},
                hreflang: "es",
                label: `© <abbr lang="en" title="Environmental Systems Research Institute">Esri</abbr>`,
                lang: "en",
                link: "https://www.esri.com/es-es/home",
            },
            ign: {
                attributes: {tabindex: -1},
                hreflang: "es",
                label: `<abbr lang="es" title="Instituto Geográfico Nacional">IGN</abbr>`,
                lang: "es",
                link: "https://www.ign.gob.ar/AreaServicios/Argenmap/Introduccion",
            },
            leaflet: {
                attributes: {tabindex: -1},
                hreflang: "en",
                label: "Leaflet",
                lang: "en",
                link: "https://leafletjs.com/",
                title: "Biblioteca JavaScript para mapas interactivos",
            },
            osm: {
                attributes: {tabindex: -1},
                hreflang: "en",
                label: `<abbr lang="en" title="Open Street Map">OSM</abbr>`,
                lang: "en",
                link: "https://www.openstreetmap.org/copyright",
            },
        };

        // Attribution links
        const {leaflet, ersi, ign, osm} = attributions;
        this.prefix = this.addAnchorElement(leaflet, "html");
        this.ersiAttribution = `${this._t("contributors")}: `
                + `${this.addAnchorElement(ersi, "html")}`;
        this.osmAttribution = `${this._t("contributors")}: `
                + `${this.addAnchorElement(ign, "html")}, `
                + `${this.addAnchorElement(osm, "html")}`;

        // Layer set
        this.layerViewSettings = {
            satelital:{
                attribution: this.ersiAttribution,
                label: this._t("map_type_satelital"),
                tilesUrl: this.ersiURL,
                setVisuals: this._setSatelitalView,
            },
            osm:{
                attribution: this.osmAttribution,
                label: this._t("map_type_default"),
                setVisuals: this._setOsmView,
                tilesUrl: this.osmURL,
            }
        };

        // Bloquea el componente si no existe leaflet.
        if (typeof L === "undefined" || !L.hasOwnProperty("map")){
            const helpLink = {
                hreflang: "en",
                label: "<em>Quick start</em>",
                lang: "en",
                link: "https://leafletjs.com/examples/quick-start/",
                target: "_blank"
            }
            this.showAlert({
                title: "No se encuentra el componenete Leaflet",
                messages: [
                    "Verifique que <strong>Leaflet</strong>, esté incluido "
                    + "en el documento HTML.",
                    `Lea las indicaciones para usar el componente leaflet `
                    + `en: ${this.addAnchorElement(helpLink, "html")}.`,
                ]
            }, "danger", true);
        }

        // Tipo de visualización
        this.layerViewConf = (this.map_layers_default == "satelital" ? 
            this.layerViewSettings[this.map_layers_default] : 
            this.layerViewSettings["osm"]);

        this.tileLayer = new L.tileLayer(this.layerViewConf.tilesUrl);
        const mapOptions = {
            renderer: L.svg(), 
            keyboard: true,
            ...this.map_init_options,
            zoomControl: false, // Desactiva el control por defecto
        };

        // Inicializa el mapa
        this.map = new L.map(this.map_selector, mapOptions);
        this.map.setView(this.map_view, this.map_zoom);
        this.map.attributionControl.setPrefix(this.prefix);

        // Redefine los valores para la herramienta zoom
        if(this.map_init_options?.zoomControl !== false){
            const customZoomControl = L.control.zoom({
                position: 'topleft',
                zoomControl: true,
                zoomInText: '+',
                zoomInTitle: this._t("zoom_in"),
                zoomOutText: '-',
                zoomOutTitle: this._t("zoom_out"),
            });
            customZoomControl.addTo(this.map);
        }

        // Si se importó el componente _markerCluster_, lo usa. De otro modo
        // Utiliza _FeatureGroup_ y muestra todos los markers simultáneamente.
        if(L.hasOwnProperty("markerClusterGroup")){
            this.markers = new  L.markerClusterGroup({
                ...this.marker_cluster_options,
                ...this.customClusters()
            });
        } else {
            this.markers = new L.FeatureGroup();
        }

        this.ponchoLoaderTimeout;


    }


    /**
     * Versión poncho
     */
    get version(){
        return "2.2.8";
    }


    /**
     * Logger condicional que solo muestra mensajes en modo desarrollo.
     */
    logger = {
        log: (...args) => {
            if (this.debug === true) {
                console.log(...args);
            }
        },
        error: (...args) => {
            if (this.debug === true) {
                console.error(...args);
            }
        },
        warn: (...args) => {
            if (this.debug === true) {
                console.warn(...args);
            }
        },
        table: (...args) => {
            if (this.debug === true) {
                console.table(...args);
            }
        },
        info: (...args) => {
            if (this.debug === true) {
                console.info(...args);
            }
        }
    };


    /**
     * Dicionario de términos según el lenguaje.
     * 
     * @param {string} definition Clave de diccionario
     * @param {object} tpl Objeto con clave valor a reemplazar
     * @returns {string|undefined}
     */
    _t = (definition, tpl={}) => {
        if(this.isEmptyString(definition)){
            this.logger.warn("_t", "Está recibiendo una definición vacía.");
            return definition;
        }

        if(!this.isObject(tpl)) {
            this.logger.warn("_t", "tpl requiere un objeto clave/valor.");
            return;
        }

        const replaceDef = (this.dictionary.hasOwnProperty(definition) ? 
                this.dictionary[definition] : definition);

        return this.tplParser(replaceDef, tpl);
    };


    /**,.bv
     * Redefine los clusters
     * @returns 
     */
    customClusters = () => {
        // Early return with clear error handling
        if (!L?.divIcon) {
            this.logger.warn('Leaflet divIcon is not available');
            return null;
        }

        // Configuration constants
        const CLUSTER_THRESHOLDS = {
            SMALL: 10,
            MEDIUM: 100
        };

        const ICON_SIZE = 40;

        const BASE_CLASSES = [
            'leaflet-marker-icon',
            'marker-cluster',
            'leaflet-zoom-animated',
            'leaflet-interactive'
        ];

        // Helper function to determine cluster size
        const getClusterSize = (count) => {
            if (count < CLUSTER_THRESHOLDS.SMALL) return 'small';
            if (count < CLUSTER_THRESHOLDS.MEDIUM) return 'medium';
            return 'large';
        };

        // Helper function to build HTML content
        const buildClusterHTML = (count, sizeClass) => {
            const ariaLabel = this._t(`cluster_${sizeClass}`, { count });
            const title = this._t('cluster_click');
            
            const clusterDiv = document.createElement("div");
            clusterDiv.setAttribute("aria-label", ariaLabel);
            clusterDiv.title = title;

            const clusterNumber = document.createElement("span");
            clusterNumber.textContent = count;

            clusterDiv.appendChild(clusterNumber);

            return clusterDiv;
        };

        return {
            iconCreateFunction: (cluster) => {
                const count = cluster.getChildCount();
                const sizeClass = getClusterSize(count);
                
                // Build CSS classes
                const classNames = [
                    ...BASE_CLASSES,
                    `marker-cluster-${sizeClass}`
                ];

                // Create and return the icon
                return L.divIcon({
                    html: buildClusterHTML(count, sizeClass),
                    className: classNames.join(' '),
                    iconSize: L.point(ICON_SIZE, ICON_SIZE)
                });
            }
        };
    };


    /* VALIDATORS */
    /**
     * Comprueba si un valor es un string.
     * @param {*} value El valor a comprobar.
     * @returns {boolean} Retorna `true` si el valor es un string; de 
     * lo contrario, `false`.
     */
    isString(value) {
        return typeof value === 'string';
    }

    /**
     * Comprueba si un valor es un string vacío o que solo contiene 
     * espacios en blanco.
     * @param {*} str El string a comprobar.
     * @returns {boolean} Retorna `true` si el string está vacío o es nulo; 
     * de lo contrario, `false`.
     */
    isEmptyString(str) {
        return typeof str === "string" && str.trim().length === 0;
    }

    /**
     * Comprueba si un valor es un número finito.
     * @param {*} num El valor a comprobar.
     * @returns {boolean} Retorna `true` si el valor es un número y es 
     * finito; de lo contrario, `false`.
     */
    isNumber(num) {
        return typeof num === "number" && isFinite(num);
    }

    /**
     * Valida que el input sea un objeto
     * @param {*} obj Elemento a validar  
     * @returns {boolean}
     */
    isObject(obj) {
        return typeof obj === "object" && obj !== null && !Array.isArray(obj);
    }

    /**
     * Comprueba si un valor es un objeto vacío.
     * Excluye arrays y valores nulos.
     * @param {*} obj El valor a comprobar.
     * @returns {boolean} Retorna `true` si el valor es un objeto válido y 
     * está vacío; de lo contrario, `false`.
     */
    isEmptyObject(obj) {
        if (typeof obj !== "object" || obj === null || Array.isArray(obj)) {
            return false;
        }
        return Object.keys(obj).length === 0;
    }


    /**
     * Valida si un valor es un `float` finito válido, aceptando tanto 
     * valores de tipo `number` como cadenas de texto (`string`).
     *
     * @param {number|string} value - Valor a validar.
     * @param {Object} [options] - Opciones de formato para cadenas de texto.
     * @param {boolean} [options.allowComma=false] - Si es `true`, permite 
     * coma `,` como separador decimal.
     * @param {boolean} [options.allowExponential=false] - Si es `true`, 
     * permite notación científica (p. ej. `1e-5` o `2.5E+3`).
     * @returns {boolean} `true` si el valor representa un número flotante 
     * finito válido; en caso contrario, `false`.
     *
     * @example
     * isValidFloat(60.1731); // true
     * isValidFloat("60.1731"); // true
     * isValidFloat("60,1731", { allowComma: true }); // true
     * isValidFloat("1.5e2", { allowExponential: true }); // true
     * isValidFloat("60.1731.2095"); // false
     * isValidFloat(NaN); // false
     */
    isValidFloat(value, {allowComma=false, allowExponential=false} = {}) {
        if (typeof value === "number") {
            return Number.isFinite(value);
        }

        if (typeof value !== "string") {
            return false;
        }

        const trimmed = value.trim();
        if (!trimmed) return false;

        const normalized = allowComma ? trimmed.replace(",", ".") : trimmed;

        const pattern = allowExponential
            ? /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/
            : /^[+-]?(\d+(\.\d*)?|\.\d+)$/;

        if (!pattern.test(normalized)) {
            return false;
        }

        return Number.isFinite(Number(normalized));
    }


    /**
     * Parser de template simple
     * 
     * @param {string} value Cadena de texto a parsear
     * @param {object} kwargs Objeto con clave valor para hacer la sustitución.
     * @example
     * // returns Mi hija se llama Olivia.
     * tplParser("Mi hija se llama {{nombre}}.", {nombre:"Olivia"})
     * @returns {string} Cadena de texto con los *placeholders* reemplazados.
     */
    tplParser = (value, kwargs) => {
        if(!this.isString(value)){
            return;
        }

        if (this.isEmptyString(value)) {
            return value;
        }

        if (!this.isObject(kwargs)) {
            return;
        }
        
        if (this.isEmptyObject(kwargs)) {
            return value;
        }

        return Object.keys(kwargs).reduce(function(str, key){
            if(!kwargs.hasOwnProperty(key)){
                return;
            }
            const regex = new RegExp(
                '\\{\\{\\s{0,2}' + key + '\\s{0,2}\\}\\}', 'gm');
            str = str.replace(regex, kwargs[key]);
            return str;
        }, value);
    };


    /**
     * Procesa un match de expresión condicional y retorna el valor 
     * correspondiente según la evaluación de la condición.
     * 
     * @param {RegExpExecArray} match - Objeto match retornado por 
     * RegExp.exec() que contiene:
     *   - groups.replaceStr: String a retornar si la condición es verdadera
     *   - groups.key: Nombre de la propiedad a evaluar en el objeto row
     *   - groups.compare: Valor con el cual comparar
     *   - groups.elseReturn: String a retornar si la condición es falsa
     *   - groups.operator: Operador de comparación ('==' o '!=')
     * @param {Object} row - Objeto que contiene las propiedades a evaluar
     * @returns {string} El valor de replaceStr si la condición se cumple, 
     * elseReturn en caso contrario
     * 
     * @example
     * const match = { 
     *     groups: { 
     *         replaceStr: 'SI', 
     *         key: 'active', 
     *         operator: '==', 
     *         compare: 'true', 
     *         elseReturn: 'NO' 
     *     }
     * };
     * const row = { active: 'true' };
     * processMatch(match, row); // Retorna 'SI'
     * @see https://regex101.com/r/I0F0Xj/1
     */
    _processMatch = (match, row) => {
        const {
            replaceStr,
            key,
            compare,
            elseReturn,
            operator
        } = match.groups;
        
        if (row.hasOwnProperty(key)) {
            const rowValue = row[key];
            const compareValue = compare;
            let conditionMet = false;
            
            if (operator === "!=") {
                conditionMet = String(rowValue) !== String(compareValue);
            } else if (operator === "==") {
                conditionMet = String(rowValue) === String(compareValue);
            } else {
                conditionMet = !!rowValue;
            }
            
            if (conditionMet) {
                return replaceStr;
            } else {
                return elseReturn;
            }
        }
        return elseReturn;
    }


    /**
     * Procesa un string que contiene expresiones condicionales tipo template
     * y las reemplaza con valores evaluados según los datos del objeto row.
     * 
     * Formato de las expresiones: {% 'valorSi' if propiedad operator 
     * 'comparacion' else 'valorNo' %}
     * 
     * @param {string} str - String que contiene las expresiones condicionales 
     * a procesar
     * @param {Object} row - Objeto con las propiedades cuyos valores serán 
     * evaluados en las condiciones
     * @returns {string} String resultante con todas las expresiones 
     * condicionales reemplazadas
     * 
     * @example
     * const template = 
     *     `{% '<a href="{{web}}">Link</a>' if web=='' else 'Sin web' %}`;
     * const data = { web: 'http://example.com' };
     * conditionalTemplate(template, data); // Retorna 'Sin web'
     * 
     * @example
     * const template = `{% 'Activo' if status=='active' else 'Inactivo' %}`;
     * const data = { status: 'active' };
     * conditionalTemplate(template, data); // Retorna 'Activo'
     */
    conditionalTemplate = (str, row) => {
        const REGEX = /\{\%\s?('|`)(?<replaceStr>[^\1]*?)\1 if (?<key>[\w\-\.]+)\s?(?:(?<operator>\!\=|\=\=)\s?('|"|`)(?<compare>.*?)\5) else ('|"|`)(?<elseReturn>.*?)\7\s?\%\}/gm;
        
        let resultString = str;
        let m;
        while ((m = REGEX.exec(str)) !== null) {
            if (m.index === REGEX.lastIndex) {
                REGEX.lastIndex++;
            }
            const finalContent = this._processMatch(m, row);
            resultString = resultString.replace(m[0], finalContent);
        }
        return resultString;
    }


    tpl = (value, entry, allowed_tags=false) => {
        if( !this.isObject(entry) ){
            this.logger.error(
                "[tpl]", 
                "El segundo parámetro debe ser un objeto");
        }

        if( this.isEmptyObject(entry) ){
            this.logger.error(
                "[tpl]", 
                "El segundo parámetro no puede ser un objeto vacío");
        }

        if ( !this.isString(value) ) {
            this.logger.error(
                "[tpl]",
                "El primer parámetro debe ser un string");
            return String(value);
        }

        if( this.isEmptyString(value) ){
            this.logger.info("[tpl]", "Llegó una cadena de texto vacía");
            return "";
        }

        const template = this.conditionalTemplate(value, entry);
        const parsed = this.tplParser(template, entry);
        return parsed != null ? parsed : value;
    }


    /**
     * Especifica el tamaño del slider
     * @returns {undefined}
     */
    _setSliderSize = () => {
        if(!this.isString(this.slider_size)){
            return;
        }

        const validSizes = ['large', 'default', 'medium'];
        if (!validSizes.includes(this.slider_size)) {
            this.logger.warn(
                `Invalid slider size: ${this.slider_size}. Defaulting to 'default'.`);
            this.slider_size = 'default';
        }

        const sliderElement = document.querySelector(`.poncho-map${this.scope_selector}`);
        if (sliderElement) {
            const newClass = `slider-${this.slider_size}`;

            // Solo modificar el DOM si la clase no está presente
            if (!sliderElement.classList.contains(newClass)) {
                sliderElement.classList.remove(
                    'slider-large', 'slider-default', 'slider-medium'
                );
                sliderElement.classList.add(newClass);
            }
        }
    };


    // Obtiene el ancho del mapa
    _mapWidth = () => this.map.getSize().x;


    /**
     * Define la fracción en la que puede alinearse el mapa.
     * 
     * @summary Si el usuario elige alineación: «left» o «right»; en función
     * del tamaño del mapa, elige la fracción que mejor representa el mapa
     * alineado.
     * @param {Number} mediaSize Número entero.
     * @returns {string} Fracción, ej: 1:3
     */
    _setFraction = (mediaSize) => {
        let fraction;

        // Tamaño del contenedor del mapa.
        // Si se especifica tamaño, lo usa. De otro modo accede al tamaño
        // del ancho del mapa.
        const elementSize = (this.isNumber(mediaSize) ? mediaSize :
            document.getElementById(this.map_selector).offsetWidth);

        // obtengo el listado de breakpoints válidos.
        const validMediaBreakpoints = Object.keys(this.media_breakpoint);

        // Defino el tamaño del slider
        const sliderSize = (["large", "default"].includes(
                this.slider_size) ? this.slider_size : "default");
        const mapBrekpoint = this.map_breakpoint[sliderSize];

        // Las claves existen
        const hasValidKeys = Object
                .keys(mapBrekpoint)
                .every(entry => validMediaBreakpoints.includes(entry));

        // Si las claves están mal, muestro un error y corto la ejecución. 
        if(!hasValidKeys){
            this.showAlert({
                title: `Una o muchas claves en: `
                    + `<code>map_breakpoints</code>, no son `
                    + `claves correctas.`,
                messages: [
                    `Compruebe que las claves coincidan con alguna de `
                    + `las siguientes: `
                    + `${validMediaBreakpoints.join(", ")}.`,
                    
                ],
                terminal: mapBrekpoint
            }, "danger", true);

            return;
        }

        // Valido las definiciones por cada breakpoint
        const hasValidDefinitions = Object
                .values(mapBrekpoint)
                .every(function(entry){
                    return (typeof entry === "object" && entry !== null && 
                        'value' in entry && 'fraction' in entry);
                });

        // La validación se hace ANTES del ordenamiento
        if (!hasValidDefinitions){
            this.showAlert({
                title: "La definición de <code>map_breakpoints</code>, "
                    + "tiene errores",
                messages: [
                    "Verifique que para cada entrada existan las claves: "
                    + "`value` y `fraction`."],
                terminal: mapBrekpoint
            }, "warning");

            return; 
        }

        // Ordeno los valores de mayor a menor. 
        const sortedEntries = Object
            .entries(mapBrekpoint)
            .sort(([, a], [, b]) => b.value - a.value);

        // Verifico cual de los MAP breakpoints es el adecuado.
        for(let entry of sortedEntries){
            let [breakpoint, {value, fraction:definedFraction}] = entry;
            if(!this.isNumber(value)){
                continue;
            }

            if(elementSize >= value){
                fraction = definedFraction;
                this.logger.table(sortedEntries)
                this.logger.log(breakpoint, value, fraction, elementSize)
                break;
            }
        }

        return fraction || "1:1";
    }


    /**
     * Alinea el mapa horizontalmente hacia la izquierda o la derecha.
     *
     * @param {string} align - La alineación horizontal del mapa. Los 
     * valores válidos son 'left' o 'right'.
     * @param {string} [fraction=false] - Opcional. Una cadena de fracción 
     * (por ejemplo, '1:3') para centrar el mapa en la vista alineada.
     * @param {number[]} [initialCenter=this.map_view] - Opcional. Un array 
     * `[latitud, longitud]` para establecer un punto central inicial.
     * @returns {undefined}
     */
    setMapAlignment = (align, fraction=false, initialCenter=this.map_view) => {
        if(!["left", "right"].includes(align.toLowerCase())){
            return;
        }

        fraction = (!fraction ? this._setFraction() : fraction);
        if(!/^[0-9]{1,2}\:[0-9]{1,2}$/.test(fraction)){
            this.logger.error(
                "La fracción para posicionar el mapa tiene errores sintácticos.");
            return;
        }

        const [numerator, denominator] = fraction.split(":");
        const result = numerator/denominator;
        if((Number(result) === 1 || Number(result) === 0.5)){
            return null;
        }

        const [lat, lng] = initialCenter;
        const currentCenter = (Array.isArray(initialCenter) ? {lat, lng} : 
                this.map.getCenter());

        let currentCenterPoint = this.map.latLngToContainerPoint(currentCenter);
        const fractionPos = (align == "left" ? denominator - numerator : numerator);

        let newX = ((document.querySelector(`.poncho-map${this.scope_selector}`).offsetWidth / 
                denominator) * fractionPos);

        let newY = currentCenterPoint.y;
        let newCenterPoint = L.point(newX, newY);

        let newCenterLatLng = this.map.containerPointToLatLng(newCenterPoint);

        this.map_view = [newCenterLatLng.lat, newCenterLatLng.lng]
        this.map.setView(newCenterLatLng);
    };


    /**
     * Crea un elemento anchor <a>
     * * @param {object} options 
     * @param {object} options.id Especifica el id del elemento.
     * @param {object} options.title Especifica el title del elemento.
     * @param {object} options.css Array de clases CSS para el elemento.
     * @param {string} options.label El texto que se mostrará dentro del enlace.
     * @param {string} options.aria_label El texto para el atributo 
     * 'aria-label'.
     * @param {string} options.link La URL a la que apunta el enlace.
     * @param {string} options.hreflang El idioma del documento de destino.
     * @param {string} options.lang El idioma del elemento.
     * @param {string} options.target Especifica dónde se abrirá el documento 
     * vinculado. Valores posibles: '_self', '_blank', '_parent', '_top'.
     * @param {string[]} options.rel Especifica la relación entre el 
     * documento actual y el documento vinculado.
     * @param {object} options.datasets Un objeto de pares clave-valor para 
     * los atributos de datos (data-*).
     * @param {object} options.attributes Un objeto de pares clave-valor 
     * para otros atributos personalizados.
     * @returns {HTMLAnchorElement}
     */
    addAnchorElement = (options = {}, output = "object") => {
        // Destructure with defaults
        const {
            id,
            title,
            css,
            label = null,
            aria_label,
            link = '#',
            hreflang,
            lang,
            target,
            rel,
            datasets = {},
            attributes = {}
        } = options;

        // Constants
        const LANG_REGEX = /^[a-z]{2}(-[A-Z]{2})?$/i;
        const VALID_TARGETS = ['_self', '_blank', '_parent', '_top'];
        const SECURITY_REL_VALUES = ['noopener', 'noreferrer'];
        const NEW_TAB_TEXT = this._t("open_in_new_window");

        // Validation helpers
        const isValidLang = (value) => 
            this.isString(value) && LANG_REGEX.test(value);
        
        const isValidTarget = (value) => 
            VALID_TARGETS.includes(value);

        // Create element
        const element = document.createElement('a');
        element.href = link;

        // Set label/content
        if (label) {
            const isBlankTarget = isValidTarget(target) && target === '_blank';
            element.innerHTML = isBlankTarget
                ? `${label} <span class="pm-visually-hidden">${NEW_TAB_TEXT}</span>`
                : label;
        }

        // Handle target attribute
        if (isValidTarget(target)) {
            element.target = target;
        }

        // Handle rel attribute with security best practices
        if (Array.isArray(rel) && rel.length > 0) {
            const uniqueRel = [...new Set(rel.filter(Boolean))];
            
            // Add security attributes for _blank target
            if (target === '_blank') {
                SECURITY_REL_VALUES.forEach(securityValue => {
                    if (!uniqueRel.includes(securityValue)) {
                        uniqueRel.push(securityValue);
                    }
                });
            }
            
            element.rel = uniqueRel.join(' ');
        } else if (target === '_blank') {
            // Ensure security even without rel array
            element.rel = SECURITY_REL_VALUES.join(' ');
        }

        // Set language attributes
        if (isValidLang(lang)) {
            element.lang = lang;
        }

        if (isValidLang(hreflang)) {
            element.hreflang = hreflang;
        }

        // Set accessibility and identification attributes
        if (aria_label) {
            element.setAttribute('aria-label', aria_label);
        }

        if (id) {
            element.id = id;
        }

        if (title) {
            element.title = title;
        }

        // Add CSS classes
        if (Array.isArray(css) && css.length > 0) {
            const validClasses = css.filter(cls => cls && typeof cls === 'string');
            if (validClasses.length > 0) {
                element.classList.add(...validClasses);
            }
        }

        // Add custom attributes
        Object.entries(attributes).forEach(([key, value]) => {
            if (key && value != null) {
                element.setAttribute(key, String(value));
            }
        });

        // Add data attributes
        Object.entries(datasets).forEach(([key, value]) => {
            if (key && value != null) {
                element.setAttribute(`data-${key}`, String(value));
            }
        });

        // Return based on output format
        return output === 'html' ? element.outerHTML : element;
    };


    //
    // TEMA PARA EL MAPA
    //
    /**
     * Modifica la opacidad del mapa
     * @param {double|string} value Número _(double)_, o porcentaje de valor
     * @example
     * mapOpacity(0.5)
     * mapOpacity("50%")
     * @returns {undefined}  
     */
    mapOpacity = (value=false) => {
        const opacity = (value ? value : this.map_opacity);
        this.tileLayer.setOpacity(opacity);
    }


    /**
     * Define el color de fondo para el mapa. 
     *
     * @param {string} value Color en hexadecimal o cualquier sistema de color
     * aceptado por html.
     * @example
     * // #ffcc00
     * // Se representará como: style="background-color:#ffcc00;"
     * mapBackgroundColor("#ffcc00")
     * @returns {undefined} 
     */
    mapBackgroundColor = (value=false) => {
        const color = (value ? value : this.map_background);

        const selector = `${this.scope_selector} .leaflet-container`;
        const mapBackgroundColor = document.querySelector(selector);

        if(mapBackgroundColor){
            mapBackgroundColor.style.background = color;
        }

        return;
    };


    /**
     * Habilita o deshabilita un botón
     * 
     * @param {Array} themes Array de temas, ej: ['map-dark', 'map-contrast']
     * @param {string} attr Estado del atributo. Default: disabled
     * @returns {undefined}
     */
    _disabledEnableThemes = (themes, attr="disabled") => {
        for(let item of themes){
            const selector = `${this.scope_selector} [data-theme="${item}"]`;
            document.querySelectorAll(selector).forEach(function(ele){
                if(attr == "disabled"){
                    ele.ariaHidden = "true";
                    ele.parentElement.style.display = "none";
                } else {
                    ele.removeAttribute("aria-hidden");
                    ele.parentElement.style.display = "initial";
                }
            });
        }
    };


    /**
     * Setea el estado de los CSS en los menú y en el mapa.
     * 
     * @param {Array} removeList  Lista de temas que deben removerse al 
     *                            aplicar la vista.
     * @param {string} addLayer   Esitlo para el layer que se utilizará.
     * @param {string} disabled   Agrega el atributo disabled en los botones.
     * @returns {undefined}
     */
    _setLayerTheme = (removeList, addLayer, disabled) => {
        const selector = document.querySelectorAll(this.scope_selector);
        selector.forEach(function(ele){
            ele.classList.remove(...removeList);
            ele.classList.add(addLayer);
        });
        this._disabledEnableThemes(["contrast", "dark"], disabled);

        const menuItemSelector = `${this.scope_selector} [data-theme^="layer-"]`;
        const menuitemLayerTheme = document.querySelectorAll(menuItemSelector);
        menuitemLayerTheme.forEach(function(ele){
            if(ele.dataset.theme == addLayer){
                ele.ariaCurrent = "true";
            } else {
                ele.ariaCurrent = "false";
            }
        });
    }


    /**
     * Características para aplicar el mapa OSM
     * @returns {undefined}
     */
    _setOsmView = () => {
        const { tileLayer, map, osmURL, ersiAttribution, osmAttribution } = this;
        const attributionControl = map.attributionControl;

        tileLayer.setUrl(osmURL);
        attributionControl.removeAttribution(ersiAttribution);
        attributionControl.addAttribution(osmAttribution);
        this._setLayerTheme(["layer-satelital"], "layer-osm", false);
    };
    


    /**
     * Características para aplicar el mapa satelital.
     * @returns {undefined}
     */
    
    _setSatelitalView = () => {
        const { tileLayer, map, ersiURL, osmAttribution, ersiAttribution } = this;
        const attributionControl = map.attributionControl;

        tileLayer.setUrl(ersiURL);
        attributionControl.removeAttribution(osmAttribution);
        attributionControl.addAttribution(ersiAttribution);
        this._setLayerTheme(
            ["layer-osm","map-contrast", "map-dark", "ui-contrast", "ui-dark"],
            "layer-satelital", "disabled");
    };


    /**
     * Crea el menú para cambiar de temas
     * @returns {undefined} 
     */
    _menuTheme = () => {
        if(!this.theme_tool){
            return;
        }
        // const themeDetails = document.createElement("details");
        // const themeSummary = document.createElement("summary");
        // themeSummary.textContent = "Details";
        // const themeDetailsContent = document.createElement("div");
        // themeDetailsContent.textContent = "hola mundo"
        // themeDetails.appendChild(themeSummary);
        // themeDetails.appendChild(themeDetailsContent);

        document
            .querySelectorAll(`#themes-tool${this.scope_sufix}`)
            .forEach(ele => ele.remove());

        // Contenedor general
        const navContainer = document.createElement("div");
        navContainer.classList.add(
            "pm-list-unstyled", "pm-list","pm-tools",
            `js-themes-tool${this.scope_sufix}`
        );

        // contenedor enlaces
        const item = document.createElement("div");
        item.dataset.toggle="true";

        // icono del menú
        const icon = document.createElement("i");
        icon.ariaHidden = "true";
        icon.classList.add("pmi", "pmi-adjust");

        const controlId = `list-themes-tool-button${this.scope_sufix}`;
        const buttonId = `themes-tool-button${this.scope_sufix}`;

        // Botón para abrir el menú.
        const button = document.createElement("button");
        button.title = this._t("theme_change");
        button.id = buttonId; 
        button.classList.add("pm-btn", "pm-btn-rounded-circle");
        button.setAttribute("aria-expanded", false);
        button.setAttribute("aria-haspopup", true);
        button.setAttribute("aria-controls", controlId);
        button.role = "button";
        button.ariaLabel = this._t("theme_open_panel");
        button.appendChild(icon);

        const list = document.createElement("ul");
        list.id = controlId;
        list.role = "menu";
        list.ariaLabelledby = buttonId;
        list.classList.add(
            "pm-container", 
            "pm-list",
            "pm-list-unstyled", 
            "pm-p-1", 
            "pm-caret", 
            "pm-caret-b", 
            "pm-toggle", 
            "pm-accesible-menu"
        );

        // Botón para restablecer el mapa
        const restartLinkOptions = {
            label: this._t("reset_theme"),
            attributes: {role: "menuitem", tabIndex: 0},
            aria_label: this._t("theme_reset"),
            css: ["pm-item-link", "js-reset-theme"]
        };
        const restart = this.addAnchorElement(restartLinkOptions);

        const li = document.createElement("li");
        li.role = "presentation";
        li.classList.add("pm-item-separator");
        li.appendChild(restart);

        list.appendChild(li);

        // Genero los botones para los temas. 
        const totalItems = this.default_themes.length;
        for(let i = 0; i <= totalItems - 1; i++){
            const {code, name, aria_label, description} = this.default_themes[i];
            const buttonThemeOptions = {
                aria_label,
                css: ["js-set-theme", "pm-item-link"],
                attributes: {role: "menuitem",tabIndex: 0},
                datasets: {theme: code}
            };

            // Label para el botón
            const spanName = document.createElement("span");
            spanName.textContent = this._t(name);
            
            const buttonTheme = this.addAnchorElement(buttonThemeOptions);
            buttonTheme.appendChild(spanName);

            if(description){
                const small = document.createElement("small");
                small.classList.add("d-block", "small", "pm-visually-hidden");
                small.textContent = this._t(description);

                const comma = document.createElement("span");
                comma.textContent = ", ";
                comma.className = "pm-visually-hidden";

                buttonTheme.appendChild(comma);
                buttonTheme.appendChild(small);
            }

            // Agrego una línea de separación.
            // @todo Separar los botones con details/summary
            const li = document.createElement("li");
            li.role="presentation";
            if(i == totalItems -1 && this.map_layers){
                li.classList.add("pm-item-separator");
            }

            li.appendChild(buttonTheme);
            list.appendChild(li);
        }	

        // Si no se setea multilayer, oculto los items del menú.
        if(this.map_layers){
            for(let item of Object.keys(this.layerViewSettings)){
                const {label} = this.layerViewSettings[item];
                const layersOptions = {
                    label,
                    css: ["pm-item-link", `js-${item}-layer`],
                    attributes: {role: "menuitem", tabIndex: 0},
                    datasets: {theme: `layer-${item}`},
                };
                const sateliteButton = this.addAnchorElement(layersOptions);

                const li = document.createElement("li");
                li.role = "presentation";
                li.appendChild(sateliteButton);
                list.appendChild(li);
            }
        }

        item.appendChild(button);
        item.appendChild(list);
        navContainer.appendChild(item);

        // imprimo el menú en el mapa
        const element = document.querySelectorAll(this.scope_selector);
        element.forEach(e => e.appendChild(navContainer));

        // listeners
        document
            .querySelectorAll(`${this.scope_selector} .js-satelital-layer`)
            .forEach(ele => ele.addEventListener(
                "click", (e) => {
                    e.preventDefault();
                    this._setSatelitalView();
                })
            );
        document
            .querySelectorAll(`${this.scope_selector} .js-osm-layer`)
            .forEach(ele => ele.addEventListener(
                "click", (e) => {
                    e.preventDefault();
                    this._setOsmView();
                })
            );
        document
            .querySelectorAll(`${this.scope_selector} .js-reset-theme`)
            .forEach(ele => ele.addEventListener(
                "click", (e) => {
                    e.preventDefault();
                    localStorage.removeItem("mapTheme");
                    this._removeThemes();
                    this._setThemes();
                    this.layerViewConf.setVisuals();
                })
            );
        document
            .querySelectorAll(`${this.scope_selector} .js-set-theme`)
            .forEach(ele => ele.addEventListener(
                "click", (e) => {
                    e.preventDefault();
                    const th = ele.dataset.theme;
                    this.useTheme(th);
                    localStorage.setItem("mapTheme", th);
                })
            );
    };


    /**
     * Compone los estilos según la elección del usuario.
     * @param {string} theme Nombre del tema 
     * @param {object} prefix Lista de prefijos. ui o map 
     * @returns {object} Array con los estilos definidos.
     */
    _setThemeStyles = (theme=false, prefix=["ui", "map"]) => {
        return prefix.map(function(m){
            return (["ui", "map"].includes(m) ? `${m}-${theme}` : false);
        });
    };


    /**
     * Remueve los estilos de tema
     * @param {object} prefix Lista de prefijos. ui o map 
     * @returns {undefined}
     */
    _removeThemes = (prefix=["ui", "map"]) => {
        const element = document.querySelectorAll(this.scope_selector);
        element.forEach(ele => {
            [
                ...this.default_themes.map(m => m.code),
                ...this.temes_not_visibles.map(m => m[0])
            ].forEach(th => {
                ele.classList.remove(...this._setThemeStyles(th, prefix));
            });
        });

        // Aria-current false
        const themeMenuItems = document.querySelectorAll(
            `${this.scope_selector} .js-set-theme`);
        themeMenuItems.forEach(ele => ele.setAttribute("aria-current", "false"));
    };


    /**
     * Agrega un tema en el mapa e interfase.
     * @param {string} theme Nombre del tema
     * @param {object} prefix Lista de prefijos. ui o map 
     * @returns {undefined}
     */
    _setTheme = (theme, prefix)  => {
        const element = document.querySelectorAll(this.scope_selector);
        this._removeThemes(prefix);
        element.forEach(ele => {
            ele.classList.add( ...this._setThemeStyles(theme, prefix) ); 
        });
        // Agrega aria-current al item seleccionado
        const themeMenuItems = document.querySelectorAll(
            `${this.scope_selector} .js-set-theme[data-theme="${theme}"]`);
        themeMenuItems.forEach(ele => ele.setAttribute("aria-current", "true"));
    }


    /**
     * Permite setear un tema completo
     * @param {string} theme Nombre del tema
     * @returns {undefined}
     */
    useTheme = (theme = false) => {
        const useTheme = (theme ? theme : this.theme);
        this._setTheme(useTheme, ["ui", "map"]);
    }


    /**
     * Setea un tema para el mapa
     * @param {string} theme Nombre del tema
     * @returns {undefined}
     */
    useMapTheme = theme => this._setTheme(theme, ["map"]);


    /**
     * Setea un tema para el mapa
     * @param {string} theme Nombre del tema
     * @returns {undefined}
     */
    useUiTheme = theme => this._setTheme(theme, ["ui"]);


    /**
     * Setea el tema elegido por el usuario o el que lleva por defecto.
     * @returns {undefined}
     */
    _setThemes = () => {
        if(localStorage.hasOwnProperty("mapTheme")){
            this._setTheme(localStorage.getItem("mapTheme"), ["ui", "map"]);
            return;
        }

        if(!this.theme_ui && !this.theme_map){
            this.useTheme();
            return;
        }

        if(this.theme_ui){
            this._setTheme(this.theme_ui, ["ui"]);
        }

        if(this.theme_map){
            this._setTheme(this.theme_map, ["map"]);
        }
    }


    /**
     * Abre las coordenadas en varios servicios de mapas configurados
     * 
     * @summary
     * lang y href lang solo aceptan lenguajes tipo: ISO-639-1.
     * 
     * @param {number|string} latitude - Latitud de la ubicación
     * @param {number|string} longitude - Longitud de la ubicación
     * @returns {HTMLElement|null} - El contenedor creado o null si no se pudo crear
     */
    _openOnMaps = (latitude, longitude) => {
        if(typeof this.open_maps != "boolean" || !this.open_maps){
            return;
        }

        if(!this.validateCoordinates(latitude, longitude)){
            this.logger.warn(
                `Coordenadas inválidas: lat=${latitude}, lng=${longitude}`);
            return;
        }

        const ul = document.createElement("ul");
        ul.classList.add("pm-list-unstyled", "pm-pb-1");

        const {items=[], label, aria_label} = this.open_maps_options;

        for(const item of items){
            const {link: templateLink, platform = "all"} = item;
            const regex = /(?=.*\{\{latitude\}\})(?=.*\{\{longitude\}\}).*/gm;
            if (platform === 'mac' && !navigator.userAgent.includes('Mac')) {
                continue;
            }
            if(!regex.test(templateLink)){
                continue;
            }

            const link = this.tplParser(templateLink, {latitude, longitude});
            const anchorOptions = {...item, link };

            const a = this.addAnchorElement(anchorOptions);
            const li = document.createElement("li");
            li.appendChild(a);
            ul.appendChild(li);
        }

        const summary = document.createElement("summary");
        summary.textContent = this._t(label);
        summary.ariaLabel = this._t(aria_label);

        const details = document.createElement("details");
        details.classList.add("blank");

        
        const footerSelector = `.js-footer${this.scope_sufix}`;
        
        const footer = document.querySelector(footerSelector);
        footer.classList.add("pm-open-map");
        if(footer){
            footer.innerHTML = "";
        }
        details.appendChild(summary);
        details.appendChild(ul);
        footer.appendChild(details);
    }


    /**
     * Valida si las coordenadas de latitud y longitud son válidas
     * 
     * @param {number|string} latitude - Latitud a validar (-90 a 90)
     * @param {number|string} longitude - Longitud a validar (-180 a 180)
     * @returns {boolean} - Verdadero si ambas coordenadas son válidas, 
     * falso en caso contrario.
     */
    validateCoordinates(latitude, longitude) {
        // Validar que los parámetros no sean null, undefined, o 
        // strings vacíos
        if (latitude == null || longitude == null ||
            latitude === '' || longitude === '') {
            return false;
        }

        // Validar que los parámetros sean números o strings
        if (!this.isValidFloat(latitude)){
            this.logger.error(
                '[isValidFloat]', `Número inválido para latitud: ${latitude}`
            );    
            return false;
        } 
        
        if(!this.isValidFloat(longitude)) {
            this.logger.error(
                '[isValidFloat]', `Número inválido para longitud: ${longitude}`
            );    
            return false;
        }

        // Convertir a números en caso de que se pasen como strings
        const lat = (this.isString(latitude) ?
            parseFloat(latitude) : latitude);
        const lng = (this.isString(longitude) ?
            parseFloat(longitude) : longitude);

        // Verificar que sean números válidos (no NaN ni Infinity)
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
            return false;
        }   

        // Validar rango de latitud: -90 a 90 grados
        const isValidLatitude = (lat >= -90 && lat <= 90);

        // Validar rango de longitud: -180 a 180 grados
        const isValidLongitude = (lng >= -180 && lng <= 180);

        // Retornar true solo si ambas coordenadas son válidas
        return isValidLatitude && isValidLongitude;
    }


    /**
     * Alias de sluglify
     * 
     * @param {string} val Texto a formatear 
     * @returns {string}
     */
    _slugify = val => slugify(val);


    /**
     * Es un geoJSON
     * 
     * @summary Valida si un documento JSON psado por parámetro cumple
     * con el estándar geoJSON.
     * @param {object} gj Documento JSON.
     * @returns {boolean} True o False
     */
    isGeoJSON = (gj)=>{
        if(gj?.type === "FeatureCollection"){
            return true;
        }
        return false;
    };


    /**
     * JSON input
     * 
     * @return {object} Listado de entradas con formato `feature` de geoJSON.
     */
    get entries(){
        return this.data.features;
    }


    /**
     * Retrona las entradas en formato geoJSON
     */
    get geoJSON(){
        return this.featureCollection(this.entries);
    }


    /**
     * Retorna los datos de entrada en formato geoJSON
     * 
     * @summary Si los datos de entrada cumplen con el estándar GeoJSON,
     * mantiene la información como está. Si el objeto de entrada no 
     * cumple con el estándar, es tratado como un JSON de 
     * entradas simples.
     * @see https://geojson.org/
     * @return {object} Retorna un documento en formato geoJSON
     */
    formatInput = (input) => {
        if(input.length < 1){
            this.showAlert(
                {
                    title: "No se puede visualizar el mapa, el documento está vacío",
                    messages: [
                        "Es posible que el documento esté vacío.",
                        "Verifique el formato del documento JSON o GeoJSON."
                    ]
                }, 
                "warning"
            );
        }

        let geoJSON;
        if(this.isGeoJSON(input)){
            geoJSON = input;
        } else {
            const features = this.features(input);
            geoJSON = this.featureCollection(features);
        }
        return this._setIdIfNotExists(geoJSON);
    };


    /**
     * Reporta un error bloqueante
     * 
     * @summary Reporta un error bloqueante y ejecuta una excepción 
     * mostrando un mensaje y removiendo el contenedor del mapa.
     * @param {string} text Mensaje de error 
     */
    showAlert = (entry, type, block=false) => {
        if(!this.isObject(entry)){
            this.logger.error("showAlert", "Espera un objeto de tipo clave/valor.");
            return;
        }

        // 1. Validación
        if(this.isEmptyObject(entry)){
            this.logger.error("No se encontraron las claves: title o messages.");
            return;
        }

        if(!["danger", "warning", "info"].includes(type)){
            type = "danger";
        }

        const {scope, scope_sufix, scope_selector, error_reporting, throw_exceptions, map_selector } = this;
        const logContainerId = `log-container${scope_sufix}`;

        // Contenedor de errores
        let logContainer = document.getElementById(logContainerId);
        if(!logContainer){
            logContainer = document.createElement("div");
            logContainer.role = "alert";
            logContainer.id = logContainerId;
            logContainer.classList.add("poncho-map--log-container");

            // Ubico el contenedor de logs antes del mapa
            const node = document.querySelector(`${scope_selector}.poncho-map`);
            if(node?.parentNode){
                node.parentNode.insertBefore(logContainer, node);
            }
        }
        // logContainer.textContent = ""; // Más rápido que innerHTML = ""

        // Contenedor de alerta
        const container = document.createElement("div");
        container.className = `js-error-message${scope_sufix} poncho-map--message ${type}`;

        // Título de la alerta
        const heading = document.createElement("h2");
        heading.className = "pm-visually-hidden pm-visually-hidden";
        heading.textContent = "Registro de errores en el mapa";

        // Mensajes
        const {title, messages=[], terminal=false} = entry;
        if(!this.isEmptyString(title)){
            const messageLabel = document.createElement("p");
            messageLabel.innerHTML = title;
            container.appendChild(messageLabel);
        }

        if(Array.isArray(messages) && messages.length > 0){
            const contentList = document.createElement("ul");
            const fragment = document.createDocumentFragment();

            for(const item of messages){
                const contentListItem = document.createElement("li");
                contentListItem.innerHTML = item;
                fragment.appendChild(contentListItem);
            }

            contentList.appendChild(fragment);
            container.appendChild(contentList);
        }

        if(terminal){
            const detailsContainer = document.createElement("div");
            detailsContainer.className = "console-message-container";

            const details = document.createElement("details");
            details.className = "caret-small caret-dark";

            const summary = document.createElement("summary");
            summary.textContent = "Mensaje";

            const consoleContainer = document.createElement("div");
            consoleContainer.className = "console";

            const showConsole = document.createElement("code");
            showConsole.textContent = JSON.stringify(terminal);

            // APPEND
            consoleContainer.appendChild(showConsole);
            details.appendChild(summary);
            details.appendChild(consoleContainer);
            detailsContainer.appendChild(details);
            container.appendChild(detailsContainer);
        }

        // Imprimo el error en la página
        if(error_reporting || block) {
            logContainer.appendChild(heading);
            logContainer.appendChild(container);

            if(throw_exceptions || block){
                document.getElementById(map_selector)?.remove();
                throw new Error(JSON.stringify(entry));
            }
        }

        // Imprimo el error en la consola
        this.logger.error(JSON.stringify(entry));
    };


    /**
     * Compone un _feature_ GeoJSON
     * 
     * @param {object} entry Entrada JSON
     * @returns {object} Objeto con formato geoJSON feature.
     */
    feature = (entry) => {
        if(![this.latitude, this.longitude].every(k => Object.keys(entry).includes(k))){
            this.showAlert(
                {
                    title: `La entrada debe incluir las claves para latitud y longitud.`,
                    terminal: entry
                },
                "warning"
            ); 
            return;
        }

        const latitude = entry[this.latitude];
        const longitude = entry[this.longitude];

        if(!this.validateCoordinates(latitude, longitude)){
            this.showAlert(
                {
                    title: `El documento JSON contiene errores en la `
                        + `definición de latitud y longitud, por lo que el `
                        + `punto fue removido del mapa.`,
                    messages: [
                        `Corrobore que los valores de las claves para `
                            + `<code>latitud</code> `
                            + `(${this.latitude}) y <code>longitud</code> `
                            + `(${this.longitude}), no estén vacíos.`,
                        "Revise que los valores de georreferencia tengan una sintaxis apropiada.",
                        "Revise que el separador de decimales sea un punto y no una coma.",
                        "Verifque que los rangos de latitud y longitud sean correctos.",
                    ],
                    terminal: entry
                },
                "danger"
            ); 

            return;
        };

        // Remuevo las claves de latitud y longitud del objeto de properties
        delete entry[this.latitude];
        delete entry[this.longitude];

        return {
            type: "Feature",
            properties: entry,
            geometry: {
                type: "Point",
                coordinates: [
                    longitude,
                    latitude
                ]
            }
        };
    };


    featureCollection = (features) => { 
        return {
            type: "FeatureCollection",
            features: features
        };
    }; 


    /**
     * Entradas JSON
     * @param {object} entries Entradas JSON 
     * @returns {object}
     */
    features = (entries) => {
        return entries.map(this.feature).filter(Boolean);
    };


    /**
     * Procesa y retorna el label del tooltip
     * 
     * @param {object} entry - Objeto con datos para reemplazar en el template
     * @returns {string} defaultLabel - Texto por defecto title.
     * @returns {string} Label procesado y listo para mostrar
     */
    _tooltipLabel = (entry, defaultLabel) => {
        if(!this.tooltip){
            return;
        }

        if(!this.isObject(entry) || this.isEmptyObject(entry)){
            this.logger.error(
                "[_tooltipLabel]",
                "El primer parámetro debe ser un objeto y no puede estar vacío"
            );
            return;
        }

        if( !this.isNumber(defaultLabel) && !this.isString(defaultLabel) ){
            this.logger.error(
                "[_tooltipLabel]",
                "El segundo parámetro solo puede ser una cadena de texto "
                + "o un número"
            );
            return;
        }

        if(this.isEmptyString(defaultLabel)){
            this.logger.error(
                "[_tooltipLabel]",
                "El segundo parametro no puede estar vacío"
            );
            return;
        }

        if (typeof this.tooltip_label === 'function') {
            try {
                const result = this.tooltip_label(self, entry);
                return result != null ? String(result) : '';
            } catch (error) {
                this.logger.warn(
                    'Error ejecutando función de tooltip:', 
                    error
                );
                return '';
            }
        }

        if( this.isString(this.tooltip_label) &&
            !this.isEmptyString( this.tooltip_label) ){
            return this.tpl(this.tooltip_label, entry, ["*"]);
        }

        return defaultLabel;
    };


    /**
     * El indice id_mixing ¿Está siendo usado?
     * @returns {boolean}
     */
    _isIdMixing = () => (Array.isArray(this.id_mixing) && 
            this.id_mixing.length > 0 || typeof this.id_mixing === 'function');


    /**
     * Array con valores a concatenar en el id.
     *
     * @summary Dependiendo de la opción que haya elegido el usario, retorna
     * una array de valors pasado por funcion o _array object_.
     * @param {object} entry Objeto con una entrada del geoJson
     * @returns {string|undefined} String con los valores concatenados o undefined.
     */
    _idMixing = entry => {
        if(!this._isIdMixing()){
            return;
        }

        if(
            !entry || typeof entry !== "object" || !entry.properties || 
            typeof entry.properties !== "object")
        {
            this.logger.warn("_idMixing: entry inválido o sin properties");
            return;
        }

        if(typeof this.id_mixing === "function"){
            try {
                const result = this.id_mixing(this, entry);
                if(!Array.isArray(result)){
                    this.logger.warn(
                        "_idMixing: la función debe retornar un array"
                    );
                    return;
                }
                return result.join('');
            } catch(error) {
                this.logger.error(
                    "_idMixing: error ejecutando función personalizada",
                    error
                );
                return;
            }
        }

        const values = this.id_mixing.map(val => {
            if(Object.prototype.hasOwnProperty.call(entry.properties, val)){
                const value = entry.properties[val];
                return (value !== null && value !== undefined) ? 
                        String(value) : '';
            }
            // Sanitizar el valor estático también
            return (val !== null && val !== undefined) ? String(val) : '';
        });

        return this._slugify(values.join("-"));
    }


    /**
     * Crea una entrada ID autonumerada si no posee una.
     * 
     * @summary Verifica si en las claves existe una posición asignada
     * a *id*. si no la tuviera genera una automáticamente. Por otro lado, 
     * si el usuario asoció una columna a la opción ID de la 
     * configuración, usa esa.
     * @param {object} entries
     * @return {object}
     */
    _setIdIfNotExists = (entries) => {
        if (!entries || !Array.isArray(entries.features)) {
            return entries;
        }

        const firstEntry = entries.features[0];
        const hasId = firstEntry?.properties.hasOwnProperty("id");


        const isIdMixingEnabled = this._isIdMixing();

        // Si no se configuró id_mixing y el json tiene id.
        if(!isIdMixingEnabled && hasId){
            return entries;
        }

        for (let i = 0; i < entries.features.length; i++) {
            const entry = entries?.features[i];
            if(!entry){
                continue;
            }

            const {properties} = entry;

            if (isIdMixingEnabled) {
                // Procesa la opción de id_mixing
                properties.id = this._idMixing(entry);
            } else {
                // Genera un ID automático
                const autoId = i + 1;
                const useTitle = properties[this.title] ?
                    this._slugify(properties[this.title]) : "";
                properties.id = [autoId, useTitle].filter(Boolean).join('-');
            }
        }

        return entries;
    };


    /**
     * Agrega el hash en la barra de url.
     * 
     * @param {string|integer} value
     * @return {undefined}
     */
    addHash = (value) => {
        if (this.isEmptyString(value)) {
            this.logger.error('Invalid value provided to update hash');
            return;
        }

        if (!this.hash || this.no_info) {
            return;
        }
        
        window.location.hash = `#${value}`;
    };


    /**
     * Obtiene una entrada por su id
     * 
     * @param {integer} id Id de Punto Digital
     * @return {object}
     */
    entry = (id) => {
        // Validar que id sea un número o string válido
        if(!this.isNumber(id) && !this.isString(id)){
            this.logger.error(
                "entry requiere un número o una cadena de texto.");
            return undefined;
        }

        // Si es string, validar que no esté vacío
        if(this.isString(id) && this.isEmptyString(id)){
            this.logger.error(
                "entry requiere un id no vacío.");
            return undefined;
        }

        return this.entries.find(e => {
            if(e?.properties && e.properties[this.id] === id && 
                e.properties?.["pm-interactive"] !== "n"){
                return true;
            }
            return false;
        });
    }


    /**
     * Busca entradas que coincidan con un término de búsqueda.
     *
     * @param {string} searchTerm - Término a buscar en las entradas.
     * @param {Array} [dataset] - Dataset opcional donde buscar. Si no se provee,
     *                            se usa this.geoJSON por defecto.
     * @returns {Array} Array de entradas que coinciden con el término de búsqueda.
     *                  Si el término está vacío, retorna el dataset completo.
     *
     * @description
     * Filtra las entradas del dataset buscando el término en los campos
     * especificados. La búsqueda es case-insensitive y normaliza caracteres
     * especiales y acentos.
     *
     * @example
     * // Buscar "Buenos Aires" en el dataset por defecto
     * const results = this.searchEntries("Buenos Aires");
     *
     * @example
     * // Buscar en un dataset personalizado
     * const results = this.searchEntries("hospital", customDataset);
     *
     * @see searchEntry
     */
    searchEntries = (searchTerm, dataset) => {
        const dataToSearch = dataset || this.geoJSON;

        if(this.isEmptyString(searchTerm)){
            this.logger.info("searchEntries", "Término vacío.");
            return dataToSearch;
        }

        // Término de búsqueda sanitizado
        // Sin acéntos o caracteres especiales.
        const sanitizedSearchTerm =
                replaceSpecialChars(searchTerm).toUpperCase();

        // Armo un array con los índices de búsqueda
        const searchFields = new Set([...[this.title], ...this.search_fields]);

        const entries = dataToSearch.filter(entry => {
            return this.searchEntry(
                sanitizedSearchTerm,
                entry.properties,
                searchFields
            );
        })

        return entries;
    };


    /**
     * Busca un término en una entrada
     * 
     * @param {string} searchTerm Término a buscar
     * @param {object} entry Entrada de datos
     * @see searchEntries()
     * @returns {object|null}
     */
    searchEntry = (sanitizedSearchTerm, entry, searchFields=[]) => {
        if (!sanitizedSearchTerm) {
            return entry;
        }

        if(searchFields.length < 1){
            return entry;
        }

        const result = [...searchFields].some(function(key){
            if (!entry.hasOwnProperty(key)) {
                return false;
            }

            const field = replaceSpecialChars(entry[key])
                    .toString()
                    .toUpperCase();
            return field.includes(sanitizedSearchTerm);
        });

        return result ? entry : false;
    };


    /**
     * Quita la definición a un selector.
     * 
     * @param {string} selector Selector a quitarle la definición.
     * @example
     * // returns foo
     * _selectorName(".foo")
     * @example
     * // returns foo
     * _selectorName("#foo")
     * @return {string} Nombre del selector sin caracter de tipo.
     */
    _selectorName = (selector) => {
        return selector.replace(/^(\.|\#)/, "");
    };


    /**
     * Acomoda la pantalla ubicando el mapa en el borde superior del
     * navegador.
     */
    scrollCenter = () => {
        const pos = document.getElementById(this.map_selector);
        const rect = pos.getBoundingClientRect();
        const pos_center_horizontal = (pos.offsetLeft + pos.offsetWidth) / 2;
        const pos_center_vertical =  rect.top + window.scrollY;
        
        window.scrollTo({
            top: pos_center_vertical,
            left: pos_center_horizontal,
            behavior: "smooth"
        });
    };


    /**
     * Limpia el contenido.
     * @return {undefined}
     */
    _clearContent = () => document
        .querySelector(`.js-content${this.scope_sufix}`).innerHTML = "";


    /**
     * Abre o cierra el slider.
     * 
     */
    toggleSlider = () => { 
        if(this.no_info){
            return;
        }
        document
            .querySelectorAll(`.js-slider${this.scope_sufix}`)
            .forEach(e => {
                e.classList.toggle(`${this.slider_selector}--in`);
                e.style.display = (this.isSliderOpen() ? "block" : "none");  
                e.setAttribute("aria-modal", (this.isSliderOpen() ? true : false));  

            });
    };


    /**
     * Hace foco en un feature.
     * @accesibility
     * @param {integer} id Id de la entrada
     * @return {undefined}
     */
    _focusOnFeature = (id) => {
        this.map.eachLayer(e => {
            if(e?.options?.id != id){
                return;
            }
            if(e?._path){
                e._path.focus();
            } else if (e?._icon){
                e._icon.focus();
            }
        });
    };


    /**
     * Ejecuta `toggleSlider()` en el onclick
     * @return {undefined} 
     */
    _clickToggleSlider = () => document
        .querySelectorAll(`.js-close-slider${this.scope_sufix}`)
        .forEach(e => e.addEventListener("click", (event) => {
            this._clearContent();
            this.toggleSlider();
            this._focusOnFeature(e.dataset.entryId);
        }
    ));


    /**
     * Estado del slider.
     * 
     * @return {boolean} `true` si esta abierto, `false` si esta cerrado.
     */
    isSliderOpen = () => {
        const qry = document.querySelectorAll(`.js-slider${this.scope_sufix}`);
        return Array
            .from(qry)
            .some(e => e.classList.contains(`${this.slider_selector}--in`));
    };


    /**
     * Imprime la información en el slider.
     * 
     * @param {object} data feature
     * @return {string} HTML del contenido del slider.
     */
    setContent = (data) => {
        if(this.no_info){
            return;
        }
        
        this._focusOnSlider();

        if(!this.isSliderOpen()){
            this.toggleSlider();
        }
        const html = (typeof this.template == "function") ? 
            this.template(this, data) : this.defaultTemplate(this, data);

        document
            .querySelectorAll(this.content_selector)
            .forEach(e => {
                e.innerHTML = html;
                e.scrollTo({
                    top: 0,
                    left: 0,
                    behavior: "auto"
                }); 
            });
        document
            .querySelectorAll(`#slider${this.scope_sufix}`)
            .forEach(e => {
                e.setAttribute("aria-label", data[this.title]);
            });
        document
            .querySelectorAll(`.js-close-slider${this.scope_sufix}`)
            .forEach(e => {
                e.dataset.entryId = data[this.id];
            });

        const entry = this.entry(data[this.id]);

        if(entry?.geometry?.coordinates){
            const [latitude, longitude] = entry.geometry.coordinates;
            this._openOnMaps(longitude, latitude);
        } else {
            this.logger.warn(
                `No se pudo obtener las coordenadas para el id "${data[this.id]}".`);
        }
    };


    /**
     * Foco en marker activo
     * 
     * @summary Hace foco en el slider cuando se hace *click* o 
     * *keypress* sobre un marker. La idea es que un usuario con lector 
     * de pantalla mueva el foto a la información.
     */
    _focusOnSlider = () => {
        if(this.no_info){
            return;
        }

        const animationSelector = `.js-slider${this.scope_sufix}`;
        const sliderElement = document.querySelector(animationSelector);

        if (!sliderElement) {
            return;
        }

        if(this.isSliderOpen()){
            sliderElement.focus();
            return;
        }

        sliderElement.addEventListener("animationend", (event) => {
            if (event.animationName === "open") {
                // pach para detectar el movimiento de <details>
                // @TODO enontrar un método distinto
                return;
            }
            sliderElement.focus();
        }, { once: true });
    };


    /**
     * Compila los headers
     * 
     * @summary Compila los headers pasados en el key `headers` con
     * aquellos incorporados en el key `mixing`.
     * @param {object} headers Encabezados para las entradas. 
     * @returns {object} Encabezados con la incoporación de los asignados
     * en los mixings.
     */
    setHeaders = (headers) => {

        const mixing = this.template_structure?.mixing ?? [];

        const additionalHeaders = mixing.reduce((accumulator, item) => {
            const key = item.key;

            if (key) {
                accumulator[key] = item.header ?? "";
            }
            return accumulator;
        }, {});

        return { ...headers, ...additionalHeaders };
    };


    /**
     * Mapea los headers.
     * 
     * @return {string} key Key del item.
     */
    header = (key, output=false) => {
        if(this.isEmptyString(key)){
            this.logger.error("header() debe recibir una clave");
            return;
        }
        const headerToUse = (this.headers.hasOwnProperty(key) ? 
                this.headers[key] : key);

        if(output === "upper"){
            return headerToUse.toUpperCase();
        } else if( output === "lower"){
            return headerToUse.toLowerCase();
        }

        return headerToUse;
    };


    /**
     * Crea el bloque html para el slider.
     */
    _renderSlider = () => {
        // 1. Validación
        if (!this.render_slider || this.content_outside || this.no_info) {
            return;
        }

        document
            .querySelectorAll(`.js-slider${this.scope_sufix}`)
            .forEach(e => e.remove());

        // Backdrop
        const backdrop = document.createElement("div");
        backdrop.className = "pm-backdrop";
        
        // Contenedor principal del slider
        const container = document.createElement("dialog");
        container.id = `slider${this.scope_sufix}`;
        container.classList.add(
            "pm-container",
            "pm-slider",
            `js-slider${this.scope_sufix}`
        );
        container.style.display = "none";
        container.setAttribute("aria-modal", false);
        container.ariaLabel = this._t("panel_aria_label");

        // Icono para el botón 
        const icon = document.createElement("i");
        icon.classList.add("pmi", "pmi-close");
        icon.ariaHidden = "true";
        
        // Botón para cerrar el slider
        const closeButton = document.createElement("button");
        closeButton.classList.add(
            "btn",
            "pm-btn-xs",
            "btn-secondary",
            "pm-btn-close", 
            `js-close-slider${this.scope_sufix}`
        );
        closeButton.title = this._t("close_panel");
        closeButton.ariaLabel = this._t("close_aria_panel");

        // Enlace anchor.
        const anchorOptions = {
            attributes: {tabIndex: 0},
            id: `js-anchor-slider${this.scope_sufix}`,
            css: ['pm-visually-hidden']
        };
        const anchor = this.addAnchorElement(anchorOptions);

        // Contenedor del contenido
        const contentContainer = document.createElement("article");
        contentContainer.classList.add("pm-content-container");
        contentContainer.tabIndex = -1;  
        contentContainer.setAttribute("autofocus", "autofocus");
        
        // Contenido
        const content = document.createElement("div");
        content.classList.add(
            "pm-content", 
            `js-content${this.scope_sufix}`
        );

        const footer = document.createElement("footer");
        footer.classList.add(
            "pm-footer", 
            `js-footer${this.scope_sufix}`
        );

        // 4. Append
        contentContainer.appendChild(content);
        contentContainer.appendChild(footer);

        closeButton.appendChild(icon);
        container.appendChild(closeButton);
        // container.appendChild(anchor);
        container.appendChild(contentContainer);

        // 5. Inserción en el DOM
        const ponchoMapElement = document.querySelector(
            `${this.scope_selector}.poncho-map`
        );
        if(ponchoMapElement){
            ponchoMapElement.appendChild(backdrop);
            ponchoMapElement.appendChild(container);
            this._sliderElement = container;
        }
    };


    _removeTooltips = () => {
        let _this = this;
        this.map.eachLayer(function(layer) {
            if(layer.options.pane === "tooltipPane") {
                layer.removeFrom(_this.map);
            }
        });
    }


    /**
     * Proyecta el slider y hace zoom en el marker.
     */
    _showSlider = layer => {
        this._removeTooltips();

        if(layer.hasOwnProperty("_latlng")){
            this.map.setView(layer._latlng, this.map_anchor_zoom);
        } else if(this.fit_bounds_onevent) {
            this.map.fitBounds(layer.getBounds().pad(0.005));
        }
        layer.fireEvent("click");
    };


    /**
     * Proyecta el popUp y hace zoom en el marker.
     */
    _showPopup = (layer) => {
        if(layer.hasOwnProperty("_latlng")){
            this.markers.zoomToShowLayer(layer, () => {
                layer.openPopup();
            });
        } else {
            this.map.fitBounds(layer.getBounds().pad(0.005));
            layer.openPopup();
        }
    };


    /**
     * Borra el hash de la url
     * @returns {void}
     */
    removeHash = () => history.replaceState(null, null, ' ');


    /**
     * Si la URL tiene un valor por _hash_ lo obtiene considerandolo su id.
     * @returns {void}
     */
    hasHash = () => {
        let id = window.location.hash.replace("#", "");
        return id || false;
    };


    /**
     * Obtiene un hash, hace zoom sobre el marker y abre su popUp o 
     * el slider.
     */
    gotoHashedEntry = () => {
        let id = this.hasHash();
        if(!id){
            return;
        }
        this.gotoEntry(id);
    };


    /**
     * Muestra un marker
     *
     * @param {string|integer} id Valor identificador del marker.
     * @param {boolean} forceVisible Si es true, hace pan/zoom al marker aunque no esté visible en el mapa.
     * @returns {undefined}
     */
    gotoEntry = (id, forceVisible = false, addIfNotExists = false) => {
        const entry = this.entry(id);
        let found = false;
        const setAction = (layer, id, entry, forceVisible) => {

            if(!layer.options.hasOwnProperty("id")){
                return;
            }

            if(layer.options.id == id){
                found = true;
                this._setSelectedMarker(id, layer);

                if(this.hash){
                    this.addHash(id);
                }

                // Si forceVisible es true, navega al marker
                if(forceVisible && layer.hasOwnProperty("_latlng")){
                    this.map.setView(layer._latlng, this.map_anchor_zoom);
                } else if(forceVisible && layer.getBounds){
                    this.map.fitBounds(layer.getBounds().pad(0.005));
                }

                if(this.slider){
                    this._showSlider(layer, entry);
                } else {
                    this._showPopup(layer);
                }

                return;
            }
        };

        this.markers.eachLayer(layer => setAction(layer, id, entry, forceVisible));
        this.map.eachLayer(layer => {
            if(layer.hasOwnProperty("feature") &&
                layer.feature.geometry.type != "Point"){
                setAction(layer, id, entry, forceVisible);
            }
        });

        // Si no se encontró el marcador y se debe agregar, hacerlo una sola vez
        // después de revisar todos los layers, evitando recursión y ejecución múltiple
        if(!found && addIfNotExists){
            const foundEntry = this.entries.find(f => f.properties[this.id] == id);

            if(!foundEntry){
                return;
            }

            // this.markersMap([this.entry(id)]);
            this.markersMap([foundEntry]);

            this._renderSlider();
            this._clickeableFeatures();
            this._clickeableMarkers();
            this._clickToggleSlider();
            this._listeners();

            // Buscar el layer recién agregado y mostrarlo directamente
            // sin llamada recursiva que podría causar loops infinitos
            const newLayer = Array.from(this.markers.getLayers()).find(
                layer => layer.options && layer.options.id == id
            );

            if(newLayer){
                this._setSelectedMarker(id, newLayer);

                if(this.hash){
                    this.addHash(id);
                }

                if(forceVisible && newLayer.hasOwnProperty("_latlng")){
                    this.map.setView(newLayer._latlng, this.map_anchor_zoom);
                } else if(forceVisible && newLayer.getBounds){
                    this.map.fitBounds(newLayer.getBounds().pad(0.005));
                }

                if(this.slider){
                    this._showSlider(newLayer, entry);
                } else {
                    this._showPopup(newLayer);
                }
            }
        }
    };


    /**
     * Calcula el desplazamiento horizontal necesario para que el marker
     * no quede oculto detrás del slider.
     * @param {object} event - Evento del marker (click/hover)
     * @returns {number} Píxeles a desplazar (0 si no es necesario)
     */
    _calcPanOffset = (event) => {
        if (!this._sliderElement) {
            return 0;
        }
        const SLIDER_WIDTH = this._sliderElement.offsetWidth;
        const SLIDER_MARGIN = 15;
        const MARKER_BUFFER_ZONE = 80;
        const sliderOccupiedWidth = SLIDER_WIDTH + SLIDER_MARGIN;
        const sliderOverlapZone = SLIDER_WIDTH + SLIDER_MARGIN 
                + (MARKER_BUFFER_ZONE / 2);

        const mapWidth = this._mapWidth();
        if (mapWidth < this.media_breakpoint.sm) {
            return 0;
        }

        const latlng = event.latlng
            || (event.target?.getLatLng && event.target.getLatLng());

        if(!latlng){
            this.logger.warn(
                "_calcPanOffset", 
                "No se puede acceder a latlng"
            );
            return 0; 
        }

        const { x: markerX } = this.map.latLngToContainerPoint( latlng );
        const visibleZone = mapWidth - sliderOverlapZone;

        if (markerX > visibleZone) {
            return Math.round(markerX - (mapWidth - sliderOccupiedWidth) 
                    + MARKER_BUFFER_ZONE);
        }

        return 0;
    }


    /**
     * Asigna un evento en el onclick a un layer.
     * @todo Buscar un método más eficiente para lograr esto sin tener
     * que evaluar el tipo de objeto geoJSON.
     * @param {object} layer 
     */
    _setClickeable = (layer) => {
        layer.on("click keypress", (event) => {
            // Borro la clase activa de los markers.
            document
                .querySelectorAll(".marker--active")
                .forEach(ele => ele.classList.remove("marker--active"));

            // Le agrego la clase activa al marker.         
            const targetElement = (event.sourceTarget._icon || 
                    event.sourceTarget._path);
            
            if (targetElement) {
                targetElement.classList.add('marker--active');
            }

            // Busco el contenido correspondiente para actualizar.
            const content = this.entries.find(
                (entry) => entry?.properties?.[this.id] === layer.options.id
            );

            if (content) {
                this.setContent(content.properties);
            }

            // Mueje el marker segun la posicíon
            const panOffset = this._calcPanOffset(event);
            if (panOffset && this.pan_by) {
                event.target._map.panBy(
                    [panOffset, 0],
                    {
                        animate: true,
                        duration: .5, 
                        easeLinearity: 0.25
                    }
                );
            }
        });
    };



    /**
     * Es un feature 
     * @param {object} layer Objeto Feature GeoJSON. 
     * @returns {boolean}
     */
    isFeature = layer => {
        if(!layer.hasOwnProperty("feature")){
            return false;
        }
        return true;
    };


    /**
     * Setea los features para ejecutarse en un evento onlick
     */
    _clickeableFeatures = () => {
        if(!this.reset_zoom){
            return;
        }
        this.map.eachLayer(layer => {
            if(!this.isFeature(layer) || 
                layer.feature.geometry.type == "Point" ||
                layer.feature.geometry.type == "MultiPoint"){
                return;
            } else if(layer?.feature?.properties["pm-interactive"] == "n"){
                return;
            }
            this._setClickeable(layer);
        });
    };


    /**
     * Setea los markers para ejecutarse en un evento onlick
     */
    _clickeableMarkers = () => {
        if(this.no_info){
            return;
        }
        this.markers.eachLayer(this._setClickeable)
    };


    /**
     * Setea los markers para ejecutarse en un evento onlick
     */   
    _urlHash = () => {
        if(!this.hash){
            return;
        }

        const setHash = (layer) => {
            layer.on("keypress click", () => {
                this.addHash(layer.options.id);
            });
        }
        this.markers.eachLayer(setHash);
        this.map.eachLayer(layer => {
            if(!layer.hasOwnProperty("feature") || 
                layer.feature.geometry.type == "Point" ||
                layer.feature.geometry.type == "MultiPoint"){
                return;
            }
            setHash(layer);
        });
    };


    /**
     * Remueve un elemento de una lista.
     * @param {object} list Array de elementos
     * @param {string} key Elemento a remover 
     */
    removeListElement = (list, key) => {
        const index = list.indexOf(key);
        if(index > -1){
            list.splice(index,1);
        }
        return list;
    };


    /**
     * Titulo para el default template
     * 
     * @summary El título puede tener un formato por defecto, tomando el
     * índice de la entrada seleccionada a tal fin en `this.title`, cuya
     * asignación es general y se utiliza para otras propiedades como:
     * texto alterantivo de los markers o title de un marker.
     * 
     * También se puede especificar un title particular en la entrada
     * `template_structure.title`, ésta opción se ofrece como una 
     * alternativa que puede estar dada por el formato en el texto u
     * otras características consideradas por el editor. 
     * 
     * Por último puede recibir de: this.template_header, una función
     * que retorne un html en formato string. Es importante tener en cuenta
     * que el uso de markdown y la insersión directa de html puedo producir
     * una vulnerabilidad XSS, tenga a bien asignar cuidadosamente el 
     * uso de estas opciones. 
     * 
     * @see https://showdownjs.com/docs/xss/#strip-html-tags-is-not-enough
     * @param {object} row Entrada 
     */
    _templateTitle = (row) => {
        if(!row.hasOwnProperty(this.title)){
            return false;
        }
        const structure = this.template_structure;
        const structure_title = (structure.hasOwnProperty("title") ? 
            structure.title : false);
        const optons_title = (this.title ? this.title : false);
        
        // si intencionalmente no se quiere usar el titulo y se 
        // agrega la opción `false` en `template_structure.title`. 
        if(structure.hasOwnProperty("title") && 
            typeof structure.title == "boolean"){
            return false;
        } 

        // Si los dos son false, retorno false
        else if(!structure_title && !optons_title){
            return false;
        }

        // Defino el title que voy a usar.
        // template_structure.title tiene precedencia
        const use_title = (structure_title ? structure_title : optons_title);
        let title;

        if(structure?.header){
            let headerContent = structure.header;

            if(typeof structure.header === "function"){
                headerContent = structure.header(this, row);
            }

            if(
                !this.isString(headerContent) || 
                this.isEmptyString(headerContent))
            {
                this.logger.warn(
                    "template_Structure['header'] debe ser una "
                    + "cadena de texto no vacía");
                return;
            }

            const cleanedHeaderToTpl = this.tpl(headerContent, row);
            const wrapper = document.createElement("div");

            if(this.template_innerhtml){
                wrapper.innerHTML = secureHTML(
                    cleanedHeaderToTpl, this.allowed_tags
                );
            } else {
                wrapper.innerHTML = this._mdToHtml(cleanedHeaderToTpl);
            }
            
            title = wrapper;

        } else {
            title = document.createElement("h2");
            title.classList.add(...structure.title_classlist);
            title.textContent = row[use_title];
        }


        const header = document.createElement("header");
        header.className = "pm-header";
        header.appendChild(title);

        return header;
    };


    /**
     * Listado de keys para mostrar en una entrada del default template.
     * 
     * @summary Si el usuario configuró los valores en 
     * `template_structure.values` o `template_structure.exclude` se obtiene
     * el listado de índices, consideranto `values` con presedencia ante
     * `exclude` y retorna el objeto que se utilizará en `defaultTemplate()`.
     * @param {object} row Entrada de datos.
     * @return {object} Listado de índices seleccionados de la entrada.
     */
    _templateList = (row) => {
        // 1. Validar y usar 'values' si están definidos
        if (this.template_structure?.values?.length) {
            return this.template_structure.values;
        }

        // 2. Si no hay 'values', obtener todas las claves de 'row'
        let list = Object.keys(row);

        // 3. Si hay 'exclude', eliminar las claves de la lista
        if (this.template_structure?.exclude?.length) {
            const excludedKeys = new Set(this.template_structure.exclude);
            list = list.filter(key => !excludedKeys.has(key));
        }

        return list;
    };

    
    /**
     * Convierte un texto a MarkDwon usando la librería showdown.
     * 
     * @summary Pregunta si está incluida la librería showdown. Si está
     * la usa y convierte el string, caso contrario retorna la entrada
     * sin procesar.
     * @param {string} text Texto a convertir 
     * @returns {string}
     * @see https://showdownjs.com/
     */
    _mdToHtml = (text) => {
        if (!this.template_markdown || !this._markdownEnable()) {
            return text;
        }

        const converter = new showdown.Converter(this.markdown_options);
        return converter.makeHtml( String(text).trim() );
    };


    /**
     * Showdown habilitado.
     * 
     * Verifica si la librería _showdown_ está disponible.
     * @returns {boolean}
     */
    _markdownEnable = () => {
        if(typeof showdown !== "undefined" && 
            showdown.hasOwnProperty("Converter")){
                return true;
        }
        return false;
    } 


    /**
     * Calcula el modo de visibilidad de cada encabezado del slider.
     *
     * @summary Reúne en un `Map` la visibilidad de cada key de
     * `template_structure.header_visibility` y las keys de
     * `template_structure.mixing` con `hide_header: true`, que siempre
     * quedan como `"hidden"`. Las claves de `header_visibility` con un valor
     * fuera de `"hidden"`, `"sr-only"` o `"visible"` (o que no sean strings)
     * se descartan y muestran una alerta de advertencia. Las keys vacías se
     * ignoran. Las keys no listadas no aparecen en el
     * `Map`; se asumen `"visible"`.
     *
     * Modos:
     * - `"hidden"`: no se ve ni se lee (`display: none`).
     * - `"sr-only"`: solo lo leen los lectores de pantalla.
     * - `"visible"`: comportamiento normal.
     *
     * @example
     * // template_structure
     * {
     *     header_visibility: {
     *         "areas": "hidden",     // No se ve ni se lee
     *         "tipo_obra": "sr-only", // Solo lectores de pantalla
     *         "distrito": "visible"   // Comportamiento normal
     *     },
     *     mixing: [
     *         { key: "barrio", hide_header: true } // → "hidden"
     *     ]
     * }
     * // Resultado: Map { "areas" => "hidden", "tipo_obra" => "sr-only",
     * //                  "distrito" => "visible", "barrio" => "hidden" }
     *
     * @returns {Map<string, ("hidden"|"sr-only"|"visible")>} Mapa de
     * key → modo de visibilidad. Se asigna a `this.headersVisibility`.
     */
    _getHeadersVisibility = () => {
        const validVisibilityValues = ["hidden", "sr-only", "visible"];
        const { 
            header_visibility: headerVisibility, 
            mixing 
        } = this.template_structure ?? {};

        const keysVisibility = new Map;

        const _showAlert = (key, keyValue) => {
            this.showAlert(
                {
                    title: "Valor inválido",
                    messages: [
                        "El valor de la clave «" + key 
                        + "» en <code>template_structure."
                        + "header_visibility</code> debe ser uno "
                        + "de los siguientes: " 
                        + validVisibilityValues.join(", ")
                    ],
                    terminal: `{'${key}': '${keyValue}'}`
                },
                "danger"
            );
        }

        if(Array.isArray(mixing)){
            for(const mix of mixing){
                if(!mix.hasOwnProperty("header_visibility")){
                    continue;
                } 
                if(validVisibilityValues.includes(mix?.header_visibility)){
                    keysVisibility.set(mix.key, mix.header_visibility);
                } else {
                    _showAlert(mix.key, mix.header_visibility);
                }
            }
        }

        // Tiene precedencia sobre claves definidas en mixing
        if(
            this.isObject(headerVisibility) && 
            !this.isEmptyObject(headerVisibility)
        ){
            
            for(let key of Object.keys(headerVisibility)){
                if(key.trim() === ""){
                    continue;
                }

                if(keysVisibility.has(key)){
                    this.showAlert(
                        {
                            title: "Clave duplicada",
                            messages: [
                                "La clave «" + key 
                                + "» está definida en "
                                + "<code>template_structure."
                                + "header_visibility</code> "
                                + "y en <code>template_structure.mixing</code>"
                            ],
                            terminal: `{'${key}'}`
                        },
                        "warning"
                    );
                }

                const rawValue = headerVisibility[key];
                const keyValue = (typeof rawValue === "string" ? 
                        rawValue.trim() : rawValue);
                const isValidKey = validVisibilityValues.includes(keyValue);
                if(isValidKey){
                    keysVisibility.set(key, keyValue);
                } else {
                    _showAlert(key, keyValue);
                }
            }
            
        }

        return keysVisibility;
    }


    /**
     * Si el usuario usó la opción mixing reformulamos la entrada.
     * 
     * @summary La opción mixing, permite concatenar el valor de los
     * índices de la entrada asignados en el índice 
     * `template_structure.mixing.values`, utilizando como separador una
     * cadena de texto asignada en el índice 
     * `template_structure.mixing.separator`
     * @param {object} row Entrada del json 
     * @returns {object}
     */
    _templateMixing = (row) => {
        if(this.template_structure.hasOwnProperty("mixing") && 
            this.template_structure.mixing.length > 0){
                const mixing = this.template_structure.mixing;

                let customRow = {}; 
                mixing.forEach(element => {
                    const {values, separator = ", ", key, template} = element;
                    
                    if(typeof key === "undefined"){
                        this.showAlert({
                                title: "Mixing requiere un valor en " 
                                    + "el atributo «key».",
                                terminal: element
                            },
                            "warning"
                        );
                        return;
                    }

                    if(this.isString(template) && !this.isEmptyString(template)){
                        customRow[key] = this.tpl(template, row);

                    } else if(Array.isArray(values) && values.length > 0) {
                        customRow[key] = values
                            .map(i => {
                                return row.hasOwnProperty(i) ? row[i] : '';
                            })
                            .filter(Boolean)
                            .join(separator);
                    }

                });
                return Object.assign({}, row, customRow);
        }
        return row;
    };


    /**
     * Evalúa y procesa un elemento según su tipo. Si el elemento es una función,
     * la ejecuta pasando el contexto actual, la entrada y el valor. Si no es una
     * función, devuelve el elemento tal como está.
     *
     * @param {object|function} ele - Elemento a procesar. Puede ser un objeto o una función.
     * @param {object} [entry=false] - Objeto de entrada que se pasará a la función si `ele` es una función.
     * @param {*} [value=false] - Valor adicional que se pasará a la función si `ele` es una función.
     * @returns {*} Si `ele` es una función, retorna el resultado de su ejecución.
     *              De lo contrario, retorna `ele` sin modificaciones.
     */
    _resolveValue = (ele, entry=false, value=false) => {
        if(typeof(ele) === "function"){
            return ele(this, entry, value);
        }
        return ele;
    };


    /**
     * Retorna un listado de selectores css.
     * 
     * @param {string|array} value 
     * @example _setClassList(["agustin, ,,, bouillet amor,", "olivia",'##.', ".#emilia"])
     * //[ "agustin", "bouillet", "amor", "olivia", "emilia" ]
     * @returns {array|undefined}
     */
    _setClassList = (value) => {
        // Regex. 
        // Admite errores como agregar:`,`, `.`, `#` y `[space]`.
        const spliter = str => String(str).split(/\s|\,|\#|\./).filter(Boolean);
        
        if (this.isString(value)) {
            return spliter(value);
        } else if(Array.isArray(value) && value.length > 0 ){
            return value.flatMap(m => spliter(m));
        }
        return [];
    }


    /**
     * Imprime una volanta en la estructura por defecto.
     * 
     * @returns {object|boolean} Elemento html <p> o false si no 
     * fué configurado.
     */
    _lead  = (entry) => {
        if(!this.template_structure.hasOwnProperty("lead")){
            return;
        } else if(!this.template_structure.lead.hasOwnProperty("key")){
            this.showAlert(
                {
                    title: "Lead requiere la clave «key»",
                    messages: [
                        "En la sección de configuraciones verifique que, "
                        + "dentro de <code>template_structure</code>, la "
                        + "entrada <code>lead</code> contenga la clave "
                        + "<code>key</code>.",
                        "Compruebe que la clave esté escrita de forma "
                        + "correcta y que no haya espacios o caracteres "
                        + "inválidos."
                    ],
                    terminal: this.template_structure.lead
                },
                "warning"
            );
            return;
        }

        const {
            key, 
            css="small", 
            style=false
        } = this.template_structure.lead;

        if(!entry.hasOwnProperty(key)){
            return;
        }

        const p = document.createElement("p");
        p.textContent = entry[key];
        // Style definitions
        const setStyle = this._resolveValue(style, entry);

        if(setStyle){
            this._setStyle(p, setStyle);
        }
        // CSS Class
        const setClasslist = this._setClassList(this._resolveValue(css, entry));
        if(setClasslist){
            p.classList.add(...setClasslist);
        }
        return p;
    }; 


    /**
     * Ícono para el término
     * 
     * @param {object} entry Entrada de datos. 
     * @param {string} key Key del header. 
     * @returns {object|boolean} Si existe el key retorna un objeto 
     * element de otro modo un boolean `false`.
     */
    _termIcon = (entry, key) => {
        const item = this.header_icons.find(e => e.key === key);

        if(item){
            const {css=false, style=false, html=false} = item;
            const setHtml = this._resolveValue(html, entry, key);
            const setStyle = this._resolveValue(style, entry, key);
            const setClasslist = this._setClassList(
                this._resolveValue(css, entry, key));

            if(Array.isArray(setClasslist) && setClasslist.length > 0){
                const icon = document.createElement("i");
                icon.setAttribute("aria-hidden","true");
                icon.classList.add(...setClasslist);

                if(setStyle){
                    this._setStyle(icon, setStyle);
                }
                return icon;

            } else if (setHtml){
                const ic = document.createElement("template");
                ic.innerHTML = secureHTML(setHtml, this.allowed_tags);
                return ic.content;
            }
        }
        return false;
    };


    /**
     * Template por defecto
     * 
     * Arma un listado de datos usando la clave y el valor del objeto
     * pasado cómo argumento. 
     * @param {object} row Entrada para dibujar un marker.
     */  
    defaultTemplate = (self, row) => {

        row = this._templateMixing(row);
        const {template_structure:structure} = this;


        const tpl_list = this._templateList(row);
        const tpl_title = this._templateTitle(row);

        const container = document.createElement("div");
        container.classList.add(... structure.container_classlist);

        const definitions = document.createElement(structure.definition_list_tag);
        definitions.classList.add(...structure.definition_list_classlist);
        definitions.style.fontSize = "1rem";

        for(const key of tpl_list){
            // excluyo los items vacíos.
            if(!row.hasOwnProperty(key) || !row[key]){
                continue;
            }

            // Defino la etiqueta del término
            const term = document.createElement(structure.term_tag);

            // -- Si la clave usa iconos agrego el helper css
            if(this.header_icons.find(({key:k}) => k === key)){
                term.classList.add("pm-term-icon-helper");
            }
            // -- Agrego los estilos asignados por el usuario.
            term.classList.add(...structure.term_classlist);

            // -- Agrego el icono antes del texto.
            const header_icon = this._termIcon(row, key);
            if(header_icon){
                term.appendChild(header_icon);
                term.insertAdjacentText("beforeend", " ");
            }
            term.insertAdjacentText("beforeend", this.header(key));
            
            // Deino la etiqueta para la definición.
            const definition = document.createElement(structure.definition_tag);
            definition.classList.add(...structure.definition_classlist);

            if(this.template_markdown){
                const securedMd = secureHTML(row[key], ["*"]);
                const mdContent = this._mdToHtml(this.tpl(securedMd, row));
                definition.innerHTML = mdContent;
            } else if(this.template_innerhtml){
                const securedContent = secureHTML(row[key], this.allowed_tags);
                definition.innerHTML = this.tpl(securedContent, row);
            } else {
                definition.textContent = row[key];
            }

            this.headersVisibility.keys().forEach(hiddenKey => {
                if(hiddenKey === key){
                    const visibility = this.headersVisibility.get(hiddenKey);
                    if(visibility === "hidden"){
                        term.style.display = "none";
                    } else if(visibility === "sr-only"){
                        term.classList.add("pm-visually-hidden");
                    }
                }
            });

            if(this.header(key) != ""){
                definitions.appendChild(term);
            }

            definitions.appendChild(definition);
        };

        const tpl_lead = this._lead(row);
        if(tpl_lead){
            tpl_title.prepend(tpl_lead);
        }

        if(tpl_title){
            container.appendChild(tpl_title);
        }

        container.appendChild(definitions);
        return container.outerHTML;
    };


    /**
     * Determina el tipo de marker_color configurado.
     * @returns {string} Tipo de marker_color: 'none', 'string' o 'function'
     */
    _getMarkerColorType = () => {
        if (!this.marker_color || typeof this.marker_color === "boolean") {
            return 'none';
        }
        if (typeof this.marker_color === 'string') {
            return 'string';
        }
        if (typeof this.marker_color === 'function') {
            return 'function';
        }
        return 'none';
    };


    /**
     * Icono con color Poncho.
     *
     * @summary Retorna un marker SVG con color poncho. Por defecto se
     * utiliza el azul (primary), pero se puede cambiar el clor usando
     * el parámetro «color». Los colores están limitados a los cargados
     * en Drupal. Implementa caché para evitar crear iconos duplicados.
     * @param {string} color Nombre del color según poncho colores.
     * @see https://leafletjs.com/examples/custom-icons/
     * @returns {object}
     */
    icon = (color="azul") => {
        // Verificar si el icono ya está en caché
        if (this._icon_cache.has(color)) {
            return this._icon_cache.get(color);
        }

        // Crear nuevo icono
        const newIcon = new L.icon({
            iconUrl: `https://www.argentina.gob.ar/sites/default/files/`
                    + `marcador-${color}.svg`,
            iconSize: [29, 40],
            iconAnchor: [14, 40],
            popupAnchor: [0, -37]
        });

        // Guardar en caché
        this._icon_cache.set(color, newIcon);
        return newIcon;
    };


    /**
     * Resetea el mapa a su punto inicial por defecto.
     */
    resetView = () => this.map.setView(this.map_view, this.map_zoom);


    /**
     * Hace zoom hasta los límites de los markers
     * @param {number} [userPadding] - Padding opcional para retrocompatibilidad
     * @return {boolean} true si se ajustó, false si no
     */
    fitBounds = (userPadding) => {
        let options = (this.isObject(this.fit_bounds_options) ? 
                this.fit_bounds_options : {});

        // si se pasa un número, se usa como padding
        if (typeof userPadding === "number") {
            options.padding = userPadding;
        }

        let {
            padding = 0.005,
            maxZoom = 22,
            animate = true,
            duration = 0.25
        } = options;

        try {
            if (!this.geojson) {
                this.logger.warn(
                    "fitBounds", 
                    "No hay geojson disponible"
                );
                return false;
            }

            const bounds = this.geojson.getBounds();

            if (!bounds.isValid()) {
                this.logger.warn(
                    "fitBounds", 
                    "No hay bounds válidos para ajustar"
                );
                return false;
            }

            if (this.map_layers_default === "satelital" && maxZoom > 17) {
                maxZoom = 17;
            }

            this.map.fitBounds(bounds.pad(padding), {
                maxZoom,
                animate,
                duration
            });

            return true;
        } catch (error) {
            this.logger.error("fitBounds", error);
            return false;
        }
    };


    /**
     * Agrega un botón entre zoom-in y zoom-out para volver a la vista
     * original. 
     */
    _resetViewButton = () => {
        if(!this.reset_zoom){
            return;
        }

        document
            .querySelectorAll(`.js-reset-view${this.scope_sufix}`)
            .forEach(e => e.remove());
        
        document
            .querySelectorAll(`${this.scope_selector} .leaflet-control-zoom-in`)
            .forEach(ele => {

            const icon = document.createElement("i");
            icon.classList.add("pmi", "pmi-expand");
            icon.ariaHidden = "true";

            const buttonOptions = {
                link: "#",
                title: this._t("map_full_view"),
                attributes: {role: "button", tabIndex: 0},
                aria_label: this._t("map_full_view"),
                css: [
                    `js-reset-view${this.scope_sufix}`, 
                    "leaflet-control-zoom-reset"]
            };
            const button = this.addAnchorElement(buttonOptions);

            button.appendChild(icon);
            ele.after(button);
        });
    };


    /**
     * Define el objeto icon.
     * @param {object} row entrada de json
     * @returns {object} Instancia L.icon
     */
    marker = (row) => {
        // Usa el tipo de marker_color cacheado para evitar chequeos repetidos
        switch(this._marker_color_type) {
            case 'none':
                return null;
            case 'string':
                return this.icon(this.marker_color);
            case 'function':
                // Ejecuta la función una sola vez y almacena el resultado
                const result = this.marker_color(this, row);
                // Si retorna un string, crea el icono; si retorna un objeto, 
                // lo usa directamente
                return (typeof result === 'string') ? this.icon(result) : result;
            default:
                return null;
        }
    };


    /**
     * Remueve los layers y limpia los markers
     * @todo buscar una función similar a `markers.clearLayers`, que 
     * abarque los features.
     */
    _clearLayers = () => {
        this.markers.clearLayers();
        this.map.eachLayer(e => {
            if(this.isFeature(e)){
                this.map.removeLayer(e);    
            }
        });
    };


    /**
     * Prepara las características del mapa y de cada uno de los markers.
     * @see https://leafletjs.com/reference.html#path
     */
    markersMap = (entries) => {
        this._clearLayers();

        const useTooltip = this.tooltip;
        const usePopup = !this.no_info && !this.slider;
        const isTemplateFunction = typeof this.template === "function";
        const titleKey = this.title;
        const idKey = this.id;
        const tooltipOptions = this.tooltip_options;
        const featureStyle = this.featureStyle;

        // Referencia a this para closures
        const self = this;

        // Helper para generar HTML del popup
        const getPopupHtml = isTemplateFunction
            ? (properties) => this.template(this, properties)
            : (properties) => this.defaultTemplate(this, properties);

        // Helper para setear propiedades de estilo
        const getStyleProp = (properties, key, alternative = false) => {
            if (properties.hasOwnProperty(key)) {
                return properties[key];
            }
            return alternative || featureStyle[key];
        };

        this.geojson = new L.geoJson(entries, {
            pointToLayer: function(feature, latlng) {
                const {properties} = feature;
                const icon = self.marker(properties);
                const title = properties[titleKey];

                const processTooltipLabel = self._tooltipLabel(
                    properties,
                    title // Default value
                );

                // atributos del marker de forma optimizada
                const marker_attr = {
                    id: properties[idKey]
                };
                if (icon) {
                    marker_attr.icon = icon;
                }
                if (title) {
                    marker_attr.alt = title;
                }

                const marker = new L.marker(latlng, marker_attr);
                self.map.options.minZoom = self.min_zoom;
                self.markers.addLayer(marker);

                // Agregar tooltip si está habilitado
                if (useTooltip && title) {
                    marker.bindTooltip(processTooltipLabel, tooltipOptions);
                }

                // Agregar popup si está habilitado
                if (usePopup) {
                    marker.bindPopup(getPopupHtml(properties));
                }

                return self.markers;
            },

            onEachFeature: function(feature, layer) {
                const {properties, geometry} = feature;
                const {type: geomType} = geometry;
                const title = properties[titleKey];

                const processTooltipLabel = self._tooltipLabel(
                    properties,
                    title // Default value
                );

                layer.options.id = properties[idKey];
                feature.properties.name = title;

                // Verificar interactividad
                if (properties["pm-interactive"] === "n") {
                    layer.options.interactive = false;
                }

                // Para geometrías no puntuales
                const isNonPoint = (geomType !== "Point" && geomType 
                        !== "MultiPoint");

                if (isNonPoint) {
                    // Agregar tooltip
                    if (useTooltip && title) {
                        layer.bindTooltip(processTooltipLabel, tooltipOptions);
                    }

                    // Agregar popup
                    if (usePopup) {
                        layer.bindPopup(getPopupHtml(properties));
                    }
                }
            },

            style: function(feature) {
                const {properties} = feature;
                const strokeColor = getStyleProp(
                    properties, "stroke-color",
                    getStyleProp(properties, "stroke")
                );

                return {
                    color: strokeColor,
                    strokeOpacity: getStyleProp(properties, "stroke-opacity"),
                    weight: getStyleProp(properties, "stroke-width"),
                    fillColor: getStyleProp(properties, "stroke"),
                    opacity: getStyleProp(properties, "stroke-opacity"),
                    fillOpacity: getStyleProp(properties, "fill-opacity")
                };
            }
        });

        this.geojson.addTo(this.map);
    };


    /**
     * Setea el marker activo.
     */
    _setSelectedMarker = (id, instance) => {
        const val = {entry: this.entry(id), marker: instance};
        this.selected_marker = val;
        return val;
    };


    /**
     * Haciendo clic en un marker setea el marker como 
     * actualmente seleccionado.
     */
    _selectedMarker = () => {
        this.map.eachLayer(layer => {
            if(!this.isFeature(layer)){
                return;
            }
            layer.on("click", (e) => {
                this._setSelectedMarker(layer.options.id, layer);
            });
        });
    };


    /**
     * Crea un input hidden dentro del contenedor poncho maps.
     * 
     * @summary El input se utiliza cuando está activada la clase 
     * PonchoMapsFilter y PonchoMapSearch cuando el usuario escribe sobre
     * el imput visible se copia el texto a este input y desde ahi se
     * toma el termino a buscar o filtrar.
     */
    _hiddenSearchInput = () => {
        const container = document
                .querySelector(`${this.scope_selector}.poncho-map`);
        
        if (!container) {
            this.logger.error(
                `Contenedor no encontrado: ${this.scope_selector}.poncho-map`);
            return;
        }

        const search = document.createElement("input");
        search.type = "hidden";
        search.name = `js-search-input${this.scope_sufix}`;
        search.id = `js-search-input${this.scope_sufix}`;
        search.disabled = true;

        container.appendChild(search);
    };


    /**
     * Agrega atributos a los features.
     * 
     * @accesibility
     * @summary Cubre un aspecto importante de accesibilidad permitiendo
     * que el usuario navegue los markers tabulando.
     * @todo Encontrar el modo de hacerlo en la creación del feature
     * y no recorriendo cada elemento una vez creados.
     * @returns {undefined}
     */
    _setFetureAttributes = () => {
        const { title, id } = this;
        
        this.map.eachLayer(layer => {
            const { _path, feature, _leaflet_id } = layer;
            if (!feature || !_path) {
                return;
            }
            const { properties } = feature;
            const isInteractive = properties?.["pm-interactive"] !== "n";

            Object.assign(_path, {
                'aria-label': properties?.[title],
                'tabIndex': (properties["pm-interactive"] === "n" ? -1 : 0),
                'data-entry-id': properties?.[id],
                'data-leaflet-id': _leaflet_id,
                'data-interactive': isInteractive ? null : "n",
                'role': isInteractive ? "button" : "graphics-symbol"
            });
        });
    };



    /**
     * Anclas de salto
     * 
     * @summary Anclas para creadas especialmente para la navegación
     * por tabs. 
     * @accesibility
     * @returns {objects} Objeto con las anclas.
     */
    _accesibleAnchors = () => {
        const anchors = [
            {
                selector: `${this.scope_selector} .leaflet-map-pane`, 
                id: `leaflet-map-pane${this.scope_sufix}`, 
                attributes: {
                    tabIndex: 0,
                    role: "region"
                }
            },
            {
                selector: `${this.scope_selector} .leaflet-control-zoom`,
                id: `leaflet-control-zoom${this.scope_sufix}`,
                attributes: {
                    "aria-label": this._t("zoom_aria_label_panel"),
                    role: "region",
                    tabIndex: 0,
                }   
            },
            {
                selector: `.js-themes-tool-button${this.scope_sufix}`,
                id: `themes-tool-button${this.scope_sufix}`,
                attributes: {
                    "aria-label": this._t("theme_aria_label_panel"),
                    "role": "region",
                    tabIndex: 0,
                }   
            },
        ];

        anchors.forEach(entry => {
            const { selector, id, attributes } = entry;
            const element = document.querySelector(selector);
            
            if (element) {
                element.id = id;
                for (const key in attributes) {
                    element.setAttribute(key, attributes[key]);
                }
            }
        });

        return anchors;
    };



    

    /**
     * Agrega anclas y enlaces para un menú accesible.
     * 
     * @accesibility
     * @summary El mapa es muy complicado de leer con un lector de 
     * pantalla. El contexto es dificil de entender. Estos enlaces 
     * ayudan a navegar dos o tres de los sectores que contienen y 
     * manejan información: los filtros, los markers y el control 
     * de zoom.
     * @todo Revisar el modo de activar el enlace para visualizar el 
     * slider cuando éste está visible. Como sugerencia se puede 
     * utilizar Aria para setear el estado, pero esto hay que 
     * chequearlo con expertos.
     * @see https://www.w3.org/WAI/standards-guidelines/aria/
     * @see https://developer.mozilla.org/en-US/docs/Learn/Accessibility/WAI-ARIA_basics
     */
    _accesibleMenu = () => {
        // Remuevo instancias anteriores si existieran.
        document.querySelectorAll(`${this.scope_selector} .pm-accesible-nav`)
            .forEach(e => e.remove());

        // Anclas que se deben crear.
        const anchors = this._accesibleAnchors();

        // Enlace
        let values = [
            {
                label: this._t("map_goto_markers"),
                link: `#${anchors[0]["id"]}`
            },
            {
                label: this._t("map_fit_bounds"),
                link: "#",
                css: ["js-fit-bounds"]
            },
            {
                label: this._t("map_full_view"),
                link: "#",
                css: [`js-reset-view${this.scope_sufix}`]
            }
        ];

        // Agrego el botón para controlar el zoom
        if(!this.map_init_options.hasOwnProperty("zoomControl") || 
            this.map_init_options.zoomControl !== false){
            values.splice(2, 0, {
                label: this._t("zoom_goto_panel"),
                link: `#${anchors[1]["id"]}` 
            });
        }

        // Agrego el item para cambiar temas
        if(this.theme_tool){
            values.push({
                label: this._t("theme_change"),
                link: `#${anchors[2]["id"]}`,
                css: [`js-themes-tool-button${this.scope_sufix}`]
            });
        }

        let accesibleMenuEndItems = [
            {
                label: this._t("map_exit"),
                link: `#accesible-return-nav${this.scope_sufix}`
            }
        ];

        values = [
            ...values,
            ...this.accesible_menu_filter,
            ...this.accesible_menu_search,
            ...this.accesible_menu_extras,
            ...accesibleMenuEndItems
        ];

        // Imprimo los enlaces
        const icon = document.createElement("i");
        icon.classList.add(
            "pmi", 
            "pmi-universal-access", 
            "accesible-nav__icon"
        );
        icon.ariaHidden = "true";

        const nav = document.createElement("nav");
        nav.tabIndex = "0";
        nav.classList.add("pm-accesible-nav", "top", "pm-list");
        nav.id = `pm-accesible-nav${this.scope_sufix}`;
        nav.ariaLabel = this._t("map_aria_label");

        const ul = document.createElement("ul");
        ul.classList.add("pm-list-unstyled");

        values.forEach((links) => {
            const {label, css=[], aria_label, link} = links;

            const anchorOpts = {
                ...links,
                label: this._t(label),
                aria_label: this._t(aria_label),
                css:[...css, ...["pm-item-link", "pm-accesible"]]
            };
            const a = this.addAnchorElement(anchorOpts);

            const li = document.createElement("li");
            // li.role = "presentation";
            li.appendChild(a);
            ul.appendChild(li);
        });
        
        nav.appendChild(icon);
        nav.appendChild(ul);

        // enlace de retorno
        const anchorOptions = {
            label: this._t("map_goto_menu"),
            link: `#pm-accesible-nav${this.scope_sufix}`,
            id: `accesible-return-nav${this.scope_sufix}`,
            css: ["pm-item-link", "pm-accesible"]
        };
        const backToNav = this.addAnchorElement(anchorOptions);
        const returnNav = document.createElement("div");
        returnNav.classList.add("pm-accesible-nav", "bottom");
        returnNav.appendChild(icon.cloneNode(true));
        returnNav.appendChild(backToNav);

        const navigation = document.querySelectorAll(`${this.scope_selector}`);
        navigation.forEach(element => {
            element.insertBefore(nav, element.children[0]);
            element.appendChild(returnNav);
        });
        this.fit();
    };


    /**
     * Ajusta marcadores a los bordes del mapa en un onclick
     * @returns {undefined}
     */
    fit = () => document
        .querySelectorAll(`${this.scope_selector} .js-fit-bounds`)
        .forEach(e => {
            e.onclick = (event => {
                event.preventDefault();
                this.fitBounds();
        });
    });


    /**
     * Remueve elementos agregados al mapa
     */
    clearAll = () => {
        const elements = [
            `.js-filter-container${this.scope_sufix}`,
            `.js-slider${this.scope_sufix}`,
        ];
        elements.forEach(e => document
                .querySelectorAll(e)
                .forEach(i => i.remove()));
    };


    /**
     * Remueve parametros y/o el hash de una url.
     * @returns {undefined}
     */
    cleanState = () => history.replaceState(null, null, ' ');


    /**
     * Listener global
     */
    _listeners = () => {
        const _this = this;
    
        /**
         * Zoom out
         * @summary Adjusts the map markers to fit the view.
         */
        const handleResetView = (e) => {
            const resetViewButton = e.target.closest(
                    `.js-reset-view${this.scope_sufix}`);
            if (resetViewButton) {
                e.preventDefault();

                _this.cleanState();
                _this.resetView();
            }
        };

        /**
         * themes focus
         * @summary Hace foco en la herramienta para cambiar de tema.
         */
        const handleThemeToolFocus = (e) => {
            const resetViewButton = e.target.closest(
                    `.js-themes-tool-button${_this.scope_sufix}`);

            if (resetViewButton) {
                e.preventDefault();
                document
                    .querySelector(`#themes-tool-button${_this.scope_sufix}`)
                    .focus({ focusVisible: true, preventScroll: false })
            }
        };

        // mount
        document.body.addEventListener("click", handleResetView);
        document.body.addEventListener("click", handleThemeToolFocus);

        // unmount
        this.removeListeners = () => {
            document.body.removeEventListener("click", handleResetView);
            document.body.removeEventListener("click", handleThemeToolFocus);
        };
    };


    /**
     * Seteo de opciones accesibles de uso general.
     */
    _accesibleExtras = () => {
        document
            .querySelectorAll(".js-poncho-map__help")
            .forEach(e => e.ariaLive = "polite");
    }


    /**
     * Retorna el texto del summary
     * 
     * @returns {string}
     * @todo Unificar la condición con _addSummary
     */
    _summaryText = () => {
        if(typeof this.summary === "boolean"){
            return "";
        }
        if(this.isEmptyObject(this.summary) || this.isEmptyString(this.summary)){
            return "";
        }
        if(this.isString(this.summary)){
            return this.summary;
        }
        if(this.isObject(this.summary) && Object.hasOwn(this.summary, "title")){
            return this.summary.title;
        }
        return "";
    }


    /**
     * Agrega un summary para identificar el propósito del mapa
     * 
     * @summary Si el mapa no tiene un título que define su propósito, 
     * agregando summary se vincula el id del summary con el mapa.
     */
    _addSummary = () => {
        if(typeof this.summary === "boolean"){
            return;
        }

        if(
            this.isEmptyObject(this.summary) || 
            this.isEmptyString(this.summary)){
            return;
        }
        
        let summary;
        let isObject = false;

        // Si es un string
        if(this.isString(this.summary)){
            summary = this.summary;
        } else if(
            this.isObject(this.summary) && 
            this.summary.hasOwnProperty("title")){
            isObject = true;
            summary = this.summary.title;
        }

        const selector = `.poncho-map${this.scope_selector}`;
        const element = document.querySelector(selector);
        if(!element){
            return;
        }

        const id = `summary_${this.map_selector}`;
        const elementParent = element.parentNode;

        if (element.ariaLabelledby !== id) {
            element.setAttribute("aria-labelledby", id);
        }

        // Si existe el elemento lo uso. De otro modo lo creo.
        const p = (document.querySelector(`#${id}`) || 
                document.createElement("p"));
        p.textContent = summary;
        p.id = id;
        p.classList.add("pm-summary");

        if(isObject){
            const {style, css, position="top", hidden=false} = this.summary;
            p.classList.add( ...this._setClassList(css) );
            this._setStyle(p, style);

            if(hidden){
                p.className = "pm-visually-hidden";
            }

            if(position == "bottom"){
                elementParent.insertBefore(p, element.nextSibling);
                return;
            }
        }

        elementParent.insertBefore(p, element);
    };


    /**
     * Asigna definiciones de estilo a un objeto.
     *
     * @param {*} values
     * @returns {object}
     */
    _setStyle = (obj, values) => {
        if(!values){
            return;
        }

        if(!this.isObject(obj) || !(obj instanceof HTMLElement)){
            this.showAlert({
                title: "La función <code>_setStyle</code>, debe recibir un "
                    + "objeto <code>HTMLElement</code>.",
                terminal: [typeof obj, obj]
            }, "danger", true);
            return;
        }

        const regex = /([^;:]+)\s*\:\s*([^;:]+)/;
        if(
            this.isString(values) &&
            !(this.isEmptyString(values) || values.match(regex))){

            this.showAlert({
                title: "La función <code>_setStyle</code>, debe recibir un "
                    + "objeto del tipo clave/valor o una cadena de texto"
                    + " con una sintaxis CSS.",
                terminal: [typeof values, values]
            }, "danger", true);
            return;
        }

        // Si se pasa por parámetro un objeto, lo usa directamente.
        if(this.isObject(values) && !this.isEmptyObject(values)){
            for(const key in values){
                if (values.hasOwnProperty(key)) {
                    obj.style[key] = values[key];
                }
            }
            return;
        }

        // Si values es un string lo parseo
        const styles = {};
        for(let entry of values.split(";")){
            const m = regex.exec(entry);
            if(!m){
                continue;
            }
            const [,attribute, value] = m.map(ele => ele.trim());
            styles[attribute] = value;
        }

        return Object.assign(obj.style, styles);
    };


    /**
     * Genera e inserta el schema JSON-LD en el `<head>` del documento.
     *
     * @returns {undefined}
     */
    _renderSchema = () => {
        if(!this.render_schema){
            return;
        }
        try {
            const sch = new PonchoMapSchema(
                this.entries,
                {
                    scope: this.scope,
                    summary: this._summaryText(),
                    id_key: this.id
                }
            );
            sch.render();
        } catch (error) {
            this.logger.warn("No se puede crear Schema/JSON-LD");
        }
    };


    /**
     * Hace el render del mapa.
     */
    render = () => {
        this._addSummary();

        this._hiddenSearchInput();
        this._resetViewButton();

        this._menuTheme();
        this._setThemes();
        
        this.tileLayer.addTo(this.map);
        this.markersMap(this.entries);
        this._selectedMarker();

        if(this.slider){
            this._renderSlider();
            this._clickeableFeatures();
            this._clickeableMarkers();
            this._clickToggleSlider();
        }

        this._urlHash();

        if(this.scroll && this.hasHash()){
            this.scrollCenter();
        }

        setTimeout(this.gotoHashedEntry, this.anchor_delay);
        
        this._setFetureAttributes();
        this._accesibleMenu();
        this._accesibleExtras();

        this._setSliderSize();
        this.mapOpacity();
        this.mapBackgroundColor();

        this._listeners();
        this.layerViewConf.setVisuals();
        this.setMapAlignment(this.map_align);

        this._renderSchema();
    };
};
// end class


/**
 * PONCHO MAP LOADER
 * 
 * @summary Permite incorporar a un mapa un spinner. 
 */
class PonchoMapLoader {

    constructor(options){
        const defaults = {
            close_delay: 500,
            cover_opacity: 1,
            cover_style: {},
            debug: false,
            scope: "",
            selector: ".poncho-map",
            timeout: 50000,
        };
        let opts = Object.assign({}, defaults, options);
        this.scope = opts.scope;
        this.cover_opacity = opts.cover_opacity;
        this.cover_style = opts.cover_style;
        this.timeout = opts.timeout;
        this.scope_sufix = `--${this.scope}`;
        this.scope_selector = `[data-scope="${this.scope}"]`;
        this.ponchoLoaderTimeout = null;
        this._closeTimeoutId = null;
        this.selector = opts.selector;
        this.close_delay = opts.close_delay;
        this.debug = opts.debug;
    }


    /**
     * Remueve el loader inmediatamente sin demora.
     * Limpia los timeouts activos y remueve el elemento del DOM.
     * @returns {undefined}
     */
    remove = () => {
        // Cancelar timeout de auto-remoción
        if(this.ponchoLoaderTimeout){
            clearTimeout(this.ponchoLoaderTimeout);
            this.ponchoLoaderTimeout = null;
        }

        // Remover el elemento del DOM
        const loader = document.querySelector(
            `.js-poncho-map__loader${this.scope_sufix}`
        );
        if(loader){
            loader.remove();
            if(this.debug){
                this.logger.log(`[PonchoMapLoader:${this.scope}] Loader removed.`);
            }
        }
    }


    /**
     * Cierra el spinner con una demora configurable.
     * Cancela cualquier operación de cierre pendiente antes de programar una nueva.
     * @param {boolean} immediate - Si es true, cierra inmediatamente sin demora
     * @returns {undefined}
     */
    close = (immediate = false) => {
        if(immediate){
            this.remove();
            return;
        }

        // Cancelar cualquier operación de cierre pendiente
        if(this._closeTimeoutId){
            clearTimeout(this._closeTimeoutId);
        }

        // Programar el cierre con demora
        this._closeTimeoutId = setTimeout(() => {
            const loader = document.querySelector(
                `.js-poncho-map__loader${this.scope_sufix}`
            );
            if(loader){
                loader.remove();
            }

            // Cancelar timeout de auto-remoción si existe
            if(this.ponchoLoaderTimeout){
                clearTimeout(this.ponchoLoaderTimeout);
                this.ponchoLoaderTimeout = null;
            }

            this._closeTimeoutId = null;

            if(this.debug){
                this.logger.log(`[PonchoMapLoader:${this.scope}] Loader closed.`);
            }
        }, this.close_delay);
    }


    /**
     * Carga el spinner.
     * Cancela operaciones pendientes y remueve cualquier loader existente
     * antes de crear uno nuevo. Configura un timeout de auto-remoción.
     * @returns {undefined}
     */
    load = () => {
        // Cancelar operaciones de cierre pendientes
        if(this._closeTimeoutId){
            clearTimeout(this._closeTimeoutId);
            this._closeTimeoutId = null;
        }

        // Cancelar timeout de auto-remoción anterior
        if(this.ponchoLoaderTimeout){
            clearTimeout(this.ponchoLoaderTimeout);
            this.ponchoLoaderTimeout = null;
        }

        // Remover loader existente de forma síncrona
        const existingLoader = document.querySelector(
            `.js-poncho-map__loader${this.scope_sufix}`
        );
        if(existingLoader){
            existingLoader.remove();
        }

        // Crear nuevo loader
        const element = document.querySelector(
            `${this.selector}${this.scope_selector}`
        );
        const loader = document.createElement("span");
        loader.className = "loader";

        const cover = document.createElement('div');
        cover.dataset.scope = this.selector;
        cover.classList.add(
            "poncho-map__loader",
            `js-poncho-map__loader${this.scope_sufix}`
        );

        // Background opacity
        Object.assign(cover.style, this.cover_style);
        if(this.cover_opacity){
            cover.style.backgroundColor = `color-mix(`
                + `in srgb, `
                + `transparent, `
                + `var(--pm-loader-background) `
                + `${this.cover_opacity.toString() * 100}%)`;
        }

        cover.appendChild(loader);
        element.appendChild(cover);

        if(this.debug){
            this.logger.log(`[PonchoMapLoader:${this.scope}] Loader started.`);
        }

        // Configurar auto-remoción después del timeout
        this.ponchoLoaderTimeout = setTimeout(() => {
            this.remove();
        }, this.timeout);
    };


    /**
     * Método de conveniencia que carga el spinner, ejecuta un callback
     * después de un timeout, y remueve el loader.
     * @param {Function} callback - Función a ejecutar después del timeout
     * @param {number} timeout - Tiempo en milisegundos antes de ejecutar el 
     * callback y remover el loader
     * @returns {undefined}
     */
    loader = (callback, timeout=500) => {
        this.load();
        setTimeout(() => {
            callback();
            this.remove();
        }, timeout);
    };
}

/**
 * PONCHO MAP FILTER
 *
 * @summary Generador de mapas con filtro utilizando
 * OpenStreetMap / leafleft
 *
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 * @requires leaflet.js,leaflet.markercluster.js,leaflet.css,
 * MarkerCluster.Default.css,MarkerCluster.css, PonchoMap
 * @see https://github.com/argob/poncho/tree/master/src/js/poncho-map
 *
 *
 * MIT License
 *
 * Copyright (c) 2022 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
class PonchoMapFilter extends PonchoMap {
    constructor(data, options){
        super(data, options);

        const defaults = {
            filters: [],
            filters_info: false,
            filters_visible: false,
            fit_bounds_after_filter: false,
            messages: {
                has_filters: "filters_has",
                initial: "filter_initial",
                no_results: "filter_no_results",
                no_results_by_term: "filter_no_results_by_term",
                one_result: "filter_one_result",
                reset: "filter_reset_values_link",
                results: "filter_results"
            },
            search_fields: []
        };
        let opts = Object.assign({}, defaults, options);
        this.filters = opts.filters;
        this.fit_bounds_after_filter = Boolean(opts.fit_bounds_after_filter);
        this.filters_info = Boolean(opts.filters_info);
        this.filters_visible = Boolean(opts.filters_visible);
        this.valid_fields = ["checkbox", "radio", "select"];
        this.search_fields = opts.search_fields;
        this.messages = opts.messages;
        this.accesible_menu_filter = [
            {
                aria_label: "filters_aria_label_reset",
                css: [`js-poncho-map-reset${this.scope_sufix}`],
                label: "filters_reset",
                link: "#"
            }
        ];

        // Si no hay filtros cargados remuevo el item del menú.
        if(this.filters.length > 0){
            this.accesible_menu_filter.push({
                label: "Ir al panel de filtros",
                link: `#filtrar-busqueda${this.scope_sufix}`
            });
        }

        // Cache para _fieldsToUse (mejora de rendimiento)
        this._fieldsCache = new Map();
    }

    /**
     * Mensajes de ayuda
     *
     * @param {string} term Término buscado
     * @param {object} results Resultados de la búsqueda.
     * @returns {undefined}
     */
    _helpText = (results) => {
        const help_container = document
            .querySelectorAll(`${this.scope_selector} .js-poncho-map__help`);

        const values = {
            anchor: "#",
            filter_class: `js-close-filter${this.scope_sufix}`,
            reset_search: `js-poncho-map-reset${this.scope_sufix}`,
            term: this.inputSearchValue,
            total_entries: this.entries.length,
            total_filtered_entries: this.filtered_entries.length,
            total_results: results.length
        };

        help_container.forEach(element => {
            element.innerHTML = "";

            // Arma el listado de mensajes.
            const ul = document.createElement("ul");

            ul.classList.add("m-b-0", "list-unstyled");
            const li = content => {
                const item = document.createElement("li");
                item.innerHTML = content;
                return item;
            };

            // Estado inicial. Totalidad de registros.
            if(values.total_entries === values.total_results){
                ul.appendChild(
                    li(this._t(this.messages.initial, values))
                );
            }
            // 0 entradas con criterio de búsqueda.
            else if(values.total_results < 1){
                ul.appendChild(
                    li(
                        this._t(this.messages.no_results_by_term, values)
                        + this._t(this.messages.reset, values)
                    )
                );
            }
            // 0 entradas, sin creterio de búsqueda.
            else if(this.inputSearchValue === "" && values.total_results < 1){
                ul.appendChild(
                    li(
                        this._t(this.messages.no_results, values)
                        + this._t(this.messages.reset, values)
                    )
                );
            }
            // Si solo hay un resultado
            else if(values.total_results == 1){
                ul.appendChild(
                    li(
                        this._t(this.messages.one_result, values)
                        + this._t(this.messages.reset, values)
                    )
                );
            }
            // Si hay más de un resultado
            else if(values.total_results > 1){
                ul.appendChild(
                    li(
                        this._t(this.messages.results, values) 
                        + this._t(this.messages.reset, values)
                    )
                );
            }
            // Si los resultados están siendo filtrados.
            // if(!this.usingFilters()){
            //     ul.appendChild(
            //         li(this._t(this.messages.has_filters, values))
            //     );
            // }
            element.appendChild(ul);
        });
    };


    /**
     * Obtiene el índice y el grupo del filtro
     * @param {string} str Input name attribute.
     * @example
     * // returns 1
     * dilter_position("name__1")
     * @returns {string}
     */
    _filterPosition = (str) => {
        const regex = /^([\w\-]+?)(?:__([0-9]+))(?:__([0-9]+))?$/gm;
        const rgx = regex.exec(str);
        return (rgx ? [rgx[1], rgx[2]] : null);
    };


    /**
     * Estado del slider.
     *
     * @return {boolean} true si esta abierto, false si esta cerrado.
     */
    isFilterOpen = () => document
        .querySelector(`.js-poncho-map-filters${this.scope_sufix}`)
        .classList.contains("filter--in");


    /**
     * Abre o cierra el panel de filtros.
     */
    toggleFilter = () => {
        document
            .querySelector(`.js-poncho-map-filters${this.scope_sufix}`)
            .classList.toggle("filter--in");
    };


    /**
     * Altura para el contenedor de filtros.
     *
     * @summary En función de la altura del mapa y del tamaño y posición
     * del botón de filtro y su contenedor, se calcula el tamaño que tiene
     * el *popup* que contiene los inputs para los filtros. La idea es que,
     * si se configuraran muchos filtros se active la función
     * `overflow:auto` en la hoja de estilos.
     * @todo calcular el valor de `container_position_distance` e 
     * `inner_padding` dinámicamente.
     * @return {undefined}
     */
    _filterContainerHeight = () => {    
        const filter_container = document
            .querySelector(`.js-filter-container${this.scope_sufix}`);
        const filter_button = document
            .querySelector(`.js-close-filter${this.scope_sufix}`);

        const poncho_map_height = filter_container.offsetParent.offsetHeight;
        // Valor tomado de la hoja de estilos
        const container_position_distance = this._cssVarComputedDistance() * 3;
        const filters_height = poncho_map_height
            - filter_container.offsetTop
            - filter_button.offsetHeight
            - container_position_distance;

        const pos = document
            .querySelector(`.js-poncho-map-filters${this.scope_sufix}`);
        pos.style.maxHeight = `${filters_height}px`;

        // Valor tomado de la hoja de estilos
        const inner_padding = 55;
        const height = pos.offsetHeight - inner_padding;
        const filters = document.querySelector(`.js-filters${this.scope_sufix}`);
        filters.style.height = `${height}px`;
        filters.style.overflow = "auto";
    };


    /**
     * Ejecuta toggle en el onclick
     * @return {undefined}
     */
    _clickToggleFilter = () => {
        const selector = `.js-close-filter${this.scope_sufix}`;
        const filterElement = document.querySelectorAll(selector);
        
        return filterElement.forEach((element) => {
            element.addEventListener("click", (event) => {
                event.preventDefault();

                this.toggleFilter();
                this._filterContainerHeight();
            });
        });

    };


    /**
     * Prepara el objeto para los filtros.
     * 
     * @summary Obtiene un _distinct_ de elementos asociados a un clave
     * dentro dentro de las entradas.
     * @param {object} args Array con dos propiedades, siedo la
     * segunda optativa.
     * @propertie
     * @example
     * // returns ["clave", "elemento-unico", ["elemento-unico"], "checked"]
     * _setFilter("clave")
     * @return {object} Entradas filtradas
     */
    _setFilter = (args) => {
        const [key, status="checked"] = args;
        const entries = this.entries.map(entry => {
            if(entry.properties.hasOwnProperty(key)){
                return entry.properties[key];
            }
        }).filter(Boolean);

        const obj = [...new Set(entries)]
                .map(item => [key, item, [item], status]);

        obj.sort((a, b) => {
            const valA = a[1].toUpperCase();
            const valB = b[1].toUpperCase();
            if (valA > valB) {
                return 1;
            }
            if (valA < valB) {
                return -1;
            }
            return 0;
        });

        return obj;
    };


    /**
     * Retorna el tipo de filtro seleccionado por el usuario.
     *
     * @summary Hay dos modos de configurar filtros
     * template_structure.filters.fields y template_structure.filters.field
     * @example
     * Fields, peromite configurar manualmente el listado de entradas por
     * las cuales se va a realizar la búsqueda:
     *   [
     *     {label},
     *     {índice entrada},
     *     [{valor a buscar 1},
     *     {valor a buscar 2}],
     *     {status:"checked"|boolean}
     *   ]
     *
     * ["tipo", "Archivo provincial", ["Archivo provincial"], "checked"],
     * @example
     * — Field, permite asignar el índice por el cual se quiere filtrar,
     * el programa hace un UNIQUE de los elementos del indice (o columna),
     * y genera un checkbox (o radio), por cada una de los resultados.
     *   [
     *     {indice entrada},
     *     {status:"checked"|boolean}
     *   ]
     * Ejemplo:
     *   ["tipo"]
     * o, si se desean todos los checkbox desmarcados.
     *   ["tipo", false]
     */
    _fieldsToUse = (fieldsItems, groupIndex = null) => {
        // Usar cache si tenemos un índice de grupo
        if(groupIndex !== null && this._fieldsCache.has(groupIndex)){
            return this._fieldsCache.get(groupIndex);
        }

        const {
            type = "checkbox",
            fields: optFields = false,
            field: optField = false} = fieldsItems;

        if(!optFields && !optField){
            this.showAlert({
                    title: "Filters requiere el uso del atributo "
                        + "<code>field</code> o <code>fields</code>.",
                    terminal: fieldsItems
                },
                "warning"
            );
        }
        // Evito que a los radio se les asigne un valor checked.
        if (optField && type === "radio"){
            optField[1] = false;
        }

        let fieldsToUse = (optFields ? optFields : this._setFilter(optField));
        // Hasta que se defina su uso, todos los radio tienen un item `Todos`.
        if(type === "radio" && optFields === false){
            const f = fieldsToUse.map(m => m[1]);
            fieldsToUse = [
                [fieldsToUse[0][0], "Todos", f, "checked"], ...fieldsToUse
            ];
        }

        // Cachear el resultado si tenemos un índice de grupo
        if(groupIndex !== null){
            this._fieldsCache.set(groupIndex, fieldsToUse);
        }

        return fieldsToUse;
    };


    /**
     * Crea los elementos de formulario para un grupo de filtros
     *
     * @param {object} fields_items - Configuración de los campos del filtro
     * @param {number} group - Índice del grupo de filtros
     * @returns {HTMLElement} Elemento fieldset conteniendo los inputs
     */
    _fields = (fields_items, group) => {
        const SEPARATOR = "__";
        const fieldsData = this._fieldsToUse(fields_items);
        const inputType = this.valid_fields.includes(fields_items.type)
            ? fields_items.type
            : "checkbox";
        const isSelectType = inputType === "select";

        // Crear el contenedor apropiado según el tipo
        if(isSelectType){
            return this._createSelectField(fieldsData, group, SEPARATOR);
        }

        return this._createCheckableFields(
            fieldsData,
            group,
            inputType,
            fields_items.type,
            SEPARATOR
        );
    };

    /**
     * Crea un campo select con sus opciones
     *
     * @private
     * @param {Array} fieldsData - Datos de los campos
     * @param {number} group - Índice del grupo
     * @param {string} separator - Separador para los IDs
     * @returns {HTMLElement} Fieldset con el select
     */
    _createSelectField = (fieldsData, group, separator) => {
        const selectElement = document.createElement("select");
        selectElement.className = "pm-form-control";
        const filterData = this.filters[group];
        let allOptionsText, label;

        // Obtener el entryKey del primer elemento para el name
        const entryKey = fieldsData.length > 0 ? fieldsData[0][0] : "";
        const selectId = ["select", entryKey, group].join(separator);
        selectElement.name = [entryKey, group].join(separator);
        selectElement.id = selectId;

        // Agregar opción "Todos" por defecto
        if( filterData?.all_options_text &&
            this.isString(filterData.all_options_text) &&
            !this.isEmptyString(filterData.all_options_text) ){
            allOptionsText = filterData.all_options_text;
        } else {
            allOptionsText = this._t("filter_select_all_option_text");
        }

        const defaultOption = document.createElement("option");
        defaultOption.textContent = allOptionsText;
        defaultOption.value = "";
        selectElement.appendChild(defaultOption);

        // Crear opciones del select
        fieldsData.forEach((fieldItem, index) => {
            const [entryKey, entryName] = fieldItem;
            const optionElement = document.createElement("option");
            const optionId = ["id", entryKey, group, index].join(separator);

            optionElement.textContent = entryName;
            optionElement.id = optionId;
            optionElement.value = index;

            selectElement.appendChild(optionElement);
        });

        // Crear label
        const labelElement = document.createElement("label");
        labelElement.setAttribute("for", selectId);

        if( filterData?.label &&
            this.isString(filterData.label) &&
            !this.isEmptyString(filterData.label) ){
            label = filterData.label;
        } else {
            label = this._t(
                "filter_select_label", 
                {header: this.header(entryKey, "lower")}
            );
        }
        
        if( filterData.show_label === false ){
            labelElement.classList.add("pm-visually-hidden");
        }
        
        labelElement.classList.add("m-b-xs");
        labelElement.textContent = label;


        const formGroup = document.createElement("div");
        formGroup.classList.add("pm-form-group");

        const fieldset = document.createElement("div");
        fieldset.classList.add("m-b-2", "m-t-xs");

        fieldset.appendChild(labelElement);
        fieldset.appendChild(selectElement);

        return fieldset;
    };


    /**
     * Crea campos de tipo checkbox o radio
     *
     * @private
     * @param {Array} fieldsData - Datos de los campos
     * @param {number} group - Índice del grupo
     * @param {string} inputType - Tipo de input (checkbox o radio)
     * @param {string} originalType - Tipo original del campo
     * @param {string} separator - Separador para los IDs
     * @returns {HTMLElement} Fieldset con los checkboxes/radios
     */
    _createCheckableFields = (fieldsData, group, inputType, originalType, separator) => {
        const container = document.createElement("div");
        container.classList.add("field-list", "m-b-05");

        fieldsData.forEach((fieldItem, index) => {
            const [entryKey, entryName, , isChecked] = fieldItem;
            const fieldId = ["id", entryKey, group, index].join(separator);

            // Crear input
            const inputElement = document.createElement("input");
            inputElement.type = inputType;
            inputElement.id = fieldId;
            inputElement.className = "form-check-input";
            inputElement.value = index;

            // Asignar name según el tipo
            inputElement.name = originalType === "radio"
                ? [entryKey, group].join(separator)
                : [entryKey, group, index].join(separator);

            // Marcar como checked si corresponde
            if(isChecked === "checked"){
                inputElement.checked = true;
            }

            // Crear span para información de totales
            const infoSpan = document.createElement("span");
            infoSpan.dataset.info = [entryKey, group, index].join(separator);

            // Crear label
            const labelElement = document.createElement("label");
            labelElement.textContent = entryName;
            labelElement.className = "form-check-label";
            labelElement.htmlFor = fieldId;
            labelElement.appendChild(infoSpan);

            // Contenedor del field
            const fieldContainer = document.createElement("div");
            fieldContainer.className = "form-check";
            fieldContainer.appendChild(inputElement);
            fieldContainer.appendChild(labelElement);

            container.appendChild(fieldContainer);
        });

        const fieldset = document.createElement("div");
        fieldset.appendChild(container);

        return fieldset;
    };


    /**
     * Crea el botón para los filtros
     */
    _filterButton = () => {
        // Accedo al contenedor
        const container = document.querySelector(
            `.poncho-map${this.scope_selector}`
        );

        // Icono
        const filter_icon = document.createElement("i");
        filter_icon.ariaHidden = "true";
        filter_icon.classList.add("pmi", "pmi-filter");

        const button = document.createElement("button");
        button.classList.add(
            "pm-btn",
            "pm-btn-rounded-circle",
            "pm-my-1",
            `js-close-filter${this.scope_sufix}`
        );
        button.id = `filtrar-busqueda${this.scope_sufix}`
        button.role = "button";
        button.ariaLabel = this._t("filters_aria_label_open_close_panel");
        button.title = this._t("filters_aria_label_open_close_panel");
        button.ariaControls = `poncho-map-filters${this.scope_sufix}`;

        const button_container = document.createElement("div");
        button_container.classList.add(
            `js-filter-container${this.scope_sufix}`,
            "filter-container"
        );

        button.appendChild(filter_icon);
        button_container.appendChild(button);
        container.appendChild(button_container);
    }


    /**
     * Medida definida en la variable CSS --pm-slider-distance
     *
     * @summary Esta medida puede ser variable según el estilo que se
     * quiera dar al mapa el diseñador.
     * @returns {integer}
     */
    _cssVarComputedDistance = () => {
        const container = document.querySelector(".poncho-map");
        const computedDistance = getComputedStyle(container)
                .getPropertyValue('--pm-slider-distance');
        const distance = parseInt(
            computedDistance.toString().replace(/[^0-9]*/gm, ""));
        return distance || 0;
    };


    /**
     * Retorna las medidas y la distancia de margen del control de 
     * zoom leaflet.
     * @returns {object}
     */
    _controlZoomSize = () =>{
        const leafletControlZoom = document
                .querySelector(`${this.scope_selector} .leaflet-control-zoom`);
        return {
            controlHeight: leafletControlZoom.offsetHeight,
            controlTop: leafletControlZoom.offsetTop
        };
    };


    /**
     * Crea el contenedor para los filtros.
     */
    _filterContainer = () => {
        // Icono para el botón 
        const icon = document.createElement("i");
        icon.classList.add("pmi", "pmi-close");
        icon.ariaHidden = "true";

        // Botón cerrar
        const closeButton = document.createElement("button");
        closeButton.classList.add(
            "btn", "btn-xs",
            "btn-secondary",
            "pm-btn-close",
            `js-close-filter${this.scope_sufix}`
        );
        closeButton.title = this._t("close_aria_panel");
        closeButton.role = "button";
        closeButton.ariaLabel = this._t("filters_aria_label_close_panel");

        // Contenedor de los filtros
        const fields_container = document.createElement("div");
        fields_container.classList.add(
            `js-filters${this.scope_sufix}`, "pm-filters-content"
        );

        // Formulario
        const form = document.createElement("form");
        form.classList.add(`js-formulario${this.scope_sufix}`);

        // Contenedor
        const container = document.createElement("div");
        container.classList.add(
            `js-poncho-map-filters${this.scope_sufix}`,
            "pm-container",
            "poncho-map-filters",
            "pm-caret", "pm-caret-t",
        );
        container.role = "region";
        container.ariaLive = "polite";
        container.ariaLabel = this._t("filters_aria_label_panel");
        container.id = `poncho-map-filters${this.scope_sufix}`;
        // Si está seteado que los filtros estén visibles.
        if(this.filters_visible){
            container.classList.add("filter--in");
        }

        // Posicion del panel
        // const cssVarComputedDistance = this._cssVarComputedDistance();
        const controlZoomSize = this._controlZoomSize();
        const styleTop = controlZoomSize.controlHeight
                + controlZoomSize.controlTop
                + "px";

        closeButton.appendChild(icon);
        form.appendChild(closeButton);
        form.appendChild(fields_container);
        container.appendChild(form);

        document
            .querySelectorAll(`.js-filter-container${this.scope_sufix}`)
            .forEach(element => {
                element.style.top = styleTop;
                element.appendChild(container);
            });
    };


    /**
     * Crea los botones para seleccionar o des-seleccionar todos
     * los filtros.
     * @param {object} item Objetos con los nombres de grupo e
     * indice de grupo.
     * @returns {object} Objeto HTML
     */
    _checkUncheckButtons = (item) => {
        // container
        const checkAllItems = document.createElement("div");
        checkAllItems.classList.add("select-items", "form-check");

        // Checkbox marcar todos
        const checkAllCheckbox = document.createElement("input");
        checkAllCheckbox.type = "checkbox";
        checkAllCheckbox.id = `check-all-${item.field[0]}`;
        checkAllCheckbox.classList.add("js-select-all-checkbox", "form-check-input");
        checkAllCheckbox.dataset.field = item.field[0];
        checkAllCheckbox.checked = true;

        // Label marcar todos
        const checkAllLabel = document.createElement("label");
        checkAllLabel.classList.add("form-check-label");
        checkAllLabel.htmlFor = `check-all-${item.field[0]}`;
        checkAllLabel.textContent = this._t("filters_check_all");

        // Append
        checkAllItems.appendChild(checkAllCheckbox);
        checkAllItems.appendChild(checkAllLabel);

        return checkAllItems;
    }


    /**
     * Crea los checkbox para los filtros.
     */
    _createFilters = (data) => {
        const formFilters = document.querySelector(`.js-filters${this.scope_sufix}`);

        data.forEach((filterItem, groupIndex) => {
            const fieldset = this._createFilterFieldset(filterItem, groupIndex);
            formFilters.appendChild(fieldset);
        });
    };

    /**
     * Crea un fieldset completo para un grupo de filtros
     *
     * @param {object} filterItem - Configuración del filtro
     * @param {number} groupIndex - Índice del grupo de filtros
     * @returns {HTMLElement} Elemento fieldset
     */
    _createFilterFieldset = (filterItem, groupIndex) => {
        const fieldset = document.createElement("fieldset");

        const legend = this._createFilterLegend(filterItem, groupIndex);
        fieldset.appendChild(legend);

        if (this._shouldShowCheckUncheckButtons(filterItem)) {
            const checkUncheckButtons = this._checkUncheckButtons(filterItem);
            fieldset.appendChild(checkUncheckButtons);
        }

        const fields = this._fields(filterItem, groupIndex);
        fieldset.appendChild(fields);

        return fieldset;
    };

    /**
     * Crea el elemento legend para un grupo de filtros
     *
     * @param {object} filterItem - Configuración del filtro
     * @param {number} groupIndex - Índice del grupo de filtros
     * @returns {HTMLElement} Elemento legend
     */
    _createFilterLegend = (filterItem, groupIndex) => {
        const legend = document.createElement("legend");



        const hasCustomLegend = this.isString(filterItem.legend) &&
                               !this.isEmptyString(filterItem.legend);

        legend.textContent = hasCustomLegend
            ? filterItem.legend
            : this._t(
                "filter_select_legend", 
                {header: this.header(this._typeByGroup(groupIndex), "lower")}
            );

        if (filterItem.show_legend === false) {
            legend.classList.add("pm-visually-hidden");
        } else {
            legend.classList.add(
                "m-t-0",
                "m-b-05",
                "color-primary",
                "h6",
                "font-sans-serif"
            );
        }

        return legend;
    };

    /**
     * Determina si se deben mostrar los botones marcar/desmarcar todos
     *
     * @param {object} filterItem - Configuración del filtro
     * @returns {boolean} true si se deben mostrar los botones
     */
    _shouldShowCheckUncheckButtons = (filterItem) => {
        const hasCheckUncheckAll = filterItem.hasOwnProperty("check_uncheck_all") &&
                                   filterItem.check_uncheck_all;
        const isMultipleChoiceType = filterItem?.type !== "radio" &&
                                    filterItem?.type !== "select";

        return hasCheckUncheckAll && isMultipleChoiceType;
    };


    /**
     * Obtengo los checkbox marcados y selects.
     */
    formFilters = () => {
        if(this.filters.length < 1){
            return [];
        }

        const form_filters = document
            .querySelector(`.js-formulario${this.scope_sufix}`);
        const form_data = new FormData(form_filters);

        return Array.from(form_data)
            .filter(ele => ele[1] !== "") // Filtrar valores vacíos (opción "Todos" de selects)
            .map(ele => {
                let val = [];
                const pos = this._filterPosition(ele[0]);
                val = [parseInt(pos[1]), parseInt(ele[1]), pos[0]];
                return val;
            });
    };


    /**
     * Retorna la clave type del filtro
     * 
     * @param {number} group Número de grupo 
     * @returns {string} type
     */
    _typeByGroup = (group) => {
        if(typeof group !== "number"){
            return;
        }
        const data = this._defaultFiltersConfiguration()
                .find(f => f[0] === group);

        return data ? data[2] : undefined;
    }


    /**
     * Configuración de estado de los filtros seteados por el usuario.
     * @returns {object}
     */
    _defaultFiltersConfiguration = () => {
        // Obtengo todos los filtros y los colecciono en un array.
        const filters = this.filters.map((g, gk) => {
            // Usar caché para _fieldsToUse
            const fields = this._fieldsToUse(g, gk);
            const conf_fields = fields.map((f, fk) => {
                return [
                    gk, fk, f[0],
                    (typeof f[3] !== "undefinded" && f[3] == "checked" ?
                        true : false)
                ];
            });
            return conf_fields;
        }).flat();
        return filters;
    };


    /**
     * Verifica si se están filtrando los datos.
     * @return {boolean}
     */
    usingFilters = () => {
        // Verificar checkboxes y radios
        const checkboxRadioResult = this._defaultFiltersConfiguration().every(
            (e) => {
                const field = document.querySelector(`#id__${e[2]}__${e[0]}__${e[1]}`);
                return field ? field.checked : true;
        });

        // Verificar selects (todos deben estar en "Todos" - índice 0)
        const selectResult = this.filters.every((filter, groupIndex) => {
            if(filter.type === "select"){
                const entryKey = filter.field ? filter.field[0] :
                                 (filter.fields && filter.fields[0] ? filter.fields[0][0] : "");
                const selectElement = document.querySelector(`#select__${entryKey}__${groupIndex}`);
                return selectElement ? selectElement.selectedIndex === 0 : true;
            }
            return true;
        });

        return checkboxRadioResult && selectResult;
    };


    /**
     * Reestablece los filtros a la configuración creada por el usuario.
     * @return {undefined}
     */
    _resetFormFilters = () => {
        // Resetear checkboxes y radios
        this._defaultFiltersConfiguration().forEach(e => {
            const field = document.querySelector(`#id__${e[2]}__${e[0]}__${e[1]}`);
            if(field){
                field.checked = e[3];
            }
        });

        // Resetear selects a la opción "Todos" (índice 0)
        this.filters.forEach((filter, groupIndex) => {
            if(filter.type === "select"){
                const entryKey = filter.field ? filter.field[0] :
                                 (filter.fields && filter.fields[0] ? filter.fields[0][0] : "");
                const selectElement = document.querySelector(`#select__${entryKey}__${groupIndex}`);
                if(selectElement){
                    selectElement.selectedIndex = 0;
                }
            }
        });

        // Actualizar el estado de los checkboxes "marcar todos" después del reset
        const checkboxesSelector = `${this.scope_selector} .js-select-all-checkbox`;
        const checkboxes = document.querySelectorAll(checkboxesSelector);
        checkboxes.forEach((checkbox) => {
            const field = checkbox.dataset.field;
            this._updateCheckAllState(field);
        });
    };


    /**
     * Value del input hidden (search)
     * @returns {string|boolean} Valor en el input *hidden* o false.
     */
    get inputSearchValue(){
        const search_value = document
            .querySelector(`#js-search-input${this.scope_sufix}`);
        const result = search_value.value.trim();
        if(result !== ""){
            return result;
        }
        return false;
    }


    /**
     * Total de ocurrencias por clave y valor sobre entradas dadas.
     * @param {object} feature Entradas
     * @param {array} val Array con los elementos a buscar.
     * @param {string} index Clave de la entrada de datos.
     * @returns {integer} Total de ocurrencias. 
     */
    _countOccurrences = (feature, val, index) => {
        const ocurrences = feature.reduce((a, v) => {
            return val.some(e => v.properties[index].includes(e)) ? a + 1 : a
        }, 0);
        return ocurrences;
    };


    /**
     * Total de resultados por filtro marcado.
     * @returns {Array} Retorna un array estructurado del siguiente modo:
     * ```
     *      [
     *        {nombre del filtro},
     *        {total coincidencias},
     *        {indice de grupo de filtros},
     *        {indice input dentro del grupo}
     *      ]
     * ```
     */
    totals = () => {
        const results = this.formFilters().map(e => {
            // Usar caché para _fieldsToUse
            const item = this._fieldsToUse( this.filters[e[0]], e[0] )[e[1]];
            return [
                item[1],
                this._countOccurrences(this.filtered_entries, item[2], item[0]),
                ...e
            ];
        });
        return results;
    };


    /**
     * ¡EXPERIMENTAL!
     * Agrega un title con el total de elementos en el panel de filtros.
     * @private
     * @returns {undefined}
     */
    _totalsInfo = () => {
        if (!this.filters_info) {
            return;
        }

        this.totals().forEach(field => {
            const [, count, groupIndex, filterIndex, filterName] = field;
            //field = [ "Plan 50 Destinos", 147, 1, 0, "tipo" ]
            const targetElement = this._getFilterInfoElement(
                filterName, groupIndex, filterIndex
            );

            if (!targetElement) {
                return;
            }

            const badge = this._createCountBadge(count);
            badge.appendChild(document.createTextNode(' '));
            targetElement.appendChild(document.createTextNode(' '));
            targetElement.appendChild(badge);
        });
    };

    /**
     * Obtiene el elemento del DOM donde se mostrará la información del filtro.
     * @private
     * @param {string} filterName - Nombre del filtro
     * @param {number} groupIndex - Índice del grupo
     * @param {number} filterIndex - Índice del filtro
     * @returns {HTMLElement|null}
     */
    _getFilterInfoElement = (filterName, groupIndex, filterIndex) => {
        const selector = `${this.scope_selector} `
            + `[data-info="${filterName}__${groupIndex}__${filterIndex}"]`;
        return document.querySelector(selector);
    };


    /**
     * Crea un badge con el contador de elementos.
     * @private
     * @param {number} count - Cantidad de elementos
     * @returns {HTMLElement}
     */
    _createCountBadge = (count) => {
        const badge = document.createElement("small");
        badge.classList.add(
            "badge",
            // "m-l-xs",
            "fw-medium",
            "bg-arg-gris-intermedio"
        );
        badge.textContent = count;

        const accessibleText = this._createAccessibleText(count);
        badge.appendChild(accessibleText);

        return badge;
    };


    /**
     * Crea el texto accesible para el badge.
     * @private
     * @param {number} count - Cantidad de elementos
     * @returns {HTMLElement}
     */
    _createAccessibleText = (count) => {
        const text = document.createElement("span");
        const pluralSuffix = count === 1 ? "" : "s";
        text.textContent = ` elemento${pluralSuffix}`;
        text.className = "pm-visually-hidden";
        return text;
    };


    /**
     * Valida el campo de un grupo.
     *
     * @param {object} entry Entrada de datos
     * @param {integer} group Índice del grupo de filtros
     * @param {integer} index Índice del filtro dentro del grupo.
     * @returns {boolean}
     */
    _search = (entry, group, index) => {
        // Usar caché al obtener los fields
        const filter = this._fieldsToUse(this.filters[group], group)[index];
        const filterKey = filter[0];

        // Early return si la entrada no tiene la propiedad
        if(!entry.hasOwnProperty(filterKey)){
            return false;
        }

        const search_for = filter[2];
        const entryValue = entry[filterKey];

        // Buscar con cortocircuito
        for(const searchTerm of search_for){
            if(searchTerm && entryValue.includes(searchTerm)){
                return true;
            }
        }

        return false;
    };


    /**
     * Valida los fields del grupo.
     *
     * @param {object} entry Entrada de datos
     * @param {object} fieldsGroup
     * @param {number} groupIndex Índice del grupo
     * @return {boolean}
     */
    _validateGroup = (entry, fieldsGroup, groupIndex) => {
        // Si el grupo está vacío
        if(fieldsGroup.length === 0){
            // Para selects, si está vacío significa "Todos" seleccionado
            if(this.filters[groupIndex]?.type === "select"){
                return true;
            }
            // Para checkboxes/radios, si está vacío significa que nada está seleccionado
            // por lo tanto NO debe mostrar ningún marker
            return false;
        }

        // Short-circuit: retornar true al encontrar el primer match
        for(const field of fieldsGroup){
            if(this._search(entry, field[0], field[1])){
                return true;
            }
        }
        return false;
    };


    /**
     * Valida una entrada
     *
     * @summary
     * 1. Obtengo la cantidad de grupos que tengo.
     * 2. Evaluo los fields de cada grupo y junto los resultados en un array
     * para retornar true los grupos tienen que dar true
     * @param {object} entry - La entrada a validar
     * @param {Map} groupedFilters - Filtros ya agrupados por grupo
     * @param {number} totalGroups - Total de grupos de filtros
     * @returns {boolean}
     */
    _validateEntry = (entry, groupedFilters, totalGroups) => {
        if(totalGroups < 1){
            return true;
        }

        // Validar cada grupo (cortocircuito)
        for(let i = 0; i < totalGroups; i++){
            const fieldsGroup = groupedFilters.get(i) || [];
            if(!this._validateGroup(entry, fieldsGroup, i)){
                return false;
            }
        }

        return true;
    };


    /**
     * Filtra los markers.
     */
    _filterData = () => {
        // 1. Obtengo los filtros del formulario activos.
        const availableFilters = this.formFilters();
        const totalGroups = this.filters.length;
        const inputValue = this.inputSearchValue;
        const hasInputSearchValue = !this.isEmptyString(inputValue);

        // Pre-calcular valores que son constantes durante el filtrado
        const refactorSearchTerm = hasInputSearchValue
            ? replaceSpecialChars(inputValue).toUpperCase()
            : "";

        // Pre-calcular searchFields fuera del loop (solo si hay búsqueda)
        const searchFields = hasInputSearchValue
            ? new Set([this.title, ...this.search_fields])
            : null;

        // Pre-agrupar los filtros UNA SOLA VEZ (antes era por cada entrada)
        const groupedFilters = new Map();
        for(const filter of availableFilters){
            const group = filter[0];
            if(!groupedFilters.has(group)){
                groupedFilters.set(group, []);
            }
            groupedFilters.get(group).push(filter);
        }

        // 2. Filtro las entradas en función de los filtros activos y el
        // criterio de búsqueda, si existiera.
        const activeFiltersEntries = this.entries.filter(entry => {
            // Valido si la entrada se encuentra dentro de los criterios
            // del grupo o filtros
            if(!this._validateEntry(entry.properties, groupedFilters, totalGroups)){
                return false;
            }

            // Si hay término de búsqueda, filtrar también por eso
            if(hasInputSearchValue){
                return this.searchEntry(
                    refactorSearchTerm,
                    entry.properties,
                    searchFields
                );
            }

            return true;
        });

        this.filtered_entries = activeFiltersEntries;
        return activeFiltersEntries;
    };


    /**
     * Render de funciones
     */
    _filteredData = (feed) => {
        // Usar feed si está definido, de lo contrario filtrar datos
        feed = (typeof feed !== "undefined") ? feed : this._filterData();

        // Solo clonar si es necesario (verificar si markersMap lo requiere)
        this.markersMap(feed);

        this._selectedMarker();
        this._helpText(feed);
        // this._resetSearch();
        // this._clickToggleFilter();

        if(this.slider){
            this._renderSlider();
            this._clickeableMarkers();
            this._clickeableFeatures();
            this._clickToggleSlider();
        }

        this._urlHash();
        this._setFetureAttributes();
        this._accesibleMenu();

        if(this.fit_bounds_after_filter){
            this.fitBounds();
        }
    };


    /**
     * Establece el valor del search _input hidden_ en el
     * campo de filtros.
     * @param {string} name - El valor a asignar al input de búsqueda.
     * @returns {undefined}
     */
    _setSearchInputValue = (name) => {
        const hiddenInputSelector = `#js-search-input${this.scope_sufix}`;

        if(!hiddenInputSelector){
            this.logger.warn("No se encuentra el input search");
            return;
        }
        const hiddenElement = document.querySelector(hiddenInputSelector);
        hiddenElement.value = name;
    }


    /**
     * Borra los valores del search _input hidden_ en el 
     * campo de filtros.
     * @returns {undefined}
     */
    _clearSearchInput = () => document
        .querySelectorAll(`#js-search-input${this.scope_sufix}`)
        .forEach(element => element.value = "");


    /**
     * Restablece el mapa a su instancia inicial.
     * @summary Reestablace la búsqueda a través del input search o 
     * por filtros.
     * @returns {undefined}
     */
    _resetSearch = () => {  
        document.addEventListener("click", (event) => {
            const target = event.target;

            if(target.matches(`.js-poncho-map-reset${this.scope_sufix}`)){
                event.preventDefault();
                event.stopPropagation();

                this.removeHash();

                try {
                    // Obtengo el elemento text hidden con el valor de la 
                    // búsqueda. En este está impreso el dataset scope de
                    // ponchoSearch.
                    const searchHiddenInputSelector = `#js-search-input${this.scope_sufix}`;
                    const searchHiddenInput = document.querySelector(
                        searchHiddenInputSelector);
                    if(!searchHiddenInput){
                        return;
                    }

                    // Obtengo el input de búsqueda y borro el value.
                    const searchScope = searchHiddenInput.dataset.searchScope;
                    const searchSelector = `#id-poncho-map-search--${searchScope}`;
                    const searchInput = document.querySelector(searchSelector);
                    if(searchInput){
                        searchInput.value = "";
                    }
                } catch (error) {
                    this.logger.error(error);
                }

                try {
                    this._resetFormFilters();
                } catch (error) {
                    this.logger.error(error);
                }
                try {
                    this._filteredData(this.entries);
                } catch (error) {
                    this.logger.error(error);
                }
                try {
                    this._clearSearchInput();
                } catch (error) {
                    this.logger.error(error);
                }
                try {
                    this.resetView();
                } catch (error) {
                    this.logger.error(error);
                }
            }
        });
    };


    /**
     * Cambia la lista de markers en función de la selección de 
     * los filtros en PonchoMapFilter.
     * @TODO Ver el modo de hacer focus sobre el scope
     * @param {Function} callback - La función a ejecutar cuando el valor 
     * del filtro cambie.
     * @returns {undefined}
     */
    filterChange(callback) {
        // Asegura que callback es una función antes de proceder
        if (typeof callback !== 'function') {
            this.logger.error('filterChange requiere una función de callback.');
            return;
        }

        const selector = `.js-filters${this.scope_sufix || ''}`;
        const filterSelects = document.querySelectorAll(selector);
        filterSelects.forEach(element => {
            element.onchange = callback;
        });
    }


    /**
     * Actualiza el estado del checkbox "marcar todos" basado en los checkboxes individuales
     *
     * @param {string} field - El campo del filtro
     * @returns {undefined}
     */
    _updateCheckAllState = (field) => {
        const checkAllCheckbox = document.querySelector(
            `${this.scope_selector} #check-all-${field}`
        );

        if(!checkAllCheckbox) return;

        const inputsSelector = `${this.scope_selector} [id^=id__${field}]`;
        const inputs = Array.from(document.querySelectorAll(inputsSelector));

        if(inputs.length === 0) return;

        const checkedInputs = inputs.filter(input => input.checked);
        const allChecked = checkedInputs.length === inputs.length;
        const noneChecked = checkedInputs.length === 0;

        checkAllCheckbox.checked = allChecked;
        checkAllCheckbox.indeterminate = !allChecked && !noneChecked;
    };


    /**
     * Marca o desmarca todos los filtros
     *
     * @returns {undefined}
     */
    checkUncheckFilters = () => {
        const checkboxesSelector = `${this.scope_selector} .js-select-all-checkbox`;
        const checkboxes = document.querySelectorAll(checkboxesSelector);

        checkboxes.forEach((checkbox) => {
            checkbox.addEventListener("change", () => {
                const field = checkbox.dataset.field;
                const isChecked = checkbox.checked;

                const inputsSelector = `${this.scope_selector} [id^=id__${field}]`;
                const inputs = document.querySelectorAll(inputsSelector);

                inputs.forEach(input => input.checked = isChecked);

                // Remover el estado indeterminate después de cambiar
                checkbox.indeterminate = false;

                this._filteredData();
            });
        });

        // Agregar listeners a los checkboxes individuales para actualizar el estado del "marcar todos"
        const allInputsSelector = `${this.scope_selector} [id^=id__]`;
        const allInputs = document.querySelectorAll(allInputsSelector);

        allInputs.forEach(input => {
            input.addEventListener("change", () => {
                // Extraer el field del id del input (formato: id__field__group__index)
                const idParts = input.id.split("__");
                if(idParts.length >= 2){
                    const field = idParts[1];
                    this._updateCheckAllState(field);

                }
                this._filteredData();

            });
        });

        // Inicializar el estado de todos los checkboxes "marcar todos"
        checkboxes.forEach((checkbox) => {
            const field = checkbox.dataset.field;
            this._updateCheckAllState(field);
        });
    };


    /**
     * imprime el mapa
     */ 
    render = () =>{
        this._addSummary();

        this._hiddenSearchInput();
        this._resetViewButton(); 

        this._menuTheme();
        this._setThemes();

        if(this.filters.length > 0){
            this._filterButton();
            this._filterContainer();
            this._createFilters(this.filters);
        }

        this.tileLayer.addTo(this.map);

        this._filteredData();
        this.filterChange((event) => {
            event.preventDefault();
            this._filteredData();
        });
        this.checkUncheckFilters();

        this._totalsInfo();
        if(this.scroll && this.hasHash()){
            this.scrollCenter();
        }
        
        setTimeout(this.gotoHashedEntry, this.anchor_delay);
        if(this.filters_visible){
            this._filterContainerHeight();
        }
        
        this._setSliderSize();
        this.mapOpacity();
        this.mapBackgroundColor();

        this._listeners();
        this._accesibleExtras();
        
        this.layerViewConf.setVisuals();
        this.setMapAlignment(this.map_align);
        this._resetSearch();
        this._clickToggleFilter();

        this._renderSchema();
    };

};
// end of class

/**
 * PONCHO MAP SEARCH
 * 
 * @summary Busca marcadores 
 * 
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 * @requires leaflet.js,leaflet.markercluster.js,leaflet.css,
 * MarkerCluster.Default.css,MarkerCluster.css, PonchoMap, 
 * PonchoMapFilter
 * @see https://github.com/argob/poncho/blob/master/src/demo/poncho-maps/readme-poncho-maps.md
 * 
 * 
 * MIT License
 * 
 * Copyright (c) 2022 Argentina.gob.ar
 * 
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
class PonchoMapSearch {
    /**
     * Constructor
     * @param {object} instance PonchoMap() o PonchoMapFilter() 
     * @param {object} options Grupo de opciones para el buscador. 
     */
    constructor(instance, options){
        const defaults = {
            scope: false,
            placeholder: "search_placeholder",
            search_fields: instance.search_fields,
            sort: true,
            sort_reverse: false,
            sort_key: "text",
            datalist: true,
            combobox: false,
            combobox_options: false,
            debounce_delay: 300
        };
        this.instance = instance;
        let opts = Object.assign({}, defaults, options);
        this.debounce_delay = opts.debounce_delay;
        this.text = instance.headers.hasOwnProperty(opts.text) ? opts.text : instance.title;
        this.datalist = opts.datalist;
        this.combobox = opts.combobox;
        this.combobox_options = opts.combobox_options;
        this.placeholder = opts.placeholder;
        this.scope = opts.scope;
        this.scope_sufix = `--${this.scope}`;
        this.sort = opts.sort;
        this.sort_reverse = opts.sort_reverse;

        this.search_scope_selector = (
            this.scope ? `[data-scope="${this.scope}"]`: "");
        this.instance.search_fields = opts.search_fields;
        this.instance.accesible_menu_search = [];

        if(this.isSearch()){
            this.instance.accesible_menu_search.push({
                label: "search_data",
                link: `#id-poncho-map-search${this.scope_sufix}`
            });
        }

        this.selectors = {
            datalist: [
                `${this.search_scope_selector} .js-porcho-map-search__list`,
                `${this.search_scope_selector} .js-poncho-map-search__list`
            ].join(","),
            searchInput: `${this.search_scope_selector} .js-poncho-map-search__input`,
            scope: this.search_scope_selector,
            resultItem: `${this.search_scope_selector} .js-pm-search-result-item`,
            submit: `${this.search_scope_selector} .js-poncho-map-search__submit`,
            searchResultContainer:`${this.search_scope_selector} .js-pm-search`
        };
        
        this.cachedDataEntries = [];

        // Cachear selectores para mejorar rendimiento DOM
        this._cachedElements = {
            input: null,
            submit: null,
            filterSearchInput: null,
            searchContainer: null
        };
        this._searchHandlerBound = false;
    };


    /**
     * Crea el render para el template
     * @param {object} entry Entrada de datos json.
     * @returns {string|null} Template renderizado o null si no es válido
     */
    _comboboxLabel = (entry) => {
        if (!this.instance.isObject(this.combobox_options) ||
            this.instance.isEmptyObject(this.combobox_options)) {
            return null;
        }

        const template = this.combobox_options?.template;

        if (!this.combobox_options.hasOwnProperty("template") ||
            this.instance.isEmptyString(template)) {
            return entry[this.text] || null;
        }

        return this.instance.tpl(template, entry, ["*"]);
    }


    /**
     * Cachea las entradas de datos con términos de búsqueda procesados.
     * Filtra valores nulos/vacíos y maneja entradas sin propiedades.
     * @returns {undefined}
     */
    _cacheDataEntries = () => {
        if(!this.combobox){
            return;
        }

        if (!this.instance.entries || this.instance.entries.length === 0) {
            this.cachedDataEntries = [];
            return;
        }

        this.cachedDataEntries = this.instance.entries
            .map(entry => {
                if (!entry.properties) {
                    return null;
                }
                const searhFields = [
                    "name", 
                    ... new Set(this.instance.search_fields)
                ];
                const properties = entry.properties;
                const valuesToSearchIn = searhFields
                    .map(key => properties[key])
                    .filter(value => value !== null && 
                            value !== undefined && value !== "")
                    .map(value => String(value).trim());

                const results = slugify(valuesToSearchIn.join(" "));
                const pm_search_option_template = this._comboboxLabel(properties);

                return {
                    ...properties,
                    results, 
                    pm_search_option_template
                };
            })
            .filter(entry => entry !== null);
    }


    /**
     * Vefifica si está habilitado para hacer búsquedas.
     * @returns 
     */
    isSearch = () => (document.querySelector(this.search_scope_selector) ? 
            true : false);


    /**
     * Ordena un listado de objetos.
     * @param {object} entries - Array de objetos.
     * @param {string} key - Clave por la que se quiere ordenar. 
     * @returns {object} - Entradas ordenadas
     */
    sortData = (entries, key) => {
        let order = entries.sort((a, b) => {
            const clearString = (e) => {
                this.instance.removeAccents(e).toUpperCase()
            };
            if (clearString(a[key]) < clearString(b[key])){
                return -1;
            }
            if (clearString(a[key]) > clearString(b[key])){
                return 1;
            }
            return 0;
        });

        if(this.sort_reverse){
            return order.reverse();
        }      
        return order;
    };


    /**
     * Ejecuta una búsqueda desde un input text
     * @returns {undefined}
     */
    _triggerSearch = () => {
        // Cachear input solo si no está en cache
        if (!this._cachedElements.input) {
            this._cachedElements.input = document.querySelector(this.selectors.searchInput);
        }

        const input = this._cachedElements.input;
        if (!input) {
            return;
        }

        // Actualizar ID y label una sola vez
        const refactoredSelector = `id-poncho-map-search${this.scope_sufix}`;
        if (input.id !== refactoredSelector) {
            const inputLabel = document.querySelector(`[for="${input.id}"]`);
            if (inputLabel) {
                inputLabel.setAttribute("for", refactoredSelector);
            }
            input.id = refactoredSelector;
        }

        // Cachear submit solo si no está en cache
        if (!this._cachedElements.submit) {
            this._cachedElements.submit = document.querySelector(this.selectors.submit);
        }

        const submit = this._cachedElements.submit;
        if (!submit || this._searchHandlerBound) {
            return;
        }

        const eleSelector = `#js-search-input${this.instance.scope_sufix}`;
        this._cachedElements.filterSearchInput = document.querySelector(eleSelector);

        // Marcar que el handler ya fue agregado
        this._searchHandlerBound = true;

        // Agregar event listener una sola vez
        submit.addEventListener("click", (event) => {
            event.preventDefault();

            if (this._cachedElements.filterSearchInput) {
                this._cachedElements.filterSearchInput.value = input.value;
                this._renderSearch(input.value);
            }
        });
    };


    /**
     * Búsca un término en el mapa.
     * 
     * @param {string} term - Término a buscar.
     * @returns {undefined}
     */
    searchTerm = (term) => {

        if(this.instance.isEmptyString(term)){
            this.logger.warn(
                "searchTerm", 
                "El término de búsqueda no puede estar vacío.");
            return;
        }
        
        const hiddenInputselector = `#js-search-input${this.instance.scope_sufix}`;
        const filterValue = document.querySelectorAll(hiddenInputselector);
        filterValue.forEach(element => element.value = term);
        
        const searchInputSelector = `#id-poncho-map-search${this.scope_sufix}`;
        const searchInput = document.querySelectorAll(searchInputSelector);
        searchInput.forEach(element => element.value = term);

        this.instance._resetSearch();
        this._renderSearch(term);
    };


    /**
     * en el keyup copia el value al input hidden de filtros.
     * @returns {undefined}
     */
    _keyup = () => {
        const inputs = document.querySelectorAll(this.selectors.searchInput);

        // Cachear filter_search_input fuera del loop
        const filter_search_input = document.querySelector(
            `#js-search-input${this.instance.scope_sufix}`);

        if (!filter_search_input) {
            return;
        }

        filter_search_input.dataset.searchScope = this.scope;

        // Usar la misma función handler para ambos eventos
        const updateValue = (ele) => {
            filter_search_input.value = ele.value;
        };

        inputs.forEach(ele => {
            ele.addEventListener('keyup', () => updateValue(ele));
            ele.addEventListener('keydown', () => updateValue(ele));
        });
    };


    /**
     * Agrega el placeholder si fué seteado en las opciones.
     * @returns {undefined}
     */
    _placeHolder = () => {
        if(!this.placeholder){
            return "";
        }
        document.querySelectorAll(this.selectors.searchInput)
            .forEach(element => 
                    element.placeholder = this.instance._t(this.placeholder));
    };


    /**
     * Hace una búsqueda basado en el término escrito en el input de
     * búsqueda.
     * @returns {undefined}
     */
    _renderSearch = (term) => {
        if(this.instance.isEmptyString(term)){
            this.logger.error(
                "_renderSearch", 
                "El término de búsqueda no puede estar vacío.");
            return;
        }

        const entries = this.instance._filterData();
        // Renderizo el mapa
        // @see PonchoMap
        this.instance.markersMap(entries); 

        if(this.instance.slider){
            this.instance._renderSlider();
            this.instance._clickeableFeatures();
            this.instance._clickeableMarkers();
            this.instance._clickToggleSlider();
        }

        if(this.instance.hash){
            this.instance._urlHash();
        }
        // Alejo el mapa a su posición por defecto.
        // @see PonchoMap resetView()
        // this.instance.resetView();
        
        // Si la búsqueda encontró una sola entrada, voy a esa
        // entrada y muestro la info, ya sea un popUp o un slider.
        // Si hay más de una entrada muestro los markers y hago 
        // zoom abarcando el límite de todos ellos.
        if(entries.length == 1){
            this.instance.gotoEntry(entries[0].properties[this.instance.id], true, true);
        } else if(term.trim() != "") {
            this.instance.removeHash();
            setTimeout(this.instance.fitBounds, this.instance.anchor_delay);
        }

        this.instance._helpText(entries);
        this.instance._resetSearch();
        // this.instance._clickToggleFilter();
        this.instance._setFetureAttributes();
        this.instance._accesibleMenu();
    };


    /**
     * Agrega options en el claslist del input de búsqueda.
     * ```
     * <datalist>
     *     <option>Agregado 1</option>
     *     <option>Agregado 2</option>
     *     ...
     * </datalist>
     * ```
     * @returns {undefined}
     */
    _addDataListOptions = () => {
        if(!this.datalist){
            return null;
        }

        // Buscar el input una sola vez antes del loop
        const search_input = document.querySelector(this.selectors.searchInput);

        if(!search_input){
            return null;
        }

        const datalist_id = `id-datalist${this.scope_sufix}`;
        search_input.setAttribute("list", datalist_id);
        const fragment = document.createDocumentFragment();

        // Pre-filtrar entradas válidas
        const validEntries = this.instance.filtered_entries.filter(
            e => e.properties && e.properties[this.text]
        );

        // Crear todas las options de una vez
        validEntries.forEach(e => {
            const opt = document.createElement("option");
            opt.value = e.properties[this.text];
            fragment.appendChild(opt);
        });

        // Selector corregido sin el typo
        document.querySelectorAll(this.selectors.datalist)
            .forEach(element => {
                element.id = datalist_id;
                element.replaceChildren(fragment.cloneNode(true));
            });
    };


    /**
     * Agrega el aria role y aria label al grupo de buscador.
     * @accesibility
     * @returns {undefined}
     */
    _searchRegion = () => {
        const element = document.querySelector(this.search_scope_selector);
        if(!element){
            return;
        }
        element.setAttribute("role", "search");
        element.setAttribute("aria-label", this.instance._t("search_aria_label"));
    };


    /**
     * Busca entradas que coincidan con los valores proporcionados.
     * @param {string} values - Término de búsqueda a procesar.
     * @returns {Array} Array de entradas que coinciden con el término de búsqueda.
     */
    findEntries = (values) => {
        const slugifiedTerm = slugify(values);

        return this.cachedDataEntries.filter(entry => {
            return entry.results.includes(slugifiedTerm);
        });
    };


    /**
     * Crea un elemento de lista para un resultado de búsqueda.
     * @param {object} entry - Entrada de datos con las propiedades del marcador.
     * @returns {HTMLElement} Elemento <li> con el enlace del resultado de búsqueda.
     */
    _creatSearchItem = (entry) => {
        const template = entry.pm_search_option_template;

        var searchItem = document.createElement("li");
        searchItem.setAttribute("role", "option");
        searchItem.classList.add("m-y-0", "pm-search-results__option");

        const defaultLabel = entry[ this.text ];
        const url = `${window.location.pathname}#${entry[this.instance.id]}`;

        var a = document.createElement("a");
        a.href = url;
        a.tabIndex = 0;
        a.dataset.name = defaultLabel;
        a.classList.add(
            "js-pm-search-result-item", 
            "pm-search-results__action"
        );
        a.setAttribute("data-entry-id", entry[this.instance.id]);

        if(template){
            a.innerHTML = template;
        } else {
            a.textContent = defaultLabel;
        }

        searchItem.appendChild(a);
        return searchItem;
    };


    /**
     * Define el tamaño del desplegable para las búsquedas.
     * @returns {boolean|string} Clase CSS para el ancho o false si no está configurado
     */
    _comboboxWidth = () => {
        if (!this.combobox_options?.display) {
            return false;
        }

        const AVAILABLE_STYLES = new Set(["expanded", "fit-content"]);
        const DEFAULT_STYLE = "fit-content";
        const styleToApply = this.combobox_options.display;

        if (!AVAILABLE_STYLES.has(styleToApply)) {
            this.instance.logger.warn(
                "_comboboxWidth",
                `El estilo "${styleToApply}" no es válido. Opciones `
                + `disponibles: ${Array.from(AVAILABLE_STYLES).join(", ")}. `
                + `Usando "${DEFAULT_STYLE}" por defecto.`
            );
            return `pm-search-results__${DEFAULT_STYLE}`;
        }

        return `pm-search-results__${styleToApply}`;
    };


    /**
     * Cierra el contenedor de resultados de búsqueda.
     * @returns {undefined}
     */
    _closeSearchResults = () => {
        // Usar el elemento cacheado si existe
        const searchContainer = this._cachedElements.searchContainer ||
                document.querySelector(this.selectors.searchResultContainer);
        if (searchContainer) {
            searchContainer.classList.remove("pm-search-results");
            searchContainer.replaceChildren();
        }
        const searchElement = this._cachedElements.input ||
                document.querySelector(this.selectors.searchInput);
        if (searchElement) {
            searchElement.setAttribute("aria-expanded", "false");
        }
    }


    /**
     * Configura el buscador tipo combobox con funcionalidad de autocompletado.
     * Implementa navegación por teclado (ArrowUp, ArrowDown, Escape) y muestra
     * resultados en tiempo real mientras el usuario escribe.
     * @returns {undefined}
     */
    searcher = () => {
        if(!this.combobox){
            return;
        }

        const maxResults = Math.min(
            Math.max(
                parseInt(this.combobox_options?.max_results,
                10
            ) || 20, 5), 
        50);

        const comboboxWidth = this._comboboxWidth();
        const dataList = document.querySelectorAll(this.selectors.datalist);
        dataList.forEach(ele => ele.remove());

        // Usar elemento cacheado o buscarlo
        const searchElement = this._cachedElements.input ||
                            document.querySelector(this.selectors.searchInput);

        if (!searchElement) {
            return;
        }

        const searchContainerElement = document.querySelector(this.search_scope_selector);
        searchContainerElement.classList.add("pm-search-combobox");

        // Batch DOM writes para mejorar rendimiento
        searchElement.setAttribute("autocomplete", "off");
        searchElement.setAttribute("aria-autocomplete", "list");
        searchElement.setAttribute("aria-expanded", "false" );
        searchElement.setAttribute("aria-haspopup", "listbox");
        searchElement.setAttribute("aria-controls", "js-poncho-results-list");
        searchElement.setAttribute("role", "combobox");

        // Crear y cachear el contenedor de búsqueda
        const searchContainer = document.createElement("div");
        searchContainer.classList.add("js-pm-search");
        searchContainer.setAttribute("aria-live", "polite");
        searchContainer.id = "js-poncho-results-list";

        this._cachedElements.searchContainer = searchContainer;

        const debounceTimer = { current: null };
        const DEBOUNCE_DELAY = this.debounce_delay;

        const parentNode = searchElement.parentElement;
        parentNode.after(searchContainer);

        searchElement.addEventListener("keyup", () => {
            clearTimeout(debounceTimer.current);

            debounceTimer.current = setTimeout(() => {
                searchContainer.classList.remove("pm-search-results");
                if(comboboxWidth){
                    searchContainer.classList.remove(comboboxWidth);
                }
                searchContainer.replaceChildren();
                searchElement.setAttribute("aria-expanded", "false");

                const value = String(searchElement.value);

                if (!value.trim() || value.length < 2) {
                    return;
                }

                const searchResult = this.findEntries(value);
                if(searchResult.length < 1){
                    return;
                }

                const ul = document.createElement("ul");
                // ul.tabIndex = 0;
                ul.classList.add("pm-search-results__listbox");
                ul.setAttribute("role", "listbox");
                const fragment = document.createDocumentFragment();

                for (let i of searchResult.slice(0, maxResults)) {
                    fragment.appendChild(this._creatSearchItem(i));
                }

                ul.appendChild(fragment);
                searchContainer.classList.add("pm-search-results");
                if(comboboxWidth){
                    searchContainer.classList.add(comboboxWidth);
                }

                searchContainer.appendChild(ul);
                searchElement.setAttribute("aria-expanded", "true");
            }, DEBOUNCE_DELAY);
        });

        // Event listener para navegación con teclado en el input
        searchElement.addEventListener("keydown", (e) => {
            if(e.key == "ArrowDown"){
                e.preventDefault();
                const firstAnchor = searchContainer.querySelector(this.selectors.resultItem);
                if(firstAnchor){
                    firstAnchor.focus();
                }
            }
        });

        // Navegación dentro de los resultados de búsqueda
        searchContainer.addEventListener("keydown", (e) => {
            const target = e.target;

            if(e.key == "ArrowDown"){
                e.preventDefault();

                if(target.matches(this.selectors.resultItem)){
                    const currentLi = target.closest("li");
                    const nextLi = currentLi.nextElementSibling;

                    if(nextLi){
                        const nextAnchor = nextLi.querySelector(this.selectors.resultItem);
                        if(nextAnchor){
                            nextAnchor.focus();
                        }
                    }
                }
            }

            if(e.key == "ArrowUp"){
                e.preventDefault();

                if(target.matches(this.selectors.resultItem)){
                    const currentLi = target.closest("li");
                    const prevLi = currentLi.previousElementSibling;

                    if(prevLi){
                        const prevAnchor = prevLi.querySelector(this.selectors.resultItem);
                        if(prevAnchor){
                            prevAnchor.focus();
                        }
                    } else {
                        // Si estamos en el primer elemento, volver al input
                        searchElement.focus();
                    }
                }
            }

            if(e.key == "Tab"){
                if(target.matches(this.selectors.resultItem)){
                    const currentLi = target.closest("li");
                    const nextLi = currentLi.nextElementSibling;

                    // Si no hay siguiente elemento y se presiona Tab (sin Shift)
                    if(!nextLi && !e.shiftKey){
                        this._closeSearchResults();
                    }
                }
            }

            if(e.key == "Escape"){
                this._closeSearchResults();
                searchElement.value = "";
                searchElement.focus();
            }
        });

        // Agregar el listener de clicks aquí
        window.addEventListener("click", (e) => {
            const target = e.target.closest(this.selectors.resultItem);

            if (target) {
                e.preventDefault();

                const id = target.dataset.entryId;
                const name = target.dataset.name;

                this.instance._setSearchInputValue(name);
                searchElement.value = name;

                this._closeSearchResults();
                this.instance.gotoEntry(id, true, true);
            } else if (!searchElement.contains(e.target) && 
                    !searchContainer.contains(e.target)) 
            {
                this._closeSearchResults();
            }
        });
    }


    /**
     * Prepara el componente de búsqueda
     */
    render = () => {
        this._placeHolder();
        this._triggerSearch();
        this._addDataListOptions();
        
        this.instance.filterChange((event) => {
            event.preventDefault();
            this.instance._filteredData();
            this._addDataListOptions();
        })
        this._searchRegion();
        this._keyup();
        this.instance._accesibleMenu();
        this._cacheDataEntries();
        this.searcher();
    }
};

/**
 * Genera el HTML para un resultado de búsqueda con una estructura de plantilla optimizada.
 *
 * @param {Object} data - Objeto con los datos para generar el template
 * @param {string} [data.figure] - URL o ruta de la imagen a mostrar (opcional)
 * @param {string} data.title - Título del resultado (requerido)
 * @param {string[]} data.text - Array de strings con información adicional a mostrar
 * @param {string} [data.separator=", "] - Separador para unir los elementos del array text
 * @returns {string|null} HTML string del elemento generado o null si hay error en validación
 *
 * @example
 * const html = ponchoMapTplSearch({
 *   figure: 'foto',
 *   title: 'nombre',
 *   text: ['provincia', 'localidad', 'direccion'],
 *   separator: ' - '
 * });
 */
function ponchoMapTplSearch(data){
    if (!data || typeof data !== 'object') {
        console.error('tplSearch: data debe ser un objeto válido');
        return null;
    }

    const {figure="", title, text, separator = ", "} = data;

    if (!title || typeof title !== 'string') {
        console.error('tplSearch: title es requerido y debe ser un string');
        return null;
    }

    if (!Array.isArray(text)) {
        console.error('tplSearch: text debe ser un array');
        return null;
    }

    const validText = text.filter(m => m && typeof m === 'string');

    // Contenedor principal
    const container = document.createElement('div');
    container.classList.add('pm-search-result-option');

    // Agregar imagen si existe
    if (figure && typeof figure === 'string') {
        const figureEl = document.createElement('figure');
        figureEl.classList.add('pm-search-result-option__figure');
        const img = document.createElement('img');
        img.src = `{{${figure}}}`;
        img.width = 90;
        img.alt = '';
        img.loading = "lazy";
        img.classList.add('pm-search-result-option__image');
        
        figureEl.appendChild(img);

        const textCondition = `{% '${figureEl.outerHTML}' if ${figure} != '' else '' %}`;
        container.insertAdjacentHTML('beforeend', textCondition);
    }

    // Columna de contenido
    const colDiv = document.createElement('div');
    colDiv.classList.add('pm-search-result-option__text');

    // Título
    const titleP = document.createElement('p');
    titleP.classList.add(
        'm-y-0', 
        'fw-semibold', 
        'opt-name'
    );
    titleP.textContent = `{{${title}}}`;
    colDiv.appendChild(titleP);

    // Texto
    const locationP = document.createElement('p');
    locationP.classList.add(
        'm-y-0', 
        'small', 
        'text-arg-gris-intermedio', 
        'opt-location'
    );

    if (validText.length > 0) {
        const textContent = validText.map(m => `{{${m}}}`).join(separator);
        locationP.textContent = textContent;
    }

    colDiv.appendChild(locationP);
    container.appendChild(colDiv);

    return container.outerHTML;
}

/**
 * PONCHO MAP SCHEMA
 *
 * @summary Genera un schema JSON-LD (schema.org/ItemList) con los
 * marcadores del mapa para mejorar el SEO.
 *
 * @author Agustín Bouillet <abouillet@sicyt.gob.ar>
 * @requires leaflet.js, leaflet.markercluster.js, leaflet.css,
 * MarkerCluster.Default.css, MarkerCluster.css, PonchoMap,
 * PonchoMapFilter
 * @see https://github.com/argob/poncho/blob/master/src/demo/poncho-maps/readme-poncho-maps.md
 *
 *
 * MIT License
 *
 * Copyright (c) 2026 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without
 * restriction, including without limitation the rights to use,
 * copy, modify, merge, publish, distribute, sublicense, and/or
 * sell copies of the Software, and to permit persons to whom the
 * Software is furnished to do so, subject to the following
 * conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
 * OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
 * HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
 * WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
 * FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
 * OTHER DEALINGS IN THE SOFTWARE.
 */
class PonchoMapSchema {
    /**
     * @param {Array} data - Array de features GeoJSON tipo Point.
     * @param {Object} [options={}] - Opciones de configuración.
     * @param {string} [options.summary="Mapa de ubicaciones"] -
     *   Nombre descriptivo del listado para el schema.
     */
    constructor(data, options = {}) {
        const { origin = "", pathname = "" } = location ?? {};
        this.location = `${origin}${pathname}`;

        const defaults = { 
            summary: "Mapa de ubicaciones",
            scope: "pmSchema",
            id_key: "id"
        };
        const opts = Object.assign({}, defaults, options);
        this.summary = String(opts.summary || defaults.summary);
        this.scope = String(opts.scope);
        this.id_key = opts.id_key;
        this.data = data;
    }

    /**
     * Genera el objeto raíz del schema JSON-LD (ItemList).
     *
     * @param {Array} [items=[]] - Lista de elementos ListItem.
     * @returns {Object} Objeto schema.org/ItemList.
     */
    header = (items = []) => {
        if(items.length < 1){
            return false;
        }
        return {
            "@context": "https://schema.org",
            "@type": "ItemList",
            "name": this.summary,
            "itemListElement": items
        }
    };


    /**
     * Crea un elemento ListItem a partir de un feature GeoJSON.
     *
     * Valida que el feature tenga geometría de tipo Point y que
     * sus propiedades incluyan `name` e `id`.
     *
     * @param {number} position - Posición del elemento en la lista.
     * @param {Object} entry - Feature GeoJSON.
     * @returns {Object|undefined} Objeto schema.org/ListItem, o
     *   undefined si el feature no es válido.
     */
    item = (position, entry) => {
        if (!entry?.geometry || !entry?.properties) {
            return;
        }
        if (entry.geometry.type !== "Point") {
            return;
        }
        const [latitude, longitude] = entry.geometry.coordinates;
        const { name } = entry.properties;
        const id = entry.properties[this.id_key];

        if (!name || !id) {
            console.warn(
                "La entrada no tiene 'name' o 'id' en properties.",
                entry
            );
            return;
        }

        const safeId = encodeURIComponent(id);
        return {
            "@type": "ListItem",
            position,
            "item": {
                "@type": "Place",
                name,
                "geo": {
                    "@type": "GeoCoordinates",
                    latitude,
                    longitude
                },
                "url": `${this.location}#${safeId}`
            }
        };
    };


    /**
     * Construye el schema completo como objeto JSON-LD.
     *
     * @returns {Object} Schema JSON-LD listo para serializar.
     */
    schema = () => this.header(this.createItems(this.data));


    /**
     * Recorre el array de datos y genera los ListItem válidos.
     *
     * @param {Array} data - Array de features GeoJSON.
     * @returns {Array} Array de objetos ListItem.
     */
    createItems = (data) =>
        data.reduce((collector, entry, index) => {
            const schemaItem = this.item(index + 1, entry);
            if (schemaItem) {
                collector.push(schemaItem);
            }
            return collector;
        }, []);


    /**
     * Inserta o actualiza el elemento
     * `<script type="application/ld+json">` en el `<head>`.
     *
     * Si ya existe un elemento con id `pmSchema`, actualiza su
     * contenido en lugar de crear uno nuevo.
     *
     * No se ejecuta si la cantidad de features supera
     * `PonchoMapSchema.MAX_FEATURES` (500).
     */
    render = () => {
        if (this.data.length > PonchoMapSchema.MAX_FEATURES) {
            console.warn(
                `PonchoMapSchema: se omite el schema porque el ` +
                `número de features (${this.data.length}) supera ` +
                `el límite de ${PonchoMapSchema.MAX_FEATURES}.`
            );
            return;
        }

        const schema = this.schema();
        if (!schema) {
            return;
        }

        const json = JSON.stringify(schema);
        const existing = document.getElementById("pmSchema");
        if (existing) {
            existing.text = json;
            return;
        }

        const script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = `pmschema__${this.scope}`;
        script.text = json;
        document.head.appendChild(script);
    };
}

/** Máximo de features permitidos para generar el schema. */
PonchoMapSchema.MAX_FEATURES = 1000;


/**
 * PONCHO MAP FILTRO POR PROVINCIAS
 *
 * @summary Assets para configrar poncho map con un geoJSON de provincias.
 *
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 *
 *
 *
 * MIT License
 *
 * Copyright (c) 2023 Argentina.gob.ar
 *
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
const PONCHOMAP_GEOJSON_PROVINCES = "/profiles/argentinagobar/"
        + "themes/contrib/poncho/resources/jsons/"
        + "geo-provincias-argentinas.json";


/**
 * Junta el geoJSON con el JSON de Google Sheet
 *
 * @summary Este objeto no puede estar dentro de la clase porque no se puede
 * utiliar `this` antes de `super()` en ES6.
 *
 * @param {object} geoProvinces GeoJSON
 * @param {object} entries JSON con entradas por provincia.
 * @returns {object}
 */
const ponchoMapProvinceMergeData = (geoProvinces={}, entries=[],
                                    provinceIndex="provincia") => {

    if (!geoProvinces || !geoProvinces.hasOwnProperty("features")) {
        throw new Error(
            "Formato de datos inválido."
        );
    }

    const entriesMap = new Map();
    entries.forEach(entry => {
        if (entry && entry[provinceIndex]) {
            const entryTerm = slugify(entry[provinceIndex]);
            entriesMap.set(entryTerm, entry);
        }
    });

    const newFeatures = [];

    geoProvinces.features.forEach(feature => {
        if (!feature.properties || 
            (!feature.properties.fna && !feature.properties.nam)) {
            return;
        }

        // Nombre de provincia antecedidos por: "Provincia de", 
        // ej. "Provincia de Buenos Aires" 
        const fnaTerm = (feature.properties.fna ? 
                slugify(feature.properties.fna) : null);
        // Nombre de provincia, ej. "Buenos Aires" 
        const namTerm = (feature.properties.nam ? 
                slugify(feature.properties.nam) : null);

        // Búsqueda en el Mapa
        let jsonEntry = null;
        if (fnaTerm && entriesMap.has(fnaTerm)) {
            jsonEntry = entriesMap.get(fnaTerm);
        } else if (namTerm && entriesMap.has(namTerm)) {
            jsonEntry = entriesMap.get(namTerm);
        }

        // Si no existe la provincia en el JSON, y tiene un nombre, lo descartamos
        if (!jsonEntry && (feature.properties.fna || feature.properties.nam)) {
            return;
        }

        if (jsonEntry) {
            // definido un key _color_, usa el color en el fill.
            if (jsonEntry.color && !feature.properties["pm-type"]) {
                feature.properties.stroke = ponchoColor(jsonEntry.color);
            }
            
            // Remuevo la propiedad interactive del json para que no se interponga
            const entryToMerge = {...jsonEntry};
            if (feature.properties["pm-interactive"] === "n" && 
                entryToMerge["pm-interactive"] !== "n") {
                delete entryToMerge["pm-interactive"];
            }
            Object.assign(feature.properties, entryToMerge);
        }

        newFeatures.push(feature);
    });

    geoProvinces.features = newFeatures;
    
    return geoProvinces;
};


/**
 * Remueve estilos toggle del select y el contenedor del mapa
 * 
 * @summary 
 * Cuando la opción sea verdadera (true en inglés), y  el viewport o 
 * tamaño del display, sea inferior a los 992 píxeles de ancho; 
 * el componente html, select, con el listado de provincias se mostrará, 
 * mientras que el mapa permanecerá oculto. 
 * 
 * Cuando la opción sea falsa (false en inglés), tanto el componente 
 * html, select, como el mapa estarán visibles en todo momento.
 * 
 * @todo Este objeto no puede estar dentro de la clase porque no se puede
 * utiliar `this` antes de `super()` en ES6.
 * @returns {undefined}
 */
const ponchoMapProvinceCssStyles = flag => {
    if(typeof flag !== "boolean"){
        return
    }

    if(flag){
        return;
    }
    
    const classToRemove = [
        "poncho-map-province__toggle-map",
        "poncho-map-province__toggle-element"
    ];

    const selector = classToRemove.map(cls => `.${cls}`).join(",");
    document.querySelectorAll(selector).forEach(ele => {
        ele.classList.remove(...classToRemove);
    });
};


class PonchoMapProvinces extends PonchoMapFilter {
    constructor(geoProvinces, entries, options){

        const defaultOptions = {
            map_align: "left",
            slider_size: "default",
            fit_bounds: true,
            hide_select: false,
            initial_entry: false,
            map_init_options: {
                boxZoom: false,
                doubleClickZoom: false,
                scrollWheelZoom: false,
                zoomControl: true,
                zoomSnap: 0.1,
            },
            map_layers: false,
            map_view:[-40.47815508388363, -62.802101128049806],
            map_zoom: 4.4,
            overlay_image: true,
            overlay_image_bounds: [
                [ -20.70565857951651, -24.50543849552044 ],
                [ -88.20759652502107, -74.4619171280653 ]
            ],
            overlay_image_opacity: 0.8,
            overlay_image_url: 
                "/profiles/argentinagobar/themes/contrib/poncho/img/map-shadow-antartida.png",
            province_index: "provincia",
            random_entry: false,
            slider: true,
            toggle_select: true,
            tooltip: true,
            tooltip_options: {
                className: "leaflet-tooltip-own",
                direction: "auto",
                offset: [0, -3],
                opacity: 1,
                permanent: false,
                sticky: true,
            },
        };
        // Merge options
        let opts = Object.assign({}, defaultOptions, options);
        ponchoMapProvinceCssStyles(opts.toggle_select);

        // PonchoMapFilter instance
        const mergedJSONs = ponchoMapProvinceMergeData(
            geoProvinces, entries, opts.province_index
        );

        super(mergedJSONs, opts);

        this.initialEntry = opts.initial_entry;
        this.randomEntry = opts.random_entry;
        this.overlayImage = opts.overlay_image;
        this.overlayImageUrl = opts.overlay_image_url;
        this.overlayImageBounds = opts.overlay_image_bounds;
        this.overlayImageOpacity = opts.overlay_image_opacity;
        this.mapView = opts.map_view;
        this.toggleSelect = opts.toggle_select;
        this.hideSelect = opts.hide_select;
        this.fitToBounds = opts.fit_bounds

    }


    /**
     * Ordena un array por uno de sus keys.
     * @param {object} obj Objeto a ordenar.
     * @param {integer} key Posición del array.
     * @param {object} obj Objeto ordenado.
     */
    sortObject = (obj, key=0) => obj.sort((a, b) => {
        const valA = a[key].toUpperCase();
        const valB = b[key].toUpperCase();
        if (valA > valB) {
            return 1;
        }
        if (valA < valB) {
            return -1;
        }
        return 0;
    });


    /**
     * Oculta el select
     * @param {*} status 
     * @returns 
     */
    hideSelectProvinces = status => {
        if(typeof status != "boolean"){
            return;
        }

        const selector = `[data-scope-related="${this.scope}"]`;
        const obj = document.querySelectorAll(selector);
        obj.forEach(element => {
            element.style.display = (this.hideSelect ? "none" : "");
        });
    }


    /**
     * Retorna un valor aleatório.
     * @param {object} list Listado de provincias
     * @returns {object}
     */
    _randomEntry = list => {
        return list[Math.floor(Math.random()*list.length)][0];
    };


    /**
     * Retorna un array con clave y valor de provincias argentinas
     * @param {object} geoJSON Objeto geoJSON con los features por provincia
     * @param {string} idKey Key del propertie que se usa como id.
     * @returns {object}
     */
    _provincesFromGeoJSON = (geoJSON, idKey) => {
        let prov = {};
        geoJSON.features.map(p => {
            const {
                name=false,
                "pm-interactive":pmInteractive=false} = p.properties;

            if(pmInteractive === "n" || !name){
                return false;
            }
            prov[p.properties[idKey]] = name;
        }).filter(Boolean);

        let provincesToList = this.sortObject( Object.entries(prov), 1);
        return provincesToList;
    };


    /**
     * Imprime la región según las opciones de precedencia.
     * @param {string} prov Id de provincia
     * @returns {undefined}
     */
    _selectedEntry = prov => {
        const hash = window.location.hash.replace("#", "");
        let selected = "";
        if(hash){
            selected = hash;
        } else if(this.initialEntry){
            selected = this.initialEntry;
        } else if(this.randomEntry){
            selected = this._randomEntry(prov);
        }
        return selected;
    }


    /**
     * Crea los options para el select de provincias
     * @param {object} map 
     * @returns {object}
     */
    _setSelectProvinces = map => {
        const hash = window.location.hash.replace("#", "");
        const prov = this._provincesFromGeoJSON(map.geoJSON, map.id);
        const selected = this._selectedEntry(prov);

        // Creo los options
        const selectProvinces = document.getElementById("id_provincia");
        const optionsSelect = [["", "Elegí una provincia"], ...prov];
        optionsSelect.forEach(province => {
            const option = document.createElement("option");

            if(province[0] === selected){
                option.setAttribute("selected", "selected");
            }
            option.value = province[0];
            option.textContent = province[1];
            selectProvinces.appendChild(option);
        });
        return {object: selectProvinces, selected: selected};         
    };


    /**
     * Selected option cuando selecciono un polígono
     * @param {object} map Objeto return ponchoMap 
     */
    _selectedPolygon = map => {
        map.map.eachLayer(layer => {
            layer.on("keypress click", (e) => {
                if( e?.target?.feature?.properties ){
                    const {id} = e.target.feature.properties;
                    document.getElementById("id_provincia").value = id;
                }
            });
        })
    }


    /**
     * Crea el listener para la interacción del select con el mapa.
     * @param {object} map 
     */
    _selectProvinces = map => {
        this._selectedPolygon(map);

        // Arma el select con las provincias
        const selectProvinces = this._setSelectProvinces(map);

        if(selectProvinces.selected){
            map.gotoEntry(selectProvinces.selected)
        }

        // cambia los datos de la provincia 
        selectProvinces.object.addEventListener("change", e => {
            map.gotoEntry(e.target.value);
            e.value = selectProvinces.selected
        });
    };


    /**
     * Implementa una imagen sobre el mapa
     * @returns {undefined}
     */
    _overlayImage = () => {
        if(!this.overlayImageUrl){
            return;
        }

        if(typeof this.overlayImageUrl !== "string"){
            console.error("Hubo un problema con la ruta o nombre de la imagen");
            return;
        }

        if(typeof this.overlayImageOpacity !== "number"){
            console.error("El valor de la opacidad debe ser un número.");
            return;
        }

        L.imageOverlay(
            this.overlayImageUrl, this.overlayImageBounds, 
            {opacity: this.overlayImageOpacity}
        ).addTo(this.map);
    }


    /**
     * imprime el mapa
     */ 
    renderProvinceMap = () =>{
        this.hideSelectProvinces(this.hideSelect);
        this._overlayImage();

        this.render(); // Imprime PonchoMapsFilter
        if(this.fitToBounds){
            this.fitBounds();
        }
        this._selectProvinces(this);
    };
}
// end class

/**
 * TRANSLATE
 * 
 * @summary Traductor de cadenas de texto
 * 
 * @author Agustín Bouillet <bouilleta@jefatura.gob.ar>
 * 
 * 
 * MIT License
 * 
 * Copyright (c) 2023 Argentina.gob.ar
 * 
 * Permission is hereby granted, free of charge, to any person
 * obtaining a copy of this software and associated documentation
 * files (the "Software"), to deal in the Software without restriction,
 * including without limitation the rightsto use, copy, modify, merge,
 * publish, distribute, sublicense, and/or sell copies of the Software,
 * and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be
 * included in all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
 * EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
 * MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 * NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS
 * BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN
 * ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
class TranslateHTML {
    ATTRIBUTES = [
        "title", "placeholder", "alt", "value", "href", "src", "html.lang"
    ];

    /**
     * @param {object} dictionary Objeto con diccionario de terminos 
     * a traducir.
     * @param {object} attributes Objeto con diccionario de terminos 
     * a traducir.
     */
    constructor(dictionary = [], attributes = []) {
        this.dictionary = this.sortByLength(dictionary);
        this.attributes = (attributes.length ? attributes : this.ATTRIBUTES);
    }


    /**
     * Ordena los términos
     * 
     * @summary Ordena el diccionario de mayor a menor según el total de 
     * caracteres de cada término.
     * @param {object} obj Listado a ordenar
     * @returns {object} Listado ordenado
     */
    sortByLength = obj => {
        obj.sort((a, b) => {
            if (a[0].length > b[0].length) {
                return -1;
            } else if (a[0].length < b[0].length) {
                return 1;
            } else {
                return a[0] - b[0];
            }
        });
        return obj;
    };


    /**
     * Traduce atributos html
     * 
     * @param {object} dictionary Objeto con texto a buscar y reemplazo.
     * @summary Traduce el listado parado en el constructor o admite 
     * un listado por parámetros. 
     * @example 
     * const list = [
     *     ["traducir", "translate"]
     * ] 
     * (new TranslateHTML).translateAttributes(list)
     */
    translateAttributes = (dictionary=false) => {
        const dict = (dictionary ? dictionary : this.dictionary);
        this.attributes.forEach((item) => {

            const attrDef = item.split(".").slice(-2);
            const tag = (attrDef.length === 2 ? attrDef[0] : "");
            const attr = (attrDef.length === 2 ? attrDef[1] : attrDef[0]);

            dict.forEach(translate => {
                
                console.log(`${tag}[${attr}='${translate[0]}']`, translate[1])
                
                document
                    .querySelectorAll(`${tag}[${attr}='${translate[0]}']`)
                    .forEach(t => (t[attr] = translate[1]));
            });
        });
    };


    /**
     * Traduce una cadena de texto dentro de cualquier etiqueta HTML.
     * 
     * @param {string} search Cadena de texto a buscar
     * @param {string} replacement Cadena de texto con la traducción
     * @example
     * (new TranslateHTML).translateHTML("traducir", "translate")
     */
    translateHTML = (search, replacement) => {
        var xpathResult = document.evaluate(
            "//*/text()",
            document,
            null,
            XPathResult.ORDERED_NODE_ITERATOR_TYPE,
            null
        );
        var results = [];
        var res;
        while ((res = xpathResult.iterateNext())) {
            results.push(res);
        }
        results.forEach((res) => {
            var newTextContent = res.textContent.replace(search, replacement);
            if (newTextContent !== res.textContent) {
                var newNode = document.createTextNode(newTextContent);
                res.parentNode.replaceChild(newNode, res);
            }
        });
    };


    /**
     * Traduce el diccionario de términos
     */
    translate = () => {
        this.dictionary.forEach((t) => {
            const re = new RegExp(t[0], "g");
            this.translateHTML(re, t[1]);
        });
    };
}

