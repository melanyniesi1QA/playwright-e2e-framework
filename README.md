Playwright E2E Automation Framework

Este proyecto es un framework de automatización de pruebas E2E hecho con Playwright y TypeScript, enfocado en simular un flujo real de compra en una aplicación web (SauceDemo).

La idea principal fue armar una estructura mantenible, escalable y fácil de entender, aplicando buenas prácticas de automatización.

Tecnologías utilizadas
Playwright
TypeScript
Node.js
Estructura del proyecto
pages/ → Clases con las acciones de cada pantalla (Login, Inventory, Cart, Checkout)
e2e/ → Tests principales organizados por flujo
fixtures/ → Configuración reutilizable (login automático y setup de páginas)
utils/ → Datos reutilizables para tests (data-driven)
playwright.config.ts → Configuración general del runner
Flujo automatizado

El framework simula un flujo completo de usuario:

Login → Visualización de productos → Agregar al carrito → Checkout → Confirmación de compra

Cómo ejecutar los tests

Instalar dependencias:

npm install

Ejecutar todos los tests:

npx playwright test

Ejecutar en modo visible:

npx playwright test --headed

Ver el reporte:

npx playwright show-report
Qué incluye el framework
Page Object Model (POM)
Fixtures para evitar repetición de login
Tests E2E completos
Data-driven testing con productos
Estructura lista para escalar
Nota personal

Este proyecto lo armé como práctica para entender cómo se estructura un framework real de automatización y cómo se trabaja en entornos de QA más profesionales.