---
en: social return on investment, SROI
simbolos: [SROI, "V", "p", "o", "I"]
alias: [retorno social de la inversión, SROI, valor social, peso muerto, desplazamiento, atribución, deadweight, displacement, attribution, drop-off, social return on investment]
preguntas: ["¿Qué quiere decir que cada sol invertido genera 1.35 de valor social?", "¿Le puedo creer a un SROI?"]
respuesta: "Es el valor en dinero de lo que logró un proyecto, descontando lo que habría pasado igual y lo que hicieron otros, dividido entre lo invertido."
formula: |
  $$\text{SROI}=\frac{\n{1}{V}\,(1-\n{2}{p})\,(1-\n{3}{o})}{\n{4}{I}}$$
  1 arriba | valor en soles de todos los cambios
  2 abajo | parte que habría pasado igual
  3 arriba | parte que se debe a otros
  4 abajo | lo que se invirtió
  lee | el retorno social es el valor de los cambios, por la parte que no habría ocurrido sola, por la parte que no se debe a otros, dividido entre lo invertido.
figura: sroi
confunde:
  - [costo-beneficio, "**\"Un SROI de 3 es mejor que un proyecto con SROI de 2.\"** Es falso si cada uno eligió sus valores y sus descuentos. El costo-beneficio también pasa todo a dinero, con reglas más comunes entre estudios. En los dos, lo más frágil es el efecto que se supone."]
  - [adicionalidad, "Esa quita lo que habría ocurrido igual, lo que fue a otros y lo que desplazó. Esta pone en soles lo que queda."]
---
## La idea
Una fundación capacitó a jóvenes y 50 consiguieron empleo. Dice que cada empleo vale 4000 soles para la sociedad y que invirtió 60 000. Según esa cuenta, cada sol generó $200\,000/60\,000=3.33$. Pero algunos habrían conseguido trabajo sin el curso.

El **retorno social de la inversión** (*social return on investment*, SROI) descuenta antes de dividir:

- **Peso muerto** (*deadweight*). Lo que habría pasado igual. Es el [[contrafactual]] con otro nombre.
- **Atribución** (*attribution*). La parte que lograron otros, como un programa del municipio.
- **Desplazamiento** (*displacement*). Lo que se le quitó a alguien, como el puesto que otro joven perdió.
- **Disminución** (*drop-off*). Lo que se va perdiendo cada año.

## Un ejemplo resuelto
Sin el curso habría conseguido empleo el 40 %. De lo que queda, el 25 % se debe a una bolsa de trabajo municipal:
:::anota
$$\frac{\n{1}{200\,000}\cdot\n{2}{0.60}\cdot\n{3}{0.75}}{\n{4}{60\,000}}=\frac{90\,000}{60\,000}=1.5$$
1 arriba | 50 empleos por 4000 soles
2 abajo | lo que no habría pasado solo
3 arriba | lo que no hicieron otros
4 abajo | lo invertido
:::
El resultado bajó de 3.33 a 1.5. Ahora se cambia un supuesto. Si el peso muerto fuera de 70 %, el valor sería $200\,000\cdot0.30\cdot0.75=45\,000$ y el retorno, $0.75$. **El mismo proyecto pasa de ganar a perder** por una cifra que casi nunca se midió.

## Problemas
### Retorno con dos descuentos
Los cambios de un proyecto valen 100 000 soles. El 50 % habría ocurrido igual, y el 20 % de lo que queda se debe a otros. Se invirtieron 20 000. ¿Cuál es el retorno social?
:::respuesta 2
Correcto.
:::
:::si 5
Falta descontar lo que habría ocurrido igual y lo que hicieron otros.
:::
:::si 1.5
Sumaste los dos descuentos. El segundo se aplica solo a lo que quedó del primero.
:::
:::si 2.5
Falta descontar lo que hicieron otros.
:::
:::pista
$100\,000\cdot0.5\cdot0.8$, y se divide entre lo invertido.
:::
:::solución
$100\,000\cdot0.5\cdot0.8=40\,000$ y $40\,000/20\,000=2$.
:::
### Beneficio que se va perdiendo
El beneficio es de 10 000 soles el primer año, y cada año se mantiene solo la mitad del anterior. ¿Cuánto suma en tres años, sin tasa de descuento?
:::respuesta 17500
Correcto.
:::
:::si 30000
Supusiste que el beneficio completo dura los tres años.
:::
:::si 20000
Restaste 5000 soles por año. Cada año queda la mitad del anterior: 10 000, 5000 y 2500.
:::
:::pista
El segundo año son 5000.
:::
:::solución
$10\,000+5000+2500=17\,500$ soles.
:::
### Dos proyectos y dos cifras
Una fundación informa un retorno de 6 y otra de 2, calculados por equipos distintos. ¿Qué se puede decir?
:::opciones
- Poco, hasta comparar los valores y los descuentos que usó cada una :: Correcto. La cifra depende de decisiones que cada equipo tomó por su cuenta.
- Que la primera es tres veces más eficiente :: Solo si las dos cuentas siguieran las mismas reglas.
- Que las dos son malas, porque pasan de 1 :: Pasar de 1 quiere decir que el valor supera lo invertido.
:::
:::pista
¿Quién decidió cuánto vale cada cambio?
:::
:::solución
La primera. La propia guía del método advierte que no se comparen solo los cocientes de distintas organizaciones.
:::

## Cuándo no vale
- **No mide el efecto, lo supone.** Si nadie comparó con un grupo parecido, el peso muerto es una opinión con forma de porcentaje.
- **El precio de algo sin mercado es discutible.** Poner en soles la confianza o la autoestima exige decir de dónde salió cada valor.
- **No reemplaza al costo-beneficio** que pide una entidad pública con sus propias reglas.
- **Un solo número esconde mucho.** Se presenta siempre con un rango y con el supuesto que más lo cambia.

## Para el informe
:::anota
"Por cada sol invertido se estiman 1.5 soles de valor social. {1:Con otros supuestos razonables, entre 0.75 y 2}. {2:El supuesto que más pesa es cuántos habrían conseguido empleo sin el curso}."
1 arriba | un rango, no una sola cifra
2 abajo | lo que convendría medir la próxima vez
:::

## Dónde leerlo
- <a href="https://www.fi-compass.eu/sites/default/files/publications/Cabinet_office_A_guide_to_Social_Return_on_Investment.pdf" target="_blank" rel="noreferrer">A guide to social return on investment</a>, oficina del gabinete británico, en inglés. Es la guía que más se usa. Aquí se leyó hasta la mitad del cálculo del impacto.
- <a href="https://dcj.nsw.gov.au/documents/about-us/facsiar/facsiar-publications-and-resources/FACSIAR-Guide-Social-Return-on-Investment-SROI-Approach.pdf" target="_blank" rel="noreferrer">Guía sobre el uso del SROI</a>, gobierno de Nueva Gales del Sur, en inglés. Explica por qué suele salir inflado y en qué se diferencia del costo-beneficio.
