---
en: System Usability Scale
simbolos: [SUS]
alias: [sus, escala de usabilidad, facilidad de uso, encuesta de usabilidad, puntaje de una app, system usability scale]
preguntas: ["¿Cómo pregunto si una app es fácil de usar?", "¿Un SUS de 70 es bueno?"]
respuesta: "Son diez frases sobre un sistema, contestadas de 1 a 5. La mitad está en contra y se voltea. Da de 0 a 100 puntos, que no son un porcentaje."
formula: |
  $$\text{SUS}=2.5\,\Bigl(\n{1}{\sum_{\text{impares}}(r-1)}+\n{2}{\sum_{\text{pares}}(5-r)}\Bigr)$$
  1 arriba | frases a favor
  2 abajo | frases en contra, volteadas
  lee | dos y medio por los puntos de las diez frases, cada una de 0 a 4.
figura: escala-sus
confunde:
  - [exito-tarea, "**\"Un SUS de 70 es que el 70 % pudo usarla.\"** Es falso: es lo que opinan, en una escala de 0 a 100. La otra ficha cuenta quién logró hacer algo. Hay gente que falla y queda contenta."]
---
## La idea
Después de probar una página, un cajero o una máquina, se pregunta por la experiencia. Preguntar "¿le pareció fácil?" recibe un sí de cortesía. **El SUS son diez frases ya probadas, cinco a favor y cinco en contra, intercaladas.** Se contestan de 1, muy en desacuerdo, a 5, muy de acuerdo.

**Cómo se calcula:**
1. En las impares, que van a favor, se resta 1 a la respuesta.
1. En las pares, que van en contra, se resta la respuesta de 5.
1. Se suma y se multiplica por 2.5.

**Cómo se lee.** Un artículo que validó la versión en español llama bueno a un puntaje de 68 a 84, y excelente a uno de más de 85. Lo probó con 88 adultos jóvenes en Ciudad de México.

**No se leen las frases sueltas.** El puntaje completo es lo que está probado.

**Dice cuánto, no por qué.** Un 52 avisa que hay un problema. Para saber cuál, se mira a la gente usarlo: [[usuarios-prueba|prueba con usuarios]].

## Un ejemplo resuelto
Son datos inventados. Una persona contesta, en orden, 4, 2, 4, 1, 4, 2, 5, 2, 4 y 2:
:::anota
$$2.5\cdot(\n{1}{3+3+3+4+3}+\n{2}{3+4+3+3+3})=2.5\cdot32=80$$
1 arriba | impares, menos 1
2 abajo | 5 menos cada par
:::
**Queda en la zona buena.** El puntaje de una persona dice poco. Se informa el promedio del grupo con su margen.

## Problemas
### Puntaje de una persona
En las impares contestó 4, 3, 4, 4 y 3. En las pares, 2, 3, 2, 1 y 2. ¿Cuál es su SUS?
:::respuesta 70
Correcto.
:::
:::si 28
Falta multiplicar por 2.5.
:::
:::si 45
No volteaste las pares: les restaste 1 también.
:::
:::pista
Las impares suman 13 puntos y las pares, 15.
:::
:::solución
$$2.5\cdot(13+15)=70$$
:::
### Todo tres
Una persona marca 3 en las diez frases. ¿Cuál es su SUS?
:::respuesta 50
Correcto. Conviene revisar si leyó: marcó lo mismo en frases contrarias.
:::
:::si 75
Usaste las respuestas sin restar: diez veces 3 por 2.5.
:::
:::si 60
Eso es 3 de 5. Aquí cada frase va de 0 a 4.
:::
:::pista
Cada frase da 2 puntos.
:::
:::solución
$$2.5\cdot20=50$$
:::
### Dos sistemas con el mismo puntaje
Dos sistemas de citas sacan 72. En uno, el 90 % logra sacar la cita. En el otro, el 55 %. ¿Cuál se elige?
:::opciones
- El primero: gustan igual y en ese la gente termina :: Correcto. La opinión y el logro se miden aparte.
- Cualquiera, porque tienen el mismo SUS :: El SUS no cuenta quién terminó.
- Ninguno, porque 72 es bajo :: Está en la zona que se llama buena.
:::
:::pista
¿Qué mide cada número?
:::
:::solución
La primera. Quien no terminó suele echarse la culpa y poner buena nota.
:::

## Cuándo no vale
- **Muy pocas personas.** Con cinco, el margen puede pasar de 15 puntos hacia cada lado.
- **Cambiar o quitar frases.** Ya no se compara con nadie.
- **Preguntar antes de usarlo.** Las frases hablan de una experiencia que tiene que existir.
- **Adultos con poca lectura.** Frases a favor y en contra mezcladas confunden. Se leen en voz alta y se revisa que las respuestas tengan sentido.

## En R
```r
sus <- function(r) 2.5 * sum(ifelse(seq_along(r) %% 2 == 1, r - 1, 5 - r))
c(sus(c(4, 2, 4, 1, 4, 2, 5, 2, 4, 2)), sus(c(4, 2, 3, 3, 4, 2, 4, 1, 3, 2)), sus(rep(3, 10)))      # 80 70 50
```

## Para el informe
:::anota
"La página obtuvo {1:72 puntos de 100 en la escala SUS} ({2:margen de 6 puntos, 40 personas}). {3:Es un puntaje, no un porcentaje de usuarios}."
1 arriba | el nombre de la escala
2 abajo | margen y base
3 abajo | se confunde siempre
:::

## Dónde leerlo
- <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7773510" target="_blank" rel="noreferrer">Versión en español del SUS y su validación</a>, abierto. Las frases, en un anexo, y cómo se califica.
