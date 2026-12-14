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