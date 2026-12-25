---
en: declining discount rate, long-term discounting
simbolos: ["F", "r", "n"]
alias: [tasa de descuento de largo plazo, tasa decreciente, declining discount rate, generaciones futuras, proyectos de largo plazo, reforestación]
preguntas: ["¿Por qué un beneficio en cincuenta años casi no cuenta?", "¿Qué tasa se usa para un bosque o una represa?"]
respuesta: "Con 8 % al año, lo que ocurre en cincuenta años casi desaparece de la cuenta. Por eso los proyectos muy largos usan una tasa menor."
formula: |
  $$\text{hoy}=\frac{\n{1}{F}}{(1+\n{2}{r})^{\n{3}{n}}}$$
  1 arriba | lo que se recibirá
  2 abajo | tasa de descuento
  3 arriba | años que faltan
  lee | el valor de hoy es lo que se recibirá, entre uno más la tasa elevado a los años que faltan.
figura: largo-plazo
confunde:
  - [valor-presente, "Es la misma cuenta. Aquí se mira qué pasa cuando los años son muchos."]
  - [precio-carbono, "**\"La tasa es un detalle técnico.\"** Es falso. En daños a cien años, elegirla es casi elegir el resultado."]
---
## La idea
Un bosque plantado hoy dará un millón de soles en cincuenta años. Con una tasa de 8 %, eso vale 21 000 soles. **Con esa cuenta nunca se planta un bosque,** ni se cuida una laguna, ni se evita un daño que verán los nietos.

$F$ es lo que se recibirá, $r$ la tasa y $n$, los años.

Hay dos razones para usar una tasa menor si el plazo es largo:

1. **Nadie sabe cuál será la tasa correcta** en cincuenta años. Al promediar las posibles, las bajas pesan más, porque son las que dejan algo.
1. **Quienes recibirán el beneficio no están aquí para opinar.**

El Perú fija 8 % para la mayoría de los proyectos y estas para los largos:

| Años | Tasa |
|:--|--:|
| 21 a 49 | 5.5 % |
| 50 a 74 | 4 % |
| 75 a 99 | 3 % |
| 100 a 199 | 2 % |
| 200 o más | 1 % |

## Un ejemplo resuelto
Datos inventados. El millón del bosque, con la tasa para cincuenta años:
:::anota
$$\frac{\n{1}{1\,000\,000}}{(1+\n{2}{0.04})^{\n{3}{50}}}=140\,713$$
1 arriba | soles en cincuenta años
2 abajo | tasa de largo plazo
3 arriba | años
:::
Son 140 713 soles y no 21 321. Vale 6.6 veces más, y el bosque es el mismo.

**Una regla rápida:** 72 entre la tasa da los años en que el valor cae a la mitad. Con 8 % son nueve años. Con 4 %, dieciocho.

## Problemas
### Dos años
¿Cuántos soles valen hoy 1000 que se recibirán en dos años, con una tasa de 10 %?
:::respuesta 826
Correcto.
:::
:::si 800
Restaste 10 % dos veces sobre 1000.
:::
:::si 909
Descontaste un solo año.
:::
:::pista
$1000/1.1^2$.
:::
:::solución
$1000/1.21=826$.
:::
### Mitades
Con 8 %, el valor cae a la mitad cada nueve años. ¿Cuántos soles valen hoy 1600 que se recibirán en 36 años?
:::respuesta 100
Correcto.
:::
:::si 400
Dividiste entre 4. Son cuatro mitades seguidas.
:::
:::si 200
Son tres mitades. Falta una.
:::
:::pista
1600, 800, 400...
:::
:::solución
$1600/2^4=100$.
:::
### Tasa elegida al final
Una represa no conviene con 8 %. El equipo prueba con 4 % y sale bien. ¿Qué se hace?
:::opciones
- Usar la tasa oficial para su plazo y mostrar la otra como prueba :: Correcto. La tasa se fija antes. Buscarla hasta que funcione justifica cualquier obra.
- Usar 4 %, porque el agua es importante :: La importancia va en los beneficios, no en la tasa.
- Usar 6 %, el punto medio :: No responde a ninguna regla.
:::
:::pista
¿Cuándo se eligió la tasa?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si el daño no se puede reparar,** como una especie que desaparece, ponerlo en soles y descontarlo esconde lo principal.
- **Si se compara con un proyecto corto,** se dice que cada uno usó su tasa.
- **Los beneficios lejanos son los más inciertos.** Una tasa baja les da peso, no los hace seguros.

## Para el informe
:::anota
"El bosque vale 140 713 soles de hoy, {1:con la tasa oficial de 4 % para cincuenta años}. {2:Con 8 % valdría 21 321}."
1 arriba | la que corresponde al plazo
2 abajo | cuánto depende de ella
:::

## Dónde leerlo
- MEF, <a href="https://www.mef.gob.pe/contenidos/inv_publica/anexos/anexo11_directiva001_2019EF6301.pdf" target="_blank" rel="noreferrer">Anexo 11: parámetros de evaluación social</a>. La tabla de tasas, leída en diciembre de 2026.
