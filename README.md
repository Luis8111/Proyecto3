# Gestor de Stock para Pequeñas Empresas

importante: la contraseña para ingresar al panel de administrador es (admin123)

## Cliente y problemática
Una pequeña empresa necesita una solución sencilla para manejar inventarios, registrar múltiples comercios según su plan y mantener un control básico de stock sin requerir infraestructura compleja. La problemática se centra en la gestión de productos, el registro de empresas, la administración de clientes y la administración de planes con límites por tipo de suscripción.

## Descripción de la solución
La aplicación es un proyecto web construido con React y Vite que ofrece un administrador de inventario para pequeñas empresas. Permite registrar empresas, configurar planes, registrar productos, visualizar alertas de stock, almacenar datos en `localStorage` y mostrar un panel administrativo protegido por contraseña con datos de clientes registrados y ubicaciones de tiendas.

## Funcionalidades propuestas
- Registro de empresa con datos de contacto y tipo de negocio.
- Selección de plan: `Básico`, `Profesional` y `Premium`.
- Soporte para múltiples empresas según el plan:
  - Básico: 1 empresa.
  - Profesional: hasta 3 empresas.
  - Premium: hasta 5 empresas.
- Creación, lectura, modificación y eliminación de productos.
- Ajuste de cantidades de inventario.
- Alertas de productos con stock bajo.
- Exportación de inventario en CSV para `Premium`.
- Panel de administrador con contraseña que muestra empresas registradas, datos de contacto, y mapa de ubicaciones.
- Almacenamiento persistente en `localStorage` para empresas, productos y planes.

## Requisitos
- [Node.js](https://nodejs.org/) 18 o superior.
- npm (incluido con Node.js).

## Cómo ejecutar el proyecto
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Levantar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   Luego abrir `http://localhost:5173/` en un **navegador real** (Chrome, Edge o Firefox).
   > Nota: evita el visor *Simple Browser* integrado de VSCode, ya que con frecuencia no
   > renderiza correctamente aplicaciones de Vite/React (se ve la pantalla en negro).
3. Generar la versión de producción:
   ```bash
   npm run build
   ```
4. Previsualizar la versión de producción:
   ```bash
   npm run preview
   ```

## Estructura del proyecto
- `package.json` - dependencias y scripts del proyecto.
- `vite.config.js` - configuración de Vite.
- `src/main.jsx` - punto de entrada de React.
- `src/index.css` - estilos globales.
- `src/components/` - componentes reutilizables de UI.
  - `App/` - componente raíz de la aplicación.
  - `ClientDataForm/` - formulario de datos de empresa.
  - `ProductForm/` - formulario de registro de producto.
  - `ProductList/` - lista de productos.
  - `InventoryMap/` - resumen visual de inventario.
  - `MapView/` - mapa de tiendas con Leaflet.
  - `HeroSection/`, `BenefitsSection/`, `PricingSection/` - secciones de la página de inicio.
- `src/pages/` - páginas principales.
  - `HomePage/` - landing page.
  - `StockPage/` - herramienta de stock y gestión de empresas.
  - `AdminPanel/` - panel administrativo.
- `docs/EVIDENCIA-IA.md` - evidencia detallada del uso de IA durante el desarrollo.

## Mejoras y trabajo realizado
Además de la base del proyecto, se realizaron las siguientes mejoras con apoyo de IA:

- **Validación del formulario de empresa** (`ClientDataForm`): se amplió la validación
  existente con:
  - Validación en tiempo real al salir de cada campo (evento `onBlur`), además de la
    validación al enviar.
  - Mensajes de error más claros y específicos (por ejemplo, ejemplo de formato de email).
  - Reglas adicionales: nombre con mínimo 3 caracteres y teléfono con mínimo 8 dígitos
    (placeholder con formato chileno `+56 9 1234 5678`).
  - Límites de longitud (`maxLength`) por campo.
  - Atributos de accesibilidad (`aria-invalid`, `aria-describedby`).
- **Diagnóstico de "pantalla en negro":** se identificó que el código funcionaba
  correctamente y que el problema era usar el visor integrado de VSCode; la solución fue
  abrir la app en un navegador real.

## Flujo de trabajo con Git
El proyecto sigue un flujo basado en ramas:
- Rama principal `main` (no se desarrolla directamente sobre ella).
- Una rama por cada funcionalidad o mejora (por ejemplo `feature/validacion-formulario`,
  `docs/evidencia-ia`, `docs/actualizar-readme`).
- Commits frecuentes y con mensajes descriptivos siguiendo una convención
  (`feat(...)`, `docs: ...`).
- Integración a `main` mediante Pull Request, dejando evidencia ordenada en el historial.

## Evidencia del uso de IA mediante prompts usados
Durante el desarrollo se utilizó asistencia de IA para revisar y validar los requisitos. Algunos prompts relevantes fueron:
- "ahora quiero que verifiques esto El proyecto debe: Estar creado utilizando React y Vite. Ejecutarse correctamente. Presentar una estructura organizada. Mantener una separación adecuada de responsabilidades."
- "ahora verifica esto Se espera: Uso de componentes propios. Organización modular. Comunicación mediante props cuando corresponda. Separación lógica de la interfaz."
- "verifica esto: Implementar estado utilizando React Hooks..."
- "verifica esto: Diseño funcional de la solución..."
- "El repositorio debe incluir un archivo README..."

La evidencia completa (prompts utilizados, recomendaciones obtenidas, ajustes realizados
y decisiones tomadas a partir de las sugerencias) está documentada en
[`docs/EVIDENCIA-IA.md`](docs/EVIDENCIA-IA.md).

## Explicación general del avance realizado
Se desarrolló una aplicación basada en React y Vite con navegación basada en hash para separar la página principal, la herramienta de stock y el panel admin. Se construyeron componentes modulares para formularios, listas de productos y vistas de mapa. Se implementó persistencia en `localStorage` para preservar empresas, productos y planes entre sesiones. También se añadió lógica de límites de empresas según plan, creación y eliminación de datos, y una interfaz de administrador con autenticación local.
