# Sugestoes de Melhorias - StudyFlow

## 1. Arquitetura e Organizacao

### 1.1 Centralizar chamadas de API
**Problema:** URLs hardcoded (`http://localhost:3001`) espalhadas por todos os componentes.
**Sugestao:** Criar um modulo `src/services/api.ts` com uma instancia base e funcoes para cada endpoint.

```ts
const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001'

export async function fetchSessions() {
  const res = await fetch(`${API_BASE}/sessions`)
  return res.json()
}
// ... demais funcoes
```
**Beneficio:** Facilita troca de backend, evita repeticao e centraliza tratamento de erros.

### 1.2 Criar custom hooks para logica de dados
**Problema:** Logica de fetch, loading e refresh duplicada em `SessionList`, `PdrList` e `Reviews`.
**Sugestao:** Criar hooks como `useSession()`, `usePdrs()`, `useReviews()` em `src/hooks/`.

```ts
function useSessions() {
  const [sessions, setSessions] = useState<Session[]>([])
  const [loading, setLoading] = useState(true)
  // ... logica de fetch, create, update, delete
  return { sessions, loading, create, update, remove }
}
```
**Beneficio:** Componentes ficam focados em renderizacao, logica reutilizavel.

### 1.3 Comunicacao entre componentes (Form ↔ List)
**Problema:** `SessionForm` usa `window.location.reload()` para atualizar a lista apos criar uma sessao. `PdrForm` nao atualiza a `PdrList` de forma alguma.
**Sugestao:** Elevar o estado para o componente pai (`Home`/`Pdr`) ou usar um hook compartilhado, passando callback `onCreated` para os forms.

```tsx
// Home.tsx
const { sessions, loading, create, refresh } = useSessions()
return (
  <div>
    <SessionForm onCreated={refresh} />
    <SessionList sessions={sessions} loading={loading} />
  </div>
)
```
**Beneficio:** Elimina reload da pagina, melhora UX e performance.

---

## 2. Tratamento de Erros e Validacao

### 2.1 Tratamento de erros nas respostas HTTP
**Problema:** Nenhum componente verifica `res.ok` antes de processar a resposta. Se a API retornar 400/500, o codigo tenta fazer `.json()` no erro.
**Sugestao:**

```ts
const res = await fetch(url)
if (!res.ok) throw new Error(`Erro ${res.status}`)
return res.json()
```

### 2.2 Validacao do formulario de Reviews
**Problema:** O formulario de `Reviews.tsx` permite enviar sem selecionar uma sessao (`sessionId: 0`).
**Sugestao:** Adicionar validacao antes do submit e usar `required` no `<select>`.

### 2.3 Substituir `alert()` por feedback visual
**Problema:** Uso de `alert()` e `confirm()` nativos do browser em todos os formularios.
**Sugestao:** Criar um componente simples de Toast/Notificacao ou usar mensagens inline no formulario.
**Beneficio:** UX mais moderna, nao bloqueia a thread principal.

### 2.4 Tratar erros nos `useEffect`
**Problema:** Em `Reviews.tsx`, os fetchs dentro do `useEffect` nao tem `.catch()`.
**Sugestao:** Adicionar tratamento de erro consistente em todas as chamadas.

---

## 3. TypeScript e Tipagem

### 3.1 Remover uso de `as any`
**Problema:** Em `SessionForm.tsx:63`, o cast `as any` no `onChange` do select de status elimina a seguranca de tipo.
**Sugestao:** Usar um type guard ou cast para o tipo union correto:

```ts
onChange={(e) => {
  const val = e.target.value
  if (val === 'pendente' || val === 'concluida' || val === 'adiada') {
    setStatus(val)
  }
}}
```

### 3.2 Tipo `ApiResponse<T>` nao utilizado
**Problema:** O tipo `ApiResponse<T>` esta definido em `types/index.ts` mas nunca e usado.
**Sugestao:** Remover ou integrar nas chamadas de API.

### 3.3 Criar tipo para as paginas
**Problema:** O tipo literal `'home' | 'reviews' | 'pdr'` esta duplicado em `App.tsx` e `Nav.tsx`.
**Sugestao:** Exportar um tipo `Page` em `types/index.ts`.

---

## 4. Performance

### 4.1 Evitar `window.location.reload()`
**Problema:** `SessionForm` recarrega a pagina inteira apos criar uma sessao.
**Impacto:** Perde todo o estado da aplicacao, re-renderiza tudo, UX ruim.
**Sugestao:** Usar callback de refresh conforme item 1.3.

### 4.2 Evitar re-fetch desnecessario
**Problema:** O padrao `refreshKey` causa um novo GET a cada mutacao, mesmo quando a resposta do POST/PUT ja poderia atualizar o estado local.
**Sugestao:** Atualizar o estado local otimisticamente ou usar a resposta da mutacao.

```ts
// Ao inves de refetch completo:
const created = await res.json()
setSessions(prev => [...prev, created])
```

### 4.3 Adicionar `key` estavel nas listas
**Problema:** As keys usam `id` do json-server (auto-incremento), o que e adequado. Nenhum problema aqui, mas garantir que nunca use index como key.

---

## 5. UX e Interface

### 5.1 Informacoes de tempo nao exibidas na SessionList
**Problema:** `SessionList` nao mostra `timePlanned` nem `timeSpent`, embora sejam coletados no formulario.
**Sugestao:** Adicionar exibicao do tempo planejado vs gasto, possivelmente com barra de progresso.

```tsx
<span>Tempo: {session.timeSpent}/{session.timePlanned} min</span>
```

### 5.2 Nao e possivel editar sessoes/PDRs
**Problema:** So e possivel alterar o status. Nao ha como editar titulo, tempo, notas, etc.
**Sugestao:** Adicionar modo de edicao inline ou modal de edicao.

### 5.3 Sem filtros ou ordenacao
**Problema:** Todas as listas mostram todos os itens sem opcao de filtrar ou ordenar.
**Sugestao:** Adicionar filtros por status, ordenacao por data/prioridade/dificuldade.

### 5.4 Sem indicacao visual de tarefas atrasadas
**Problema:** PDRs com `dueDate` no passado nao tem destaque visual.
**Sugestao:** Comparar `dueDate` com a data atual e aplicar estilo de alerta.

### 5.5 Data de criacao nao exibida
**Problema:** `createdAt` e salvo mas nunca mostrado ao usuario.
**Sugestao:** Exibir a data de criacao nas listas.

---

## 6. Seguranca

### 6.1 Sem sanitizacao de input
**Problema:** Conteudo das notas e titulos e renderizado diretamente. Embora React escape HTML por padrao, e bom ter ciencia disso.
**Status:** Risco baixo com React, mas atentar ao migrar para `dangerouslySetInnerHTML`.

### 6.2 API sem autenticacao
**Problema:** json-server nao tem nenhuma camada de autenticacao.
**Sugestao:** Para producao, implementar backend real com autenticacao (JWT/session).

---

## 7. Qualidade de Codigo

### 7.1 CSS com classes genericas
**Problema:** Nomes como `.session`, `.pdr` sao muito genericos e podem colidir.
**Sugestao:** Adotar CSS Modules (ja suportado pelo Vite) ou convencao BEM.

```css
/* CSS Modules: SessionList.module.css */
.card { ... }
.card__title { ... }
```

### 7.2 Logica duplicada entre SessionList e PdrList
**Problema:** Os dois componentes tem estrutura quase identica (fetch, loading, refreshKey, handleUpdate, handleDelete).
**Sugestao:** Criar um hook generico `useCrud<T>()` ou ao menos extrair o padrao de fetch+refresh.

### 7.3 Variavel de ambiente para URL da API
**Problema:** URL da API hardcoded em todos os arquivos.
**Sugestao:** Usar `import.meta.env.VITE_API_URL` com fallback, configurado em `.env`.

---

## 8. Testes

### 8.1 Sem testes automatizados
**Problema:** Nenhum teste unitario ou de integracao no projeto.
**Sugestao:** Adicionar Vitest (compativel com Vite) + React Testing Library.

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom
```

Prioridade de testes:
1. Hooks customizados (logica de negocio)
2. Formularios (validacao e submit)
3. Listas (renderizacao condicional)

---

## 9. DevOps e Configuracao

### 9.1 Script `dev-full` nao funciona no Windows
**Problema:** `npm run dev-api & npm run dev` usa `&` do bash, que nao funciona no cmd/PowerShell do Windows.
**Sugestao:** Usar `concurrently`:

```json
"dev-full": "npx concurrently \"npm run dev-api\" \"npm run dev\""
```

### 9.2 Sem `.gitignore`
**Problema:** Nao foi encontrado `.gitignore` no projeto (e tambem nao e um repositorio git).
**Sugestao:** Inicializar git e adicionar `.gitignore` com `node_modules/`, `dist/`, `.env`.

### 9.3 Sem `.env.example`
**Problema:** Nao ha documentacao de variaveis de ambiente necessarias.
**Sugestao:** Criar `.env.example` com `VITE_API_URL=http://localhost:3001`.

---

## 10. Acessibilidade

### 10.1 Labels nao associados aos inputs
**Problema:** Os `<label>` nos formularios nao usam `htmlFor` nem envolvem o input.
**Sugestao:** Associar via `htmlFor` e `id`:

```tsx
<label htmlFor="title">Titulo:</label>
<input id="title" ... />
```

### 10.2 Botoes sem texto acessivel
**Problema:** Botoes com apenas emoji (ex: icones) podem nao ser legiveis por leitores de tela.
**Sugestao:** Adicionar `aria-label` quando o texto do botao depende de emoji.

### 10.3 Sem skip navigation
**Sugestao:** Adicionar link "pular para conteudo" para navegacao por teclado.

---

## Resumo de Prioridades

| Prioridade | Melhoria | Impacto |
|:---:|---|---|
| **Alta** | Remover `window.location.reload()` (1.3, 4.1) | UX, Performance |
| **Alta** | Centralizar API + tratar erros HTTP (1.1, 2.1) | Manutencao, Robustez |
| **Alta** | Validar formulario de Reviews (2.2) | Bug fix |
| **Alta** | Script `dev-full` cross-platform (9.1) | DX |
| **Media** | Custom hooks para dados (1.2, 7.2) | Manutencao |
| **Media** | Exibir tempo na SessionList (5.1) | UX |
| **Media** | Remover `as any` (3.1) | Tipagem |
| **Media** | Adicionar testes (8.1) | Qualidade |
| **Media** | Labels acessiveis (10.1) | Acessibilidade |
| **Baixa** | CSS Modules (7.1) | Manutencao |
| **Baixa** | Filtros e ordenacao (5.3) | UX |
| **Baixa** | Edicao de itens (5.2) | Funcionalidade |
| **Baixa** | `.gitignore` e `.env` (9.2, 9.3) | DevOps |
