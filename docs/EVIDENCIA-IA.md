# Evidencia del uso de IA durante el desarrollo

Este documento registra cómo se utilizó la Inteligencia Artificial (asistente Devin)
como apoyo durante el desarrollo del proyecto **Gestor de Stock para Pequeñas Empresas**.
Incluye los prompts utilizados, las recomendaciones obtenidas, los ajustes realizados
por el estudiante y las decisiones tomadas a partir de las sugerencias recibidas.

---

## 1. Prompts utilizados

A continuación se listan los prompts (instrucciones) que el estudiante entregó al asistente de IA:

1. "me ayudas con este proyecto"
2. "no me sale nada en mi pagina web me sale en negro" (acompañado de una captura del navegador integrado de VSCode).
3. "revisa la app.jsx"
4. "puedes hacer modificaciones tú mismo dentro de mi proyecto?"
5. Definición del flujo de trabajo Git esperado:
   - "Mantener una rama principal llamada main."
   - "Crear ramas para desarrollar funcionalidades específicas."
   - "Realizar commits frecuentes y descriptivos."
   - "Integrar los cambios mediante merge hacia la rama principal."
   - "Mantener evidencia del trabajo realizado en el historial del repositorio."
6. Selección de funcionalidad a desarrollar: "Validación del formulario de empresa
   (campos obligatorios, email y teléfono válidos)".
7. "Se debe utilizar IA como apoyo durante el desarrollo. El repositorio debe incluir
   evidencia de: prompts utilizados, recomendaciones obtenidas, ajustes realizados por
   el estudiante y decisiones tomadas a partir de las sugerencias recibidas."

> Nota: en el `README.md` también quedaron registrados los prompts iniciales usados
> para validar los requisitos del proyecto (estructura React+Vite, modularidad, uso de
> Hooks, diseño funcional y presencia de README).

---

## 2. Recomendaciones obtenidas

Recomendaciones entregadas por la IA durante la sesión:

- **Pantalla en negro:** el problema no estaba en el código, sino en que la app se abría
  dentro del *Simple Browser* de VSCode, que con frecuencia no renderiza aplicaciones de
  Vite/React. Se recomendó abrir `http://localhost:5173/` en un navegador real
  (Chrome/Edge/Firefox). La IA verificó que la app funcionaba correctamente en un
  navegador real.
- **Revisión de `App.jsx`:** se confirmó que el único cambio local del estudiante
  (`import React, { useEffect, useState } from 'react'`) era inofensivo y no causaba el
  problema de render.
- **Validación del formulario:** se detectó que ya existía validación básica al enviar.
  Se recomendó enriquecerla con:
  - Validación en tiempo real al salir de cada campo (evento `onBlur`).
  - Mensajes de error más claros y específicos (ejemplo de formato de email).
  - Longitud mínima de nombre y de dígitos del teléfono.
  - Límites de longitud (`maxLength`) por campo.
  - Atributos de accesibilidad (`aria-invalid`, `aria-describedby`).
- **Flujo de Git:** trabajar siempre en ramas de funcionalidad, hacer commits pequeños y
  descriptivos, e integrar a `main` mediante Pull Request para dejar evidencia ordenada
  en el historial.

---

## 3. Ajustes realizados

Cambios concretos aplicados al código (archivo `src/components/ClientDataForm/ClientDataForm.jsx`):

- Se agregó la función `validateField(name, value)`, reutilizada tanto al enviar el
  formulario como en la validación por campo.
- Reglas de validación mejoradas:
  - **Nombre del propietario:** requerido y mínimo 3 caracteres.
  - **Email:** requerido y con formato válido (mensaje con ejemplo `nombre@dominio.com`).
  - **Teléfono:** requerido, solo números/espacios/`+ - ( )` y mínimo 8 dígitos;
    el placeholder se ajustó a formato chileno `+56 9 1234 5678`.
  - **Empresa, ciudad y tipo de negocio:** requeridos.
- Se agregó el manejador `handleBlur` para validar cada campo cuando el usuario lo abandona.
- Se añadieron `maxLength` y atributos `aria-invalid` / `aria-describedby` a los campos.

Verificación: se ejecutó `npm run build` (sin errores) y se probó la validación en el
navegador (envío vacío y validación en tiempo real con email inválido y nombre corto).

---

## 4. Decisiones tomadas a partir de las sugerencias

- **No modificar `App.jsx`:** tras la revisión se decidió no tocar `App.jsx` porque el
  cambio del estudiante no causaba ningún error; el problema era de entorno (visor de VSCode).
- **Mejorar la validación existente en lugar de rehacerla:** dado que ya había validación
  básica, se decidió ampliarla (tiempo real, accesibilidad, formato chileno) para aportar
  valor real sin reescribir el componente.
- **Adoptar el flujo Git Flow:** se decidió desarrollar cada funcionalidad en su propia
  rama (`feature/validacion-formulario`, `docs/evidencia-ia`), con commits descriptivos y
  merge a `main` vía Pull Request, manteniendo el historial como evidencia.
- **Merge a `main` realizado por el estudiante:** por políticas de seguridad el asistente
  no realiza push directo a `main`; se decidió que el merge final lo confirme el estudiante
  desde GitHub (botón *Merge pull request*) o desde su terminal local.

---

## 5. Evidencia en el historial del repositorio

- Rama `feature/validacion-formulario` con 2 commits descriptivos y su Pull Request (#1).
- Rama `docs/evidencia-ia` con este documento y su Pull Request.
- Los mensajes de commit siguen una convención clara (`feat(form): ...`, `docs: ...`).
