---
en: what works, public works programs, workfare
simbolos: ["p", "w"]
alias: [empleo temporal, programas de empleo temporal, obras públicas intensivas en mano de obra, Trabaja Perú, Lurawi Perú, public works, workfare]
preguntas: ["¿Sirve dar empleo temporal?", "¿Cuánto gana de verdad quien entra a un programa de empleo temporal?"]
respuesta: "El empleo temporal sube el ingreso mientras dura, bastante menos que el sueldo que paga, porque la gente deja otros trabajos. Después casi no queda efecto."
formula: |
  $$\text{ganancia}=\n{1}{p}-\n{2}{w}$$
  1 arriba | lo que paga el programa
  2 abajo | lo que deja de ganar en otra cosa
  lee | la ganancia es lo que paga el programa, menos lo que la persona deja de ganar por estar ahí.
figura: funciona-obras
confunde:
  - [adicionalidad, "**\"Pagamos 1000 soles al mes, así que cada familia tiene 1000 más.\"** Es falso. Casi nadie estaba sin hacer nada. La otra ficha hace el mismo descuento con empleos y créditos."]
  - [funciona-empleo, "Esa busca un empleo duradero. Este es un ingreso por unos meses, y sirve sobre todo en una crisis."]
---
## La idea
Una municipalidad contrata gente por unos meses para limpiar canales. Se cuentan los jornales pagados y se anuncia ese número. Faltan dos preguntas: **qué hacían antes y qué hacen después.**

En Costa de Marfil se sortearon los cupos entre jóvenes de ciudades. El trabajo duraba siete meses, con el sueldo mínimo formal:

- **Durante el programa,** ganaban 27 083 francos más al mes que los demás. El programa les pagaba unos 55 000. La otra mitad la habían dejado de ganar en otros trabajos.
- **Quince meses después,** no había más empleo ni cambios de conducta. El ingreso era cerca de 10 % mayor, sin que se pueda asegurar.
- **El ahorro** sí seguía siendo mayor.
- El programa costó cerca del doble de lo que subió los ingresos.

**No quiere decir que no sirva.** Sirve si lo que se busca es que la gente coma durante una sequía o una crisis, y si la obra vale la pena. No sirve si se promete empleo para después.

En la cuenta, $p$ es lo que paga el programa y $w$ lo que la persona deja de ganar.

## Un ejemplo resuelto
Un programa paga 1000 soles al mes. Antes de entrar, la gente ganaba en promedio 700 en trabajos sueltos, y mientras participa todavía consigue 200.
:::anota
$$\n{1}{1000}-\n{2}{(700-200)}=\n{3}{500}$$
1 arriba | sueldo del programa
2 abajo | lo que dejó de ganar
3 arriba | lo que mejora su mes
:::
Si el programa gasta 1500 soles por persona al mes, contando herramientas y supervisión, **cada sol que gana la familia cuesta tres.** La obra debería valer la diferencia. Por eso se evalúa también la obra: si el canal quedó bien y sigue funcionando.

## Problemas
### Ganancia de verdad
Un programa paga 1000 soles al mes. Quien entra deja trabajos que le daban 450. ¿Cuántos soles mejora su mes?
:::respuesta 550
Correcto.
:::
:::si 1000
Es lo que recibe. Falta quitar lo que dejó de ganar.
:::
:::si 1450
Los sumaste. Para entrar tuvo que dejar los otros.
:::
:::pista
$p-w$.
:::
:::solución
$1000-450=550$.
:::
### Costo por cada sol
Un programa gasta 1800 soles por persona al mes y mejora su ingreso en 600. ¿Cuántos soles gasta por cada sol que mejora?
:::respuesta 3
Correcto. Una transferencia directa costaría bastante menos, pero no dejaría una obra.
:::
:::si 0.33
Dividiste al revés.
:::
:::si 1200
Es la resta.
:::
:::pista
1800 entre 600.
:::
:::solución
$1800/600=3$.
:::
### Cuándo recomendarlo
¿En cuál de estos casos recomendarías empleo temporal?
:::opciones
- Después de una inundación, para limpiar canales mientras no hay cosecha :: Correcto. La gente deja de ganar poco por participar, y la obra hace falta.
- Para que los jóvenes consigan empleo formal el próximo año :: Es lo que no se vio quince meses después.
- En plena cosecha, para dar más ingresos :: Dejarían la cosecha, y la ganancia sería pequeña.
:::
:::pista
¿Dónde es más chico lo que se deja de ganar?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La cuenta supone que se sabe lo que habría ganado.** Se obtiene de un grupo de comparación, no preguntando.
- **Es un estudio en ciudades de un país.** En el campo y en temporada seca se deja de ganar menos.
- **No incluye el valor de la obra** ni el de tener algo que hacer. Se dicen aparte.

## Para el informe
:::anota
"El programa paga 1000 soles al mes, y {1:el ingreso de la familia mejora en unos 500}. {2:No esperamos más empleo cuando termine}. {3:Se justifica por la emergencia y por los canales que quedan limpios}."
1 arriba | descontado lo que deja de ganar
2 abajo | lo que no se promete
3 abajo | por qué hacerlo igual
:::

## Dónde leerlo
- Bertrand y otros, 2021, <a href="https://nber.org/system/files/working_papers/w28664/w28664.pdf" target="_blank" rel="noreferrer">Do Workfare Programs Live Up to Their Promises?</a>, en inglés.
