---
en: learning curve, experience curve, Wright's law
simbolos: ["C", "b", "k"]
alias: [curva de aprendizaje, learning curve, experience curve, ley de Wright, tasa de aprendizaje, bajar costos con la práctica]
preguntas: ["¿Cuánto bajará el costo cuando lo hagamos muchas veces?", "¿Por qué los paneles solares se abarataron tanto?"]
respuesta: "En muchos productos, cada vez que se duplica todo lo producido hasta ahora, el costo baja un mismo porcentaje. En paneles solares fue cerca de 20 %."
formula: |
  $$\text{costo}=\n{1}{C}\cdot(1-\n{2}{b})^{\n{3}{k}}$$
  1 abajo | costo de hoy
  2 abajo | cuánto baja con cada duplicación
  3 arriba | cuántas veces se duplica
  lee | el costo es el de hoy, por uno menos la baja, elevado a las veces que se duplica.
figura: curva-experiencia
confunde:
  - [costo-escala, "Es más barato por ser más grande, desde el primer día. Aquí, por haberlo hecho muchas veces."]
---
## La idea
La primera vez que un equipo aplica una encuesta tarda el doble. **Repetir enseña:** se arman mejores rutas, se corrigen formatos y se desperdicia menos.

$C$ es el costo de hoy. $b$ es la baja en cada duplicación. $k$ cuenta duplicaciones de **todo lo hecho desde el comienzo**, no de lo que se hace en un año.

**Al principio se nota mucho y después poco.** De 1000 a 2000 hay una duplicación. La siguiente exige llegar a 4000 y la otra, a 8000.

En paneles solares, varios estudios encuentran una baja cercana a 20 % por duplicación, desde 1976.

## Un ejemplo resuelto
Datos inventados. Una empresa hizo 1000 visitas a 100 soles cada una. Su costo baja 10 % con cada duplicación. ¿Cuánto costará cuando llegue a 8000?
:::anota
$$\n{1}{100}\cdot(1-\n{2}{0.10})^{\n{3}{3}}=72.9$$
1 abajo | soles por visita, hoy
2 abajo | baja por duplicación
3 arriba | 1000, 2000, 4000, 8000
:::
Bajará 27 %, no 30 %: cada baja se aplica sobre un costo que ya bajó.

Si ofrece hoy a 73 soles pensando en ese futuro, pierde en cada visita hasta llegar.

## Problemas
### Dos duplicaciones
Un equipo cuesta 200 soles y su costo baja 20 % en cada duplicación. ¿Cuánto costará después de dos?
:::respuesta 128
Correcto.
:::
:::si 120
Restaste 40 % de una vez. La segunda baja se aplica sobre 160.
:::
:::si 80
Calculaste solo la baja: 40 % de 200.
:::
:::pista
Primero 160.
:::
:::solución
$200\cdot0.8^2=128$.
:::
### Cuántas duplicaciones
Se han fabricado 500 unidades. ¿Cuántas duplicaciones faltan para llegar a 8000?
:::respuesta 4
Correcto.
:::
:::si 16
Es cuántas veces más grande es. Cuenta cuántas veces se multiplica por 2.
:::
:::pista
500, 1000, 2000...
:::
:::solución
500, 1000, 2000, 4000, 8000: cuatro.
:::
### Producir más y costar menos
Un producto se abarató mientras se fabricaba más. ¿Fabricar más lo abarató?
:::opciones
- No se sabe solo con eso: también se vende más porque es más barato :: Correcto. Las dos flechas son posibles a la vez.
- Sí, es la curva de experiencia :: La curva describe que van juntas. La causa se prueba aparte.
- No, la causa siempre es el precio :: Tampoco se sabe con esos datos.
:::
:::pista
¿Qué pasa con las ventas cuando algo baja de precio?
:::
:::solución
La primera. Un caso más limpio es el armamento de la Segunda Guerra Mundial: se pidió por la guerra, no por su precio.
:::

## Cuándo no vale
- **Si lo que cuesta es la materia prima,** repetir no la abarata.
- **La gente se va.** Con mucha rotación de personal el equipo vuelve a empezar.
- **Proyectar muchas duplicaciones** con una tasa medida en pocas es adivinar.

## Para el informe
:::anota
"Con {1:una baja de 10 % por duplicación, como en los dos años anteriores}, la visita costará 73 soles {2:al llegar a 8000}."
1 arriba | de dónde sale la tasa
2 abajo | cuándo, no hoy
:::

## Dónde leerlo
- Max Roser, <a href="https://ourworldindata.org/learning-curve" target="_blank" rel="noreferrer">Learning curves</a>, en inglés. Los paneles solares, cómo se calcula y por qué cuesta probar la causa.
