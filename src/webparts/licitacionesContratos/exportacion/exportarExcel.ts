import { Workbook } from 'exceljs';

import type { IConfiguracionExcel }
    from './IConfiguracionExcel';


export const exportarExcel = async <T>(

    configuracion: IConfiguracionExcel<T>

): Promise<void> => {

    // 1. Crear el libro

    const libro = new Workbook();

    libro.creator = 'Dienst Consulting';

    libro.created = new Date();


    // 2. Crear la hoja de resultados

    const hoja = libro.addWorksheet(
        configuracion.nombreHoja
    );


    // 3. Configurar las columnas

    hoja.columns = configuracion.columnas.map(
        columna => ({

            header: columna.encabezado,

            width: columna.ancho ?? 20,

            style: {

                numFmt: columna.formato ?? 'General'

            }

        })
    );


    // 4. Incorporar los registros

    configuracion.datos.forEach(registro => {

        const valores = configuracion.columnas.map(
            columna => columna.obtenerValor(registro)
        );

        hoja.addRow(valores);

    });


    // 5. Aplicar estilos al encabezado

    const encabezado = hoja.getRow(1);

    encabezado.height = 28;

    encabezado.eachCell(celda => {

        celda.font = {

            bold: true,

            color: { argb: 'FFFFFFFF' }

        };

        celda.fill = {

            type: 'pattern',

            pattern: 'solid',

            fgColor: { argb: 'FF078C87' }

        };

        celda.alignment = {

            vertical: 'middle',

            horizontal: 'left',

            wrapText: true

        };

    });


    // 6. Aplicar estilos a los registros

    hoja.eachRow((fila, numeroFila) => {

        if (numeroFila === 1) {

            return;

        }

        fila.eachCell(
            { includeEmpty: true },

            celda => {

                celda.font = {

                    color: { argb: 'FF345574' },

                    size: 11

                };

                celda.alignment = {

                    vertical: 'middle'

                };

                if (numeroFila % 2 === 0) {

                    celda.fill = {

                        type: 'pattern',

                        pattern: 'solid',

                        fgColor: { argb: 'FFF1F6F7' }

                    };

                }

            }
        );

    });


    // 7. Incorporar autofiltros

    hoja.autoFilter = {

        from: {

            row: 1,

            column: 1

        },

        to: {

            row: 1,

            column: configuracion.columnas.length

        }

    };


    // 8. Inmovilizar el encabezado

    hoja.views = [

        {

            state: 'frozen',

            ySplit: 1

        }

    ];


    // 9. Crear la hoja de configuración

    const hojaConfiguracion =
        libro.addWorksheet('Configuración');

    hojaConfiguracion.columns = [

        {

            header: 'Parámetro',

            width: 35

        },

        {

            header: 'Valor',

            width: 65

        }

    ];

    hojaConfiguracion.addRow([

        'Informe',

        configuracion.titulo

    ]);

    hojaConfiguracion.addRow([

        'Fecha de exportación',

        new Date().toLocaleString('es-AR')

    ]);

    hojaConfiguracion.addRow([

        'Cantidad de registros',

        configuracion.datos.length

    ]);

    configuracion.parametros?.forEach(parametro => {

        hojaConfiguracion.addRow([

            parametro.nombre,

            parametro.valor

        ]);

    });

    hojaConfiguracion.getRow(1).font = {

        bold: true,

        color: { argb: 'FFFFFFFF' }

    };

    hojaConfiguracion.getRow(1).fill = {

        type: 'pattern',

        pattern: 'solid',

        fgColor: { argb: 'FF078C87' }

    };


    // 10. Generar el archivo Excel

    const buffer = await libro.xlsx.writeBuffer();

    const archivo = new Blob(

        [new Uint8Array(buffer)],

        {

            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'

        }

    );


    // 11. Descargar el archivo

    const url = URL.createObjectURL(archivo);

    const enlace = document.createElement('a');

    enlace.href = url;

    enlace.download =
        configuracion.nombreArchivo.endsWith('.xlsx')
            ? configuracion.nombreArchivo
            : `${configuracion.nombreArchivo}.xlsx`;

    document.body.appendChild(enlace);

    enlace.click();

    document.body.removeChild(enlace);

    window.setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 1000);

};