### Commanders

## Estrutura:
- Todos os comandos são engatilhados pelo metodo estatico dispatch, não é possível acessar a classe sem acionar ele 1x.3
- O estado da classe é estatico, ou seja, a instancia da classe é persistente e unica, uma vez que chamada, para poder contemplar estados e valores sempre iguais para qualquer gerenciador que pedir seu valor no metodo trigger.

**trigger**:
- Cada Commando vai colocar no contrato o que sua trigger (que é o valor contemplado na classe), vai fazer, pode ser void, pode devolver valores, pode executar algo... e isto, paralelamente a quem chamar, sempre persistindo o mesmo valor.

## CheckMemoryInUseCommand

- A classe ```CheckMemoryInUseCommand``` é um comando para verificar o consumo de memoria na maquina em uso, se detectado que há um alto consulto (```memoryThreshold```), segurará a função e só será liberada da função após o consumo abaixar.
