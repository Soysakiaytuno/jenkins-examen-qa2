import PaginaBase from './paginaBase.js';

const MESES_ES = [
    'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
    'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
];

class FinalizarCompraPage extends PaginaBase {
    get tituloPantalla() { return this.porId('titulo-pantalla'); }
    get inputQuienRecibe() { return this.porId('envio-quien-recibe'); }
    get inputDireccion() { return $('(//android.widget.EditText)[2]'); }
    get inputNotas() { return this.porId('despacho-notas-input'); }
    get selectorZona() { return this.porId('entrega-zona'); }
    get btnElegirFecha() { return this.porId('entrega-fecha'); }
    get btnMesSiguiente() { return this.porId('mes-siguiente'); }
    get btnCerrarCalendario() { return $('~Cerrar el calendario'); }
    get radioManana() { return $('~Horario de la mañana'); }
    get radioTarde() { return this.porId('entrega-por-la-tarde'); }
    get btnConfirmarPedido() { return $('~Confirmar pedido'); }
    get cantidadPedidos() { return this.porId('pedidos-cantidad'); }

    opcionZona(nombreZona) {
        return $(`~Opción ${nombreZona}`);
    }

    botonDiaDisponible(dia, mesNombre) {
        return $(`~Día ${dia} de ${mesNombre}, disponible`);
    }

    calcularFechaEntrega(dias) {
        const hoy = new Date();
        const objetivo = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + dias);
        // La tienda entrega de lunes a sábado; si cae domingo (0), pasa a lunes
        if (objetivo.getDay() === 0) {
            objetivo.setDate(objetivo.getDate() + 1);
        }
        return {
            dia: objetivo.getDate(),
            mesIndex: objetivo.getMonth(),
            mesNombre: MESES_ES[objetivo.getMonth()],
            mesActualIndex: hoy.getMonth(),
            textoFecha: `${String(objetivo.getDate()).padStart(2, '0')}/${String(objetivo.getMonth() + 1).padStart(2, '0')}/${objetivo.getFullYear()}`,
        };
    }

    async completarDatosYConfirmar({
        direccion = 'Calle Prueba 123, Zona Central',
        zona = 'Villa Aurora',
        diasEntrega = 5,
    } = {}) {
        await this.tituloPantalla.waitForDisplayed({ timeout: 10000 });
        await expect(this.tituloPantalla).toHaveText('Finalizar compra');

        // 1. Dirección
        await this.esperarYEscribir(this.inputDireccion, direccion);
        await this.ocultarTecladoSiEstaVisible();

        // 2. Zona
        await this.esperarYClickear(this.selectorZona);
        await this.esperarYClickear(this.opcionZona(zona));

        // 3. Fecha de entrega (hoy + diasEntrega)
        const fecha = this.calcularFechaEntrega(diasEntrega);
        await this.esperarYClickear(this.btnElegirFecha);
        if (fecha.mesIndex !== fecha.mesActualIndex) {
            await this.esperarYClickear(this.btnMesSiguiente);
        }
        await this.esperarYClickear(this.botonDiaDisponible(fecha.dia, fecha.mesNombre));
        if (await this.esVisible(this.btnCerrarCalendario, 1500)) {
            await this.esperarYClickear(this.btnCerrarCalendario);
        }

        // 4. Franja horaria
        if (!(await this.esVisible(this.radioManana, 2000))) {
            await this.desplazarseHastaTexto('Mañana (09:00 - 13:00)');
        }
        await this.esperarYClickear(this.radioManana);

        // 5. Confirmar pedido
        if (!(await this.esVisible(this.btnConfirmarPedido, 2000))) {
            await this.desplazarseHastaTexto('Confirmar pedido');
        }
        await this.esperarYClickear(this.btnConfirmarPedido);

        return fecha.textoFecha;
    }

    async verificarPedidoConfirmado() {
        await this.tituloPantalla.waitForDisplayed({ timeout: 15000 });
        await expect(this.tituloPantalla).toHaveText('Mis pedidos');
        await expect(this.cantidadPedidos).toBeDisplayed();
        const estadoPendiente = $('android=new UiSelector().text("Pendiente")');
        await expect(estadoPendiente).toBeDisplayed();
    }
}

export default new FinalizarCompraPage();
