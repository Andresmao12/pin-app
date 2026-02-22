const selectedDigits = new Set();

// Crear botones de dígitos
const toggleContainer = document.getElementById('digitToggles');
for (let i = 0; i <= 9; i++) {
    const btn = document.createElement('button');
    btn.className = 'digit-btn';
    btn.textContent = i;
    btn.dataset.digit = String(i);
    btn.onclick = () => toggleDigit(btn, String(i));
    toggleContainer.appendChild(btn);
}

// Botón "todos"
const allBtn = document.createElement('button');
allBtn.className = 'btn-ghost';
allBtn.style.fontSize = '11px';
allBtn.style.padding = '6px 14px';
allBtn.textContent = 'Todos';
allBtn.onclick = selectAll;
toggleContainer.appendChild(allBtn);

function toggleDigit(btn, d) {
    if (selectedDigits.has(d)) {
        selectedDigits.delete(d);
        btn.classList.remove('active');
    } else {
        selectedDigits.add(d);
        btn.classList.add('active');
    }
    updateCount();
}

function selectAll() {
    document.querySelectorAll('.digit-btn').forEach(btn => {
        selectedDigits.add(btn.dataset.digit);
        btn.classList.add('active');
    });
    updateCount();
}

function updateCount() {
    const n = selectedDigits.size;
    document.getElementById('selCount').textContent =
        n === 0 ? '' : `${n} dígito${n !== 1 ? 's' : ''} seleccionado${n !== 1 ? 's' : ''} — P(${n},4) posible${n >= 4 ? 's' : 's (necesitas ≥ 4)'}`;
}

// Mostrar/ocultar campo de filtro
document.getElementById('filtro').addEventListener('change', function () {
    document.getElementById('valorFiltroGroup').style.display =
        this.value ? 'flex' : 'none';
});

async function generar() {
    const digitos = Array.from(selectedDigits).join('');
    const filtro = document.getElementById('filtro').value;
    const valorFiltro = document.getElementById('valorFiltro').value.trim();

    document.getElementById('errorMsg').classList.remove('visible');
    document.getElementById('resultsPanel').classList.remove('visible');
    document.getElementById('loading').classList.add('visible');

    try {
        const res = await fetch('/api/generar', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ digitos, filtro, valor_filtro: valorFiltro })
        });

        const data = await res.json();
        document.getElementById('loading').classList.remove('visible');

        if (!res.ok) {
            const err = document.getElementById('errorMsg');
            err.textContent = data.error;
            err.classList.add('visible');
            return;
        }

        mostrarResultados(data);

    } catch (e) {
        document.getElementById('loading').classList.remove('visible');
        const err = document.getElementById('errorMsg');
        err.textContent = 'Error al conectar con el servidor.';
        err.classList.add('visible');
    }
}

function mostrarResultados(data) {
    document.getElementById('resultsCount').innerHTML =
        `${data.total} <span>PINs encontrados</span>`;

    const grid = document.getElementById('pinGrid');
    grid.innerHTML = '';

    const slice = data.pines.slice(0, 2000);
    slice.forEach((pin, i) => {
        const tag = document.createElement('div');
        tag.className = 'pin-tag';
        tag.textContent = pin;
        tag.style.animationDelay = `${Math.min(i * 1, 200)}ms`;
        grid.appendChild(tag);
    });

    if (data.pines.length > 2000) {
        const more = document.createElement('div');
        more.className = 'pin-tag';
        more.style.color = 'var(--muted)';
        more.style.borderStyle = 'dashed';
        more.textContent = `+${data.pines.length - 2000} más...`;
        grid.appendChild(more);
    }

    document.getElementById('resultsPanel').classList.add('visible');
    document.getElementById('resultsPanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function copiarTodos() {
    const pins = Array.from(document.querySelectorAll('.pin-tag'))
        .map(t => t.textContent).join('\n');
    navigator.clipboard.writeText(pins).then(() => alert('¡PINs copiados al portapapeles!'));
}

function limpiar() {
    selectedDigits.clear();
    document.querySelectorAll('.digit-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('filtro').value = '';
    document.getElementById('valorFiltroGroup').style.display = 'none';
    document.getElementById('valorFiltro').value = '';
    document.getElementById('resultsPanel').classList.remove('visible');
    document.getElementById('errorMsg').classList.remove('visible');
    updateCount();
}