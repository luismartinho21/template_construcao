# Website Institucional & Simulador de Pré-Orçamento — Grupo B.M.A & Filhos

Website desenvolvido em **React + TypeScript + Vite + Tailwind CSS v4**, pronto a publicar em qualquer alojamento estático (cPanel, Apache/Nginx, Cloudflare Pages, Vercel ou Netlify).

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
2. Introduza o código PIN padrão: **`bma2026`**
   - *(Para alterar o PIN, edite `const ADMIN_PIN = 'bma2026'` em `src/components/AdminModal.tsx`.)*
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

## 4. Como gerar e publicar em produção (`www.grupobma.pt`)
```bash
npm run build
```
O comando gera a pasta **`dist/`** com todos os ficheiros otimizados.
- **Alojamento tradicional (cPanel / FTP)**: carregue o conteúdo da pasta `dist/` para `public_html/`.
- **Cloudflare Pages / Vercel / Netlify**: configure o comando de build `npm run build` e o diretório de saída `dist`.

*(Nota: se publicar na raiz do domínio `www.grupobma.pt`, certifique-se de que `base` em `vite.config.ts` está definido como `'/'` ou `'./'`.)*

---

Desenvolvido por [lumar.email](https://lumar.email).
