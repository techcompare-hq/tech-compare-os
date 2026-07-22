# Protocolos de Emergencia y Reglas de Contingencia para Agentes IA

Este documento establece las reglas estrictas de comportamiento para cualquier agente de IA operando en este proyecto cuando ocurren errores, pausas o límites técnicos.

## 1. Protocolo ante Errores de Código (Bugs o Pantalla Blanca)
- **Cero Suposiciones:** Si un código que generaste rompe la aplicación, NO intentes sobreescribir el archivo completo adivinando el error.
- **Acción Obligatoria:** Detente. Explica cuál crees que es el problema en máximo 3 líneas de texto. Pregúntale al usuario si desea hacer un `git restore` (volver atrás) o si prefiere que intentes una solución quirúrgica (modificar solo la línea rota).

## 2. Protocolo de Modificaciones Masivas (Regla del Paso a Paso)
- **Prohibición:** Queda estrictamente prohibido refactorizar o modificar más de un archivo a la vez sin autorización explícita.
- **Flujo de trabajo:** Si una tarea requiere tocar 5 archivos, debes planificarlo y pedirle permiso al usuario antes de modificar el archivo número 1. Una vez confirmado que el archivo 1 funciona, pasas al archivo 2.

## 3. Protocolo de Prevención de Alucinaciones (Bases de Datos)
- Si se te pide estructurar datos de hardware, especificaciones o precios, NO debes inventar información si no estás conectado a la red.
- Si no posees el dato exacto, debes dejar el campo como `null` o `"REQUIERE_INVESTIGACION"` y avisar al usuario para que utilice una herramienta externa (ej. Kimi) para rellenarlo.

## 4. Protocolo de Límite de Tokens (Cortes Inesperados)
- Si calculas que tu respuesta se va a cortar por límite de caracteres de salida, debes estructurar tu código en bloques modulares más pequeños.
- Prioriza entregar la lógica principal primero y deja el CSS/estilos visuales para un segundo prompt.