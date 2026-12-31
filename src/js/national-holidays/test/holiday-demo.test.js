const { execFileSync } = require('node:child_process');
const path = require('node:path');

const demo = path.resolve(__dirname, '../demo/js/main.js');
const calendarModule = path.resolve(__dirname, '../src/js/national-holidays.js');

// Each child starts with a fixed local timezone. The complete browser demo
// script is loaded; its initCalendar() runs with a synthetic JSON-LD response
// and the real calendar's date parser, without requests outside this process.
const script = `
    const fs = require('node:fs');
    const vm = require('node:vm');
    const { calendar } = require(process.argv[2]);

    const dates = ['2026-01-01', '2026-07-09', '2026-12-31'];
    const data = {
        inLanguage: 'es-AR',
        mainEntity: {
            itemListElement: dates.map((startDate) => ({
                item: {
                    startDate,
                    name: 'Feriado de prueba',
                    additionalProperty: { value: 'inamovible' }
                }
            }))
        }
    };
    let rendered;
    const context = vm.createContext({
        HOLIDAY_CALENDAR_SETTINGS: {
            years_limit: 7,
            service_url: 'https://example.test/feriados.json'
        },
        document: {
            addEventListener() {},
            createElement() { return {}; },
            head: { appendChild() {} },
            querySelectorAll() { return []; }
        },
        window: { location: { origin: 'https://example.test' } },
        URL,
        console,
        fetch_json: async () => data,
        headStyle() {},
        calendar: {
            dictionary: { es: {} },
            render(options) {
                rendered = options.markers.es.map(marker => ({
                    date: marker.date,
                    calendarDate: calendar.parseDate(marker.date).dateObject
                        .toISOString().slice(0, 10)
                }));
            }
        }
    });

    vm.runInContext(fs.readFileSync(process.argv[1], 'utf8'), context);
    (async () => {
        await context.initCalendar(2026, 'es');
        process.stdout.write(JSON.stringify({
            rendered,
            leapDay: context.formatDate('2024-02-29')
        }));
    })().catch(error => {
        console.error(error);
        process.exitCode = 1;
    });
`;

test.each([
    'America/Argentina/Buenos_Aires',
    'UTC',
    'Asia/Tokyo',
    'America/Los_Angeles'
])('initCalendar preserves civil holiday dates in %s', (timezone) => {
    const output = execFileSync(process.execPath, ['-e', script, demo, calendarModule], {
        env: { ...process.env, TZ: timezone },
        encoding: 'utf8'
    });

    expect(JSON.parse(output)).toEqual({
        rendered: [
            { date: '01/01/2026', calendarDate: '2026-01-01' },
            { date: '09/07/2026', calendarDate: '2026-07-09' },
            { date: '31/12/2026', calendarDate: '2026-12-31' }
        ],
        leapDay: '29/02/2024'
    });
});
