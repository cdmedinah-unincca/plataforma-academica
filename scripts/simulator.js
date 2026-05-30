(function () {
    // -------------------- TRANSISTOR (simulacion de interruptor por luz) ------------
    const lightSlider = document.getElementById('transistorLight');
    const lightValSpan = document.getElementById('transLightValue');
    const transistorBulb = document.getElementById('transistorBulb');
    const transistorStateSpan = document.getElementById('transistorState');

    function updateTransistorSim() {
        let light = parseFloat(lightSlider.value);
        let isDark = light < 42;   // umbral noche
        if (isDark) {
            transistorBulb.classList.add('on');
            transistorStateSpan.innerText = "💡 ENCENDIDO (transistor saturación)";
            if (light < 20) lightValSpan.innerText = `🌙 Noche cerrada (${light}%) → Transistor activo`;
            else lightValSpan.innerText = `🌆 Atardecer (${light}%) → Lámpara ON`;
        } else {
            transistorBulb.classList.remove('on');
            transistorStateSpan.innerText = "⚫ APAGADO (transistor en corte)";
            if (light > 75) lightValSpan.innerText = `☀️ Día brillante (${light}%) → Transistor OFF`;
            else lightValSpan.innerText = `🌥️ Luz diurna (${light}%) → LED apagado`;
        }
    }
    lightSlider.addEventListener('input', updateTransistorSim);

    // -------------------- CIRCUITO INTEGRADO (555 oscilador) -----------------------
    const freqSlider = document.getElementById('icFreq');
    const freqSpan = document.getElementById('freqValue');
    const icBulb = document.getElementById('icBulb');
    const icStateSpan = document.getElementById('icState');
    let intervalIc = null;
    let icLedState = false;

    function updateIcBlinker() {
        let freq = parseFloat(freqSlider.value);
        if (freq < 0.4) freq = 0.4;
        let periodMs = 1000 / freq;
        let half = Math.max(periodMs / 2, 20);
        if (intervalIc) clearInterval(intervalIc);

        intervalIc = setInterval(() => {
            icLedState = !icLedState;
            if (icLedState) {
                icBulb.classList.add('on');
                icStateSpan.innerText = "🔴 SALIDA HIGH (pulso)";
            } else {
                icBulb.classList.remove('on');
                icStateSpan.innerText = "⚫ SALIDA LOW (pausa)";
            }
        }, half);

        if (freq < 1.2) freqSpan.innerText = `${freq.toFixed(1)} Hz (intermitente lento - alarmas)`;
        else if (freq < 3.5) freqSpan.innerText = `${freq.toFixed(1)} Hz (parpadeo normal - señal)`;
        else freqSpan.innerText = `${freq.toFixed(1)} Hz (rápido - efecto emergencia)`;
    }

    freqSlider.addEventListener('input', () => {
        updateIcBlinker();
    });

    // inicializaciones
    updateTransistorSim();
    updateIcBlinker();

    window.addEventListener('beforeunload', () => {
        if (intervalIc) clearInterval(intervalIc);
    });
})();