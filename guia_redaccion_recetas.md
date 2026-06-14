# Guía de Redacción de Recetas para ChefVoz IA

Esta guía contiene la estructura y las directrices de diseño para redactar y formatear recetas optimizadas para el asistente de cocina por voz **ChefVoz**. Sigue estas reglas al solicitarle a una Inteligencia Artificial que escriba recetas nuevas para introducirlas en el sistema.

---

## 1. Estructura General del Objeto Receta

Cada receta debe definirse en formato JSON con los siguientes campos:

*   `id`: Identificador numérico único.
*   `title`: Nombre de la receta.
*   `time`: Tiempo estimado total (ej: `"20 min"`, `"45 min"`).
*   `difficulty`: Dificultad (`"Fácil"`, `"Media"`, `"Difícil"`).
*   `ingredients`: Un arreglo (array) de strings con la lista de ingredientes crudos.
*   `steps`: Un arreglo (array) de strings con los pasos explicados en lenguaje coloquial y conversacional.

---

## 2. Reglas de Redacción para Ingredientes

### ❌ Lo que NO debes hacer:
No incluyas acciones de preparación o cortes en el nombre del ingrediente.
*   *Incorrecto:* `"100g de panceta cortada en dados"`
*   *Incorrecto:* `"3 manzanas peladas y picadas"`

###  Lo que SÍ debes hacer:
Nombra el ingrediente en su estado puro y la cantidad necesaria. Las instrucciones de manipulación y corte deben explicarse únicamente en el paso correspondiente de la preparación.
*   *Correcto:* `"100g de panceta"` (El paso posterior dirá: *"Corta la panceta en dados..."*).
*   *Correcto:* `"3 manzanas grandes"` (El paso posterior dirá: *"Pela y pica las manzanas..."*).

###  Formato de Sustitutos:
Para enriquecer la experiencia culinaria, añade sustitutos opcionales al final de la línea del ingrediente encerrados en corchetes con el prefijo `[Sustituto: ...]`. El motor visual de ChefVoz los parseará e integrará automáticamente con estilo tipográfico premium en cursiva.
*   *Ejemplo:* `"100g de guanciale o panceta [Sustituto: tocino ahumado o bacon]"`
*   *Ejemplo:* `"1 lámina de masa quebrada [Sustituto: masa de hojaldre o masa casera]"`

---

## 3. Reglas de Redacción para los Pasos (Steps)

### 🗣️ Tono Conversacional y Amigable:
El asistente de cocina lee los pasos en voz alta. Utiliza un tono cálido, cercano, entusiasta y respetuoso (ej: *"¡Hola chef!"*, *"Con mucho cuidado de no quemarte..."*, *"Bate con mucho cariño..."*).

### 🎤 Indicaciones de Voz Claras (Comandos Hands-Free):
Dado que el usuario opera la app sin tocar la pantalla, cada paso de transición manual debe recordarle explícitamente el comando de voz para avanzar. Termina siempre el paso indicando qué decir.
*   *Ejemplo:* `"...Cuando lo tengas listo, di 'siguiente'."`
*   *Ejemplo:* `"...Cuando la sartén esté bien caliente, di 'siguiente'."`

### ⏱️ Temporizadores Automáticos:
Cuando la receta requiera un tiempo de cocción específico (hervir, hornear, reposar):
1.  Describe el tiempo en el paso indicando que se iniciará automáticamente (ej: *"Iniciaré automáticamente un temporizador de 9 minutos..."*).
2.  Registra la correspondencia del índice de este paso en la configuración `RECIPE_TIMERS` de [app.js](file:///j:/receta%201/asistente-voz/app.js) para que el cronómetro se dispare automáticamente al entrar al paso.

---

## 4. Gestión de Bloqueos de Seguridad y Tareas en Paralelo

Para los pasos donde los ingredientes están en proceso de cocción (por ejemplo, los fideos hirviendo en la olla), el sistema aplica un bloqueo de seguridad en la navegación hasta que el temporizador finalice.

### 🧘 Sugerencias de Ocio o Limpieza:
Durante estos pasos de espera, el texto **no debe limitarse** a decir *"espera"*. Redáctalos sugiriendo tareas útiles o momentos de relajación para realizar en paralelo:
*   Limpiar y ordenar la mesada de cocina.
*   Lavar los platos y cubiertos que ya no se necesiten.
*   Mirar un poco de televisión o revisar el teléfono.
*   Tomarse un momento para descansar.

### 📢 Alerta por Voz Dinámica:
El sistema leerá dinámicamente el tiempo restante (minutos y segundos) y le recordará al usuario que le avisará automáticamente con una alerta sonora cuando esté lista la pasta o cocción para continuar.

---

## 5. Ejemplo de JSON de Receta Completa

A continuación se muestra un ejemplo perfecto aplicando todas las directrices para la receta de **Tortilla de Patatas Española**:

```json
{
  "id": 4,
  "title": "Tortilla de Patatas Tradicional",
  "time": "35 min",
  "difficulty": "Media",
  "ingredients": [
    "500g de patatas (papas) [Sustituto: patatas congeladas listas para freír]",
    "1 cebolla grande [Sustituto: cebolla morada o puerro]",
    "5 huevos medianos",
    "Aceite de oliva abundante para freír [Sustituto: aceite de girasol o maíz]",
    "Sal al gusto"
  ],
  "steps": [
    "¡Hola chef! Preparemos una tortilla clásica. Primero, busca las patatas y la cebolla. Di 'siguiente' cuando las tengas en la mesa.",
    "Ahora pela las patatas y córtalas en láminas finas. Pica también la cebolla finamente. Cuando tengas todo cortado, di 'siguiente'.",
    "Calienta abundante aceite en una sartén. Agrega las patatas y la cebolla con un toque de sal. Cocínalas a fuego suave hasta que estén tiernas. Di 'siguiente' cuando estén blanditas.",
    "En un bol grande, bate los 5 huevos con una pizca de sal. Di 'siguiente' cuando los tengas bien batidos.",
    "Escurre bien las patatas y la cebolla del aceite caliente y agrégalas directamente al bol con los huevos batidos. Mezcla bien y déjalo reposar por 5 minutos para que se impregnen. Iniciaré un temporizador de 5 minutos de reposo. Mientras tanto, puedes ir lavando los trastes sucios en el fregadero. ¡Yo te avisaré cuando termine!",
    "Vierte la mezcla en la sartén caliente con solo un chorrito de aceite. Cuaja la tortilla a fuego medio por un lado y luego dale la vuelta con ayuda de un plato llano con mucho cuidado. Di 'siguiente' cuando esté dorada de ambos lados.",
    "¡Excelente trabajo! Desliza la tortilla sobre un plato limpio y déjala templar unos minutos antes de cortarla. ¡Buen provecho, di 'siguiente' para finalizar!"
  ]
}
```
