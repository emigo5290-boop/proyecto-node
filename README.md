# 🛒 Proyecto Node.js — Simulador de Carrito de Compras

Sistema interactivo de consola que permite seleccionar productos desde un catálogo simulado, calcular el subtotal, aplicar IVA (21%) y descuentos automáticos.

---

## 👥 Integrantes del grupo

| Nombre |
|--------|
| Gomez, Maria Emilia |
| Herrera, Benjamin |
| Marquez, Esmeralda Nataly |
| Bustos, Marianella |

---

## 📦 Estándar de módulos seleccionado

Este proyecto utiliza **ES Modules (ESM)**, el estándar moderno de JavaScript definido por ECMAScript.

- Se declara `"type": "module"` en el `package.json`.
- Las importaciones y exportaciones se realizan con las palabras clave `import` y `export`.
- No se utiliza el sistema CommonJS (`require` / `module.exports`).

**¿Por qué ESM?**  
ES Modules es el estándar oficial del lenguaje, compatible de forma nativa con Node.js (v12+) y con los navegadores modernos, sin necesidad de herramientas adicionales de transpilación.

---

## 📁 Estructura del proyecto

```
proyecto-node/
├── index.js                  # Punto de entrada principal
├── baseDeDatosSimulada.js    # Catálogo de productos y utilidades de entrada
├── calculosMatematicos.js    # Funciones de IVA y descuento
└── package.json              # Configuración del proyecto
```

---

## ⚙️ Requisitos previos

- [Node.js](https://nodejs.org/) **v18 o superior** (se requiere soporte nativo de ESM y `await` de nivel superior)
- [Git](https://git-scm.com/)

Verificá las versiones instaladas con:

```bash
node --version
git --version
```

---

## 🚀 Instrucciones para clonar y ejecutar

### 1. Clonar el repositorio

```bash
git clone https://github.com/emigo5290-boop/proyecto-node.git

### 2. Ingresar al directorio del proyecto

```bash
cd proyecto-node
```

### 3. Instalar dependencias

```bash
npm install
```

> Este proyecto no tiene dependencias externas, pero este paso garantiza que el entorno quede correctamente configurado.

### 4. Ejecutar la aplicación

```bash
npm start
```

O bien, de forma equivalente:

```bash
node index.js
```

---

## 🖥️ Cómo usar la aplicación

Al iniciar, se mostrará el catálogo de productos disponibles:

```
0 harina     $1200
1 azucar     $900
2 leche      $1900
3 galletas   $2000
4 gaseosa    $2500
5 manteca    $2100
```

- Ingresá el **número** del producto que querés agregar al carrito y presioná Enter.
- Repetí el paso para agregar más productos.
- Cuando termines, escribí **`listo`** y presioná Enter.
- La aplicación mostrará el resumen con subtotal, precio con IVA y precio final con descuento (si aplica).

**Ejemplo de sesión:**

```
Elegí un producto: 0
Elegí un producto: 2
Elegí un producto: listo

Su lista de compras es: [ 'harina', 'leche' ]
Precio subtotal: 3100
Precio con IVA: 3751
No hay descuento
Precio neto: undefined
```

> 💡 El descuento del 10% se aplica automáticamente cuando el total con IVA supera los $5.000.

---

## 🧮 Lógica de precios

| Concepto | Detalle |
|----------|---------|
| IVA | 21% sobre el subtotal |
| Descuento | 10% si el total con IVA es ≥ $5.000 |
