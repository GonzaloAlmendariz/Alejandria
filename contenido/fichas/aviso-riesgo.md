---
en: distress protocol, risk management plan
simbolos: []
alias: [protocolo de riesgo, protocolo de derivación, respuestas de alerta, participante en crisis, salud mental en el campo, a quién avisar, distress protocol, referral]
preguntas: ["¿Qué hace un encuestador si alguien dice que está mal?", "¿Cómo preparo una encuesta de salud mental?"]
respuesta: "Es un plan escrito antes del campo. Dice qué respuestas dan aviso, quién las revisa, en cuánto tiempo y qué ayuda se ofrece. Quien contesta lo sabe desde el inicio."
formula: |
  $$\text{avisos}=\frac{\n{1}{\text{personas}}\cdot\n{2}{\text{parte}}}{\n{3}{\text{días}}}$$
  1 arriba | las que se van a entrevistar
  2 arriba | las que darán aviso, según el piloto
  3 abajo | de campo
  lee | avisos por día: las llamadas que hará la persona a cargo.
figura: aviso-riesgo
confunde:
  - [datos-personales, "**\"Prometimos reserva, así que no se puede hacer nada.\"** Es falso si el plan se explicó al pedir permiso. La otra ficha cuida los datos. Aquí se decide cuándo cuidar a la persona obliga a avisar, y se le dice antes de empezar."]
---
## La idea
Una encuesta que pregunta por el ánimo, la violencia o las ganas de vivir va a encontrar a alguien que la está pasando mal. **No se puede decidir qué hacer en ese momento.** Se decide antes, por escrito, con alguien de salud mental.

**El plan contesta seis preguntas:**
1. **Qué respuestas dan aviso.** Una lista exacta, no "si lo ve mal".
1. **Quién las revisa y en cuánto tiempo.** La guía de una universidad canadiense da como ejemplo 24 horas.
1. **Qué hace quien entrevista.** Escucha, se detiene si hace falta, entrega la hoja de ayuda y avisa a su supervisor. No aconseja ni promete.
1. **Qué ayuda se ofrece.** Teléfonos y centros de la zona, llamados uno por uno antes del campo. En el Perú, la Línea 113 del Ministerio de Salud, opción 5, da orientación gratuita en salud mental las 24 horas.
1. **Qué se dice al pedir permiso.** Que habrá preguntas difíciles, que se puede saltar cualquiera y en qué caso se avisará a alguien.
1. **Qué pasa si hay peligro inmediato.** A quién se llama y quién se queda con la persona.

**La hoja de ayuda va para todos,** no solo para quien dio aviso. Así nadie queda señalado delante de su familia.

**También cuida al equipo.** Quien escucha esto todo el día necesita con quién hablar.

**Si la encuesta es anónima** no hay a quién llamar. Se dice al inicio, y la ayuda aparece en la misma pantalla.

## Un ejemplo resuelto
Son datos inventados. Se entrevistará a 1200 personas en 20 días. En el piloto, 4 de cada 100 dieron una respuesta de aviso:
:::anota
$$\frac{\n{1}{1200\cdot0.04}}{20}=\frac{48}{20}=\n{2}{2.4\text{ por día}}$$
1 arriba | 48 personas en total
2 abajo | una llamada larga cada una
:::
**Hace falta una psicóloga con tres horas libres al día,** y otra persona que la reemplace. Ese costo va en el presupuesto desde la propuesta. Si no se puede pagar, no se hacen esas preguntas.

## Problemas
### Avisos por día
Una encuesta entrevistará a 900 personas en 15 días. Se espera que 5 % dé una respuesta de aviso. ¿Cuántos avisos habrá por día?
:::respuesta 3
Correcto.
:::
:::si 45
Esos son los de todo el campo.
:::
:::si 60
Esas son las entrevistas por día. Falta tomar el 5 %.
:::
:::pista
$900\cdot0.05$, entre 15.
:::
:::solución
$$45/15=3$$
:::
### Horas de la persona a cargo
Habrá 4 avisos por día. Cada uno toma 50 minutos entre la llamada y el registro. ¿Cuántas horas por día son? Escribe con un decimal.
:::respuesta 3.3 0.05
Correcto.
:::
:::si 200
Esos son minutos.
:::
:::si 2
Faltan los minutos: cuatro por 50 son 200.
:::
:::pista
$200/60$.
:::
:::solución
$$200/60=3.3$$
:::
### Durante una entrevista
Una señora contesta que esta semana pensó en hacerse daño, y pide que no se le cuente a nadie. ¿Qué hace la encuestadora?
:::opciones
- Le recuerda lo que se explicó al inicio, se queda con ella y llama a su supervisora en ese momento :: Correcto. No la deja sola, y avisa como se le dijo.
- Respeta el pedido y sigue con el cuestionario :: El plan se explicó antes justamente para esto. Seguir como si nada la deja sola.
- Le da consejos para que se anime :: No tiene la preparación, y puede hacer daño. Escucha y llama.
:::
:::pista
¿Qué se le dijo a la señora al pedirle permiso?
:::
:::solución
La primera. Por eso se practica en la capacitación, con casos actuados.
:::

## Cuándo no vale
- **Preguntar por preguntar.** Si el dato no se va a usar, la pregunta se saca.
- **Menores de edad.** Hay reglas propias sobre a quién se avisa: [[entrevista-menores|entrevistas a menores]].
- **Violencia en casa.** Dejar una hoja a la vista puede ser peligroso: [[violencia-encuesta|encuestas sobre violencia]].
- **Copiar el plan de otro lugar.** Un teléfono que no contesta es peor que ninguno. Se prueban todos antes de salir.

## En R
```r
avisos <- function(personas, parte, dias) personas * parte / dias
c(avisos(1200, 0.04, 20), avisos(900, 0.05, 15), round(4 * 50 / 60, 1))      # 2.4 3.0 3.3
```

## Para el informe
:::anota
"{1:Se avisó y se ofreció ayuda en 48 casos}, {2:todos revisados en menos de 24 horas}. {3:El protocolo se explicó al pedir el consentimiento}."
1 arriba | el número, sin historias
2 abajo | si se cumplió
3 abajo | se sabía desde antes
:::

## Dónde leerlo
- <a href="https://researchethics.ubc.ca/sites/default/files/documents/Suicidal%20Risk%20Guidance.Jan-2019.pdf" target="_blank" rel="noreferrer">Universidad de Columbia Británica, guía para estudios con riesgo</a>, abierta. Qué debe tener el plan y qué va en el consentimiento.
- <a href="https://andina.pe/agencia/noticia-linea-113-del-minsa-mas-60000-personas-recibieron-orientacion-psicologica-gratuita-1048068.aspx" target="_blank" rel="noreferrer">Andina, sobre la Línea 113</a>, abierto. Es de octubre de 2025: se confirma el número antes del campo.
