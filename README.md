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

![Arquitetura sem Proxy Reservo](docs/without-reserve-proxy.png)

#### Arquitetura com Proxy Reverso

![Arquitetura com Proxy Reverso](docs/with-reverse-proxy.png)

### Load Balancer

Enquanto o Proxy Reverso encaminha a requisição para o serviço correto, o Load Balancer decide para qual instância específica desse serviço a requisição deve ir.

No caso da nossa Aplicação Vermelha, o NGINX utiliza algoritmos para distribuir as chamadas entre as três instâncias disponíveis. Isso garante que nenhuma máquina seja sobrecarregada e aumenta a disponibilidade do sistema: se uma instância falhar, as outras continuam atendendo.

Na configuração de exemplo, coloquei um peso 3 na instância Vermelha 01, para simular que ela seria a que mais recebe carga e as outras duas ficam como auxiliares em momentos de pico.

![Arquitetura com Load Balancer](docs/with-load-balancer.png)

## Para executar o projeto

1. Provisione o ambiente com [Docker Compose](https://docs.docker.com/compose/), caso não possua, basta seguir o processo de instalação descrito na documentação.

```sh
$ docker compose up # utilize a flag -d para otimir os logs e liberar o terminal, caso queira
```

Esse comando vai fazer o _build_ local dos serviços e provisionar os recursos.

2. Acesse os _endpoints_ abaixo para abrir as aplicações:

- http://blue.127.0.0.1.nip.io
- http://green.127.0.0.1.nip.io
- http://red.127.0.0.1.nip.io

Note que a aplicação Vermelha vai trocar o Host a cada nova requisicão, enquanto a Azul e Verde se manterão no mesmo host.

### Sobre o nip.io

[nip.io](https://nip.io/) é um serviço simples para evitar ficarmos sobrescrevendo o arquivo `/etc/hosts` da máquina para testar domínios personalizados.
