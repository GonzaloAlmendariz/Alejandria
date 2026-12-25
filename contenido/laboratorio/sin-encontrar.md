---
orden: 17
titulo: Personas que faltan al final
capitulo: 3
fichas: [perdidos, solo-quedan]
linea: "Un curso no cambia el ingreso de nadie. La encuesta final no encuentra a algunos, y aparece un efecto."
apuesta:
  p: "¿Qué diferencia de ingreso mostrará la encuesta final a favor del curso?"
  unidad: soles
  min: -400
  max: 400
  rangos:
    - [0, 0, "Es el efecto real. La encuesta compara solo a las personas que encontró, y en el grupo del curso faltan más de las que ganan poco.", uno]
segunda:
  - [[1, null], "Ahora faltan 10 de cada 100: 18 de las que ganan menos y 2 de las que ganan más."]
---
Se inscriben 400 personas y un sorteo decide quiénes toman un curso. El ingreso promedio es de 1000 soles al mes, con una desviación de 200. El curso no cambia el ingreso de nadie.

Al año se busca a todos. Del grupo sin curso se encuentra a los 200. Del grupo con curso faltan 30 de cada 100, y no son cualquiera. De la mitad que gana menos faltan 50 de cada 100. De la mitad que gana más, 10.

## Después
La encuesta muestra unos 46 soles a favor del curso. Son personas que siempre ganaron más, y pesan más entre las encontradas porque las otras faltan. El sorteo hizo parecidos a los dos grupos al empezar, y las pérdidas los volvieron distintos.

Con 10 % de pérdidas la diferencia todavía es de unos 14 soles. Si en los dos grupos faltan las mismas personas, desaparece. Por eso se informan siempre las [[perdidos|pérdidas]] de cada grupo por separado, y quiénes son. Lo mismo ocurre cuando un programa muestra solo a [[solo-quedan|quienes llegaron al final]].

Que el porcentaje perdido sea igual en los dos grupos ayuda, pero no basta. También debe faltar el mismo tipo de persona.

## Señal de aprendizaje
Antes de leer un efecto, buscas cuántas personas faltan en cada grupo y si se sabe cómo eran.

## Gemelo
### Promedio de los que quedan
Un grupo tiene 100 personas: 50 ganan 800 soles y 50 ganan 1200. No se encuentra a 30 de las que ganan 800. ¿Cuál es el ingreso promedio de las encontradas? Redondea al sol.
:::respuesta 1086 1
Sí. Quedan 20 y 50, y el promedio sube 86 soles sin que nadie gane más.
:::
:::si 1000
Ese es el promedio de las 100. Aquí se pregunta por las encontradas.
:::
:::si 914
Quitaste a las 30 del grupo que gana más.
:::
:::pista
Quedan 20 que ganan 800 y 50 que ganan 1200.
:::
:::solución
$\dfrac{20\times800+50\times1200}{70}=1086$.
:::
