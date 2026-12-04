# Website Institucional & Simulador de Pré-Orçamento — Vértice Obra

> **Demo ao vivo (GitHub Pages):** [https://luismartinho21.github.io/template_construcao/](https://luismartinho21.github.io/template_construcao/)

Template de website institucional para empresas de construção, remodelações e coberturas desenvolvido em **React + TypeScript + Vite + Tailwind CSS v4**, pronto a adaptar para novos clientes e publicar em qualquer alojamento estático (GitHub Pages, cPanel, Apache/Nginx, Cloudflare Pages, Vercel ou Netlify).

*(Pode clicar em **"Use this template"** no GitHub para criar rapidamente um novo repositório para cada cliente.)*

---

## 1. Requisitos & Instalação Local
Certifique-se de que tem o **Node.js (v18+)** instalado.

```bash
npm install
npm run dev      # abre em http://localhost:5173 para testar localmente
```

---

## 2. Como usar o Painel de Controlo Admin
O site inclui um **Painel Admin** integrado para editar textos, contactos, preços por m² do simulador e obras do portfólio sem mexer diretamente em código:

1. Desça até ao **rodapé** do site e clique no botão **`Admin`** (canto inferior direito).
2. Introduza o código PIN padrão: **`admin2026`**
   - *(Para alterar o PIN, edite `const ADMIN_PIN = 'admin2026'` em `src/components/AdminModal.tsx`.)*
3. Faça as alterações pretendidas nas abas:
   - **Empresa & Contactos** (telefone, WhatsApp, e-mail, morada, frase principal)
   - **Simulador (€/m²)** (intervalos de preço por m² para Residencial, Comercial e Armazém)
   - **Obras / Portfólio** (adicionar, editar ou remover projetos)
4. Clique em **Guardar Pré-Visualização** para testar imediatamente no browser.
5. Para tornar as alterações **permanentes para todos os visitantes**:
   - Vá ao separador **Exportar & Publicar** e clique em **Descarregar `siteData.ts`**;
   - Substitua o ficheiro `src/data/siteData.ts` pelo ficheiro descarregado;
   - Execute `npm run build` e publique a nova pasta `dist/`.

---

## 3. Como substituir as imagens por fotos reais das obras
Coloque as fotografias reais da empresa na pasta `public/images/` mantendo os nomes (ou atualizando os caminhos no Painel Admin):
- `public/images/hero-roof.jpg`
- `public/images/service-sandwich.jpg`
- `public/images/service-renovation.jpg`
- `public/images/project-pavilion.jpg`

---

## 4. Como gerar e publicar em produção
```bash
npm run build
```
O comando gera a pasta **`dist/`** com todos os ficheiros otimizados.
- **Alojamento tradicional (cPanel / FTP)**: carregue o conteúdo da pasta `dist/` para `public_html/`.
- **Cloudflare Pages / Vercel / Netlify**: configure o comando de build `npm run build` e o diretório de saída `dist`.

---

Desenvolvido por [lumar.email](https://lumar.email).
