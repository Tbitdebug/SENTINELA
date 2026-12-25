# SENTINELA — Perguntas do Projeto

## 1. O que motivou você a fazer esse projeto?

A ideia do SENTINELA surgiu da observação de problemas urbanos que podem afetar a segurança e a mobilidade das pessoas no dia a dia.

Uma situação que motivou a proposta foi a de pessoas, especialmente mulheres, que precisam caminhar sozinhas à noite e podem se sentir inseguras ao passar por locais com pouca iluminação, calçadas danificadas ou pouca circulação de pessoas.

Escolhi esse problema porque acredito que segurança pública também envolve as condições dos espaços urbanos. A falta de manutenção e de infraestrutura pode dificultar a circulação da população e aumentar a sensação de insegurança.

O documento da Política Nacional de Desenvolvimento Urbano, do Ministério das Cidades, aponta problemas como calçadas degradadas, praças abandonadas e ausência de iluminação pública em cidades brasileiras (referência B1).

A partir disso, pensei em uma solução que aproximasse a população da identificação desses problemas, utilizando um mapa interativo para visualizar e registrar ocorrências.

## 2. Qual o impacto social do seu projeto?

O SENTINELA tem como público-alvo a população em geral, especialmente pessoas que circulam a pé pelas cidades e enfrentam dificuldades relacionadas à infraestrutura urbana e à segurança dos espaços públicos.

Também pode beneficiar gestores municipais e profissionais responsáveis pela manutenção urbana, pois a organização de informações sobre problemas em diferentes locais pode ajudar na identificação de pontos que precisam de atenção.

A proposta é facilitar o registro e a visualização de problemas como iluminação pública deficiente e calçadas danificadas, incentivando a participação dos cidadãos na melhoria dos espaços urbanos.

Como possibilidade de expansão, o projeto poderia ser adaptado para outros municípios e, futuramente, contar com uma estrutura de armazenamento de dados e integração com órgãos públicos.

O impacto poderia ser avaliado por indicadores como quantidade de ocorrências registradas, tipos de problemas identificados, distribuição geográfica dos registros e quantidade de solicitações encaminhadas e atendidas. Esses indicadores são propostas para uma evolução futura, não resultados já alcançados pelo protótipo.

## 3. Como seu projeto funciona?

O SENTINELA funciona por meio de uma página web com um mapa interativo e um formulário de registro de ocorrências.

O percurso principal é:

1. O usuário acessa a plataforma e visualiza o mapa da cidade.
2. O usuário seleciona um ponto no mapa onde identificou um problema.
3. Escolhe a categoria da ocorrência, como iluminação pública, infraestrutura urbana ou atenção prioritária.
4. Descreve o problema no formulário e envia o registro.
5. A ocorrência é representada por um marcador colorido no mapa, permitindo sua identificação visual.

Para o desenvolvimento, foram utilizadas as seguintes tecnologias:

- **HTML5:** estruturação do conteúdo da página.
- **CSS3:** organização visual e estilização da interface.
- **JavaScript:** implementação das interações e funcionalidades.
- **Leaflet:** biblioteca utilizada para construir o mapa interativo.
- **OpenStreetMap:** fonte dos dados cartográficos utilizados na visualização do mapa (referências B2 e B3).

O mapa é apresentado inicialmente com a região do Rio de Janeiro. Os registros de exemplo utilizados na demonstração são fictícios, criados apenas para representar as categorias de ocorrências.

Atualmente, estão funcionando a visualização do mapa, os marcadores, a legenda, a seleção de localização e o formulário de registro.

O protótipo ainda possui limitações: os registros feitos pelo formulário não são armazenados permanentemente e desaparecem ao atualizar a página. Também não existe integração com órgãos públicos, envio real de alertas de emergência, compartilhamento de localização ou cálculo de rotas seguras. Essas funcionalidades fazem parte das possibilidades de evolução do projeto.

## 4. Faça o pitch do seu projeto

### SENTINELA: tecnologia e participação cidadã por cidades mais seguras

Você já precisou caminhar por uma rua mal iluminada ou desviar de uma calçada danificada? Situações como essas fazem parte da realidade de muitas pessoas e podem comprometer a mobilidade e a sensação de segurança nos espaços urbanos.

O SENTINELA nasceu com a proposta de utilizar a tecnologia para aproximar os cidadãos da identificação desses problemas.

Por meio de um mapa interativo, a plataforma permite visualizar pontos de atenção e registrar ocorrências relacionadas à iluminação pública e à infraestrutura urbana, indicando o local e descrevendo o problema encontrado.

A solução foi pensada para a população e também para, futuramente, apoiar gestores municipais na identificação de necessidades de manutenção e melhoria dos espaços públicos.

O SENTINELA ainda é um protótipo, mas representa o primeiro passo de uma ideia que pode crescer e alcançar diferentes cidades.

**SENTINELA: enxergar os problemas é o primeiro passo para transformar a cidade.**

### Capturas de tela da entrega

**1. Página inicial**

![Página inicial do SENTINELA](imagens/Inicio.png)

**2. Mapa interativo e legenda**

![Mapa interativo do SENTINELA](imagens/meio.jpg)

**3. Formulário de registro de ocorrência**

![Formulário de registro de ocorrência](imagens/fim.jpg)

## Bibliografia

### B1 — Política Nacional de Desenvolvimento Urbano: Características do Urbano Brasileiro

- **Autor ou instituição:** Ministério das Cidades — Governo Federal.
- **Publicação:** Política Nacional de Desenvolvimento Urbano, texto-base.
- **Link ou identificação da fonte:** https://www.gov.br/cidades/pt-br/acesso-a-informacao/acoes-e-programas/desenvolvimento-urbano-e-metropolitano/politica-nacional-de-desenvolvimento-urbano/arquivos/pndu_pndu_texto_base.pdf
- **Dados de acesso:** Acesso em 21 de dezembro de 2026.
- **Informação utilizada:** Discussão sobre carência de espaços públicos, calçadas degradadas e ausência de iluminação pública nas cidades brasileiras.
- **Onde foi utilizado:** Perguntas 1 e 2.

### B2 — Leaflet: JavaScript Library for Interactive Maps

- **Autor ou instituição:** Leaflet.
- **Publicação:** Documentação oficial da biblioteca.
- **Link ou identificação da fonte:** https://leafletjs.com/
- **Dados de acesso:** Acesso em 21 de dezembro de 2026.
- **Informação utilizada:** Documentação e recursos da biblioteca para criação de mapas interativos, marcadores e popups.
- **Onde foi utilizado:** Pergunta 3.

### B3 — OpenStreetMap: Copyright and License

- **Autor ou instituição:** OpenStreetMap Foundation.
- **Publicação:** Informações de direitos autorais e licença do OpenStreetMap.
- **Link ou identificação da fonte:** https://www.openstreetmap.org/copyright
- **Dados de acesso:** Acesso em 21 de dezembro de 2026.
- **Informação utilizada:** Identificação da fonte cartográfica utilizada no mapa e das condições de atribuição dos dados.
- **Onde foi utilizado:** Pergunta 3.