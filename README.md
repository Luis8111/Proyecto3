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

## Evidencia del uso de IA mediante prompts usados
Durante el desarrollo se utilizó asistencia de IA para revisar y validar los requisitos. Algunos prompts relevantes fueron:
- "ahora quiero que verifiques esto El proyecto debe: Estar creado utilizando React y Vite. Ejecutarse correctamente. Presentar una estructura organizada. Mantener una separación adecuada de responsabilidades."
- "ahora verifica esto Se espera: Uso de componentes propios. Organización modular. Comunicación mediante props cuando corresponda. Separación lógica de la interfaz."
- "verifica esto: Implementar estado utilizando React Hooks..."
- "verifica esto: Diseño funcional de la solución..."
- "El repositorio debe incluir un archivo README..."

## Explicación general del avance realizado
Se desarrolló una aplicación basada en React y Vite con navegación basada en hash para separar la página principal, la herramienta de stock y el panel admin. Se construyeron componentes modulares para formularios, listas de productos y vistas de mapa. Se implementó persistencia en `localStorage` para preservar empresas, productos y planes entre sesiones. También se añadió lógica de límites de empresas según plan, creación y eliminación de datos, y una interfaz de administrador con autenticación local.
