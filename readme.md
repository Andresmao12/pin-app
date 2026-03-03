# 🔐 PIN Numérico Sin Repetición — Flask Backend

Proyecto académico para **Matemáticas Discretas II**.  

Aplicación web desarrollada con **Flask + Python** que permite:

- 📊 Analizar combinaciones mediante **permutaciones sin repetición**
- 🔢 Calcular resultados teóricos con fórmulas combinatorias
- ⚙️ Generar PINs dinámicamente según dígitos seleccionados
- 🎯 Aplicar filtros personalizados sobre los PINs generados

---

## 📚 Conceptos Matemáticos Aplicados

El proyecto utiliza **permutaciones sin repetición**, definidas como:

\[
P(n, r) = \frac{n!}{(n-r)!}
\]

En este caso:

- Se trabaja con los dígitos `{0,1,2,3,4,5,6,7,8,9}`
- Se generan PINs de **4 dígitos distintos**
- Se utiliza la función `math.perm(n, r)` de Python

### 📊 Cálculos implementados

1. **Total de PINs distintos**
   ```
   P(10,4) = 10 × 9 × 8 × 7 = 5040
   ```

2. **PINs que empiezan con dígito par**
   ```
   5 × P(9,3) = 5 × 504 = 2520
   ```

3. **PINs que contienen el dígito 7**
   ```
   5040 − P(9,4) = 5040 − 3024 = 2016
   ```

---

## 🏗️ Tecnologías Utilizadas

- **Backend:** Python 3 + Flask  
- **Frontend:** HTML5, CSS3, JavaScript  
- **Motor matemático:** `itertools.permutations`  
- **Renderizado dinámico:** Jinja2  

---

## 📂 Estructura del Proyecto

```
PIN-Generator/
│
├── app.py
├── templates/
│   └── index.html
├── static/
│   ├── styles.css
│   └── script.js
└── README.md
```

---

## ⚙️ Instalación y Ejecución

### 1️⃣ Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/pin-generator.git
cd pin-generator
```

### 2️⃣ Crear entorno virtual (opcional pero recomendado)

```bash
python -m venv venv
source venv/bin/activate  # Linux / Mac
venv\Scripts\activate     # Windows
```

### 3️⃣ Instalar dependencias

```bash
pip install flask
```

### 4️⃣ Ejecutar la aplicación

```bash
python app.py
```

Abrir en el navegador:

```
http://127.0.0.1:5000/
```

---

## 🧠 Funcionalidades

### 📌 Análisis Teórico
- Cálculo automático de:
  - Total de PINs posibles
  - PINs que empiezan con número par
  - PINs que contienen el dígito 7

### 🎛️ Generador Interactivo
- Selección manual de dígitos disponibles
- Filtros:
  - Empieza con…
  - Contiene…
  - Termina con…
- Visualización dinámica
- Copiado masivo al portapapeles
- Límite visual de 2000 resultados para rendimiento

---

## 🔎 Lógica Principal

### Generación de PINs

```python
pines = ["".join(p) for p in permutations(digitos, 4)]
```

Se generan todas las permutaciones posibles de longitud 4 con los dígitos seleccionados.

Luego se aplican filtros opcionales sobre la lista resultante.

---

## 🎯 Objetivo Académico

Este proyecto tiene como finalidad:

- Aplicar teoría de **combinatoria**
- Implementar permutaciones en un entorno real
- Integrar matemáticas con desarrollo web
- Analizar restricciones sobre conjuntos finitos

---

## 🚀 Posibles Mejoras Futuras

- Implementar combinaciones con repetición
- Agregar análisis probabilístico
- Exportar resultados a CSV
- Agregar pruebas unitarias
- Desplegar en la nube (Render / Railway / Heroku)

---

## 👨‍🎓 Autor

Proyecto desarrollado como trabajo académico para **Matemáticas Discretas II**.