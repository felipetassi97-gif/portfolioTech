# Felipe Tassi — Portfólio

Portfólio pessoal de engenharia de software, com foco em backend, desenvolvimento full stack, IA aplicada e automação. Reúne projetos, tecnologias, currículos e canais de contato em português e inglês.

[Visitar portfólio](https://portfolio-tech-nine.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/felipe-tassi-a72910102)

## Sobre o projeto

Interface com identidade visual inspirada em terminais, animações em canvas, apresentação dos projetos e alternância entre PT/EN. O código está disponível para consulta e estudo da implementação.

## Tecnologias

- React 19 e TypeScript.
- TanStack Start e TanStack Router para aplicação e rotas.
- Vite 7 e Tailwind CSS 4.
- Componentes Radix UI e ícones Lucide.
- Integração de build com Cloudflare por meio de `@lovable.dev/vite-tanstack-config`.

## Executar localmente

Requer Node.js 22.12 ou superior e npm.

```bash
git clone https://github.com/felipetassi97-gif/portfolioTech.git
cd portfolioTech
npm ci
npm run dev
```

Acesse o endereço informado pelo Vite no terminal.

## Comandos

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Iniciar o servidor de desenvolvimento |
| `npx tsc --noEmit` | Verificar os tipos |
| `npm run lint` | Executar a análise estática |
| `npm run build` | Gerar o build de produção |
| `npm run preview` | Iniciar a prévia do build |
| `npm run format` | Formatar os arquivos com Prettier |

## Organização

```text
src/
  components/portfolio/  Seções visuais e dados dos projetos
  components/ui/         Componentes de interface
  context/               Idioma e traduções compartilhadas
  routes/                Página inicial e estrutura da aplicação
  styles.css             Estilos globais
public/                  Currículos, robots.txt e sitemap
```

Os projetos e suas descrições PT/EN ficam em `src/components/portfolio/projects.data.ts`. Os currículos estão em `public/felipe-tassi-cv-pt.pdf` e `public/felipe-tassi-cv-en.pdf`.

## Build e hospedagem

A configuração atual utiliza TanStack Start com entrada de servidor em `src/server.ts` e integração Cloudflare definida em `vite.config.ts` e `wrangler.jsonc`. A publicação exige configuração compatível com esse runtime; o build não deve ser tratado automaticamente como um site estático.

## Contribuições e uso

Sugestões e relatos de problemas podem ser enviados pelas issues do repositório. Antes de propor uma alteração, execute a verificação de tipos, o lint e o build.

Este repositório não possui uma licença de código aberto definida. A disponibilidade pública do código não concede, por si só, permissão de redistribuição ou uso dos textos, identidade visual e materiais pessoais.
