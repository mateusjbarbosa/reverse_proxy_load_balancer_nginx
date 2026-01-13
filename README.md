# Estudos sobre Proxy Reverso e Load Balancer com NGINX

Este repositório foi desenvolvido para consolidar e aplicar os conceitos de infraestrutura apresentados na [live do Fabrício Veronez](https://www.youtube.com/live/M9TwcTb5nFk?si=kLodJduxgFv7A0Ax) sobre o assunto.

## Sobre

O projeto simula um ambiente de produção real utilizando Node.js e NGINX. A estrutura consiste em três serviços distintos que renderizam páginas HTML simples, identificadas por cores:

- Serviço Azul: Simula uma aplicação padrão (1 instância).
- Serviço Verde: Simula uma aplicação padrão (1 instância).
- Serviço Vermelho: Simula uma aplicação de alta demanda, provisionada com 3 instâncias para demonstrar a distribuição de carga.

Cada serviço exibe o Hostname da instância que respondeu à requisição. Isso é fundamental para validar visualmente se o balanceamento de carga está distribuindo o tráfego corretamente entre as instâncias do serviço vermelho.

## Conceitos

Antes de demonstrar a aplicação, vamos aos conceitos aprendidos neste projeto.

### Proxy Reverso

Atua como um intermediário entre os clientes (internet) e os servidores de aplicação. Em vez de expor cada serviço diretamente, o Proxy Reverso recebe todas as requisições e as encaminha para o serviço interno correto.

**Vantagens aplicadas neste projeto:**

- Abstração de IPs e Portas: O usuário acessa nomes de domínio amigáveis (ex: azul.minhaaplicacao.com) em vez de endereços como 10.27.0.109:3000.
- Segurança: As instâncias Node.js ficam protegidas dentro de uma rede interna, sem exposição direta à internet.
- Ponto Único de Entrada: Facilita a gestão de certificados SSL e logs.

#### Arquitetura sem Proxy Reverso

```mermaid
architecture-beta
  group server(server)[Servidor]

  service blue(internet)[Azul] in server
  service green(internet)[Verde] in server
  service red01(internet)[Vermelho 01] in server
  service red02(internet)[Vermelho 02] in server
  service red03(internet)[Vermelho 03] in server

  service internet(internet)[Internet]

  junction internet_point
  junction app_point

  blue:L <-- R:app_point
  green:L <-- L:app_point
  red01:L <-- T:app_point
  red02:L <-- B:app_point
  red03:L <-- L:app_point

  app_point:L -- R:internet
```

#### Arquitetura com Proxy Reverso

```mermaid
architecture-beta
  group server(server)[Servidor]

  service blue(internet)[Azul] in server
  service green(internet)[Verde] in server
  service red01(internet)[Vermelho 01] in server
  service red02(internet)[Vermelho 02] in server
  service red03(internet)[Vermelho 03] in server
  service reverse_proxy(internet)[Proxy Reverso] in server

  service internet(internet)[Internet]

  junction internet_point
  junction app_point

  blue:L <-- R:app_point
  green:L <-- L:app_point
  red01:L <-- T:app_point
  red02:L <-- B:app_point
  red03:L <-- L:app_point

  app_point:L -- R:reverse_proxy
  reverse_proxy:L -- L:internet
```

### Load Balancer
