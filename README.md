# StudyFlow - Organizador de Estudos + PDR 🚀 **Atualizado v2.0**

## 🎯 O que é?

StudyFlow é um **React + TypeScript** moderno para estudantes/profissionais organizarem:

1. **Sessões de estudo** (tempo/dificuldade/status)
2. **Revisões** vinculadas às sessões
3. **PDR Roadmap** (tarefas com priority/prazo/status)

**Melhorias aplicadas:**

- ✅ API centralizada + tratamento de erros
- ✅ Custom hooks (useSessions/usePdrs/useReviews)
- ✅ Sem reloads da página (UX fluida)
- ✅ Mensagens inline (sem alert/confirm nativo)
- ✅ Validação formulários
- ✅ Exibição tempo/criado em listas
- ✅ TypeScript estrito (sem `as any`)
- ✅ DevOps: Windows-compatible

## 🛠️ Tech Stack

- Frontend: **React 18 + TypeScript + Vite**
- Backend: **json-server** (db.json REST API)
- Estilos: **CSS moderno/responsivo**
- Estado: **Custom hooks + useState**

## 🚀 Como rodar

```
npm install
copy .env.example .env
npm run dev-full
```

**1 comando** → API (3001) + Frontend (5173)

**Manual:**

```
T1: npm run dev-api
T2: npm run dev
```

## 📱 Funcionalidades

### 🏠 **Home - Sessões**

```
Adicionar: título, tempo planejado/gasto, dificuldade (1-10)
Lista: status badges, tempo, criado, ações (Concluir/Adiar/Excluir)
```

### 📝 **Revisões**

```
Form validado + dropdown sessões
Lista histórica com data
```

### 📋 **PDR Roadmap**

```
Tarefas: título, priority (baixa/média/alta), prazo, notas
Fluxo: Pendente → Em progresso → Concluída
Badges + ações coloridas
```

## 📁 Arquitetura limpa

```
src/
├── services/api.ts     ← Centralizado + env
├── hooks/              ← useSessions.ts usePdrs.ts useReviews.ts
├── types/index.ts      ← Tipos compartilhados
├── components/         ← Forms/Lists stateless
├── pages/              ← Páginas com lógica
└── styles/global.css   ← CSS otimizado
```

## 🔧 Scripts NPM

```
npm run dev-full    → API + Frontend simultâneo ✨
npm run dev-api     → json-server :3001
npm run dev         → Vite :5173
npm run build       → Production
```

## ⚙️ Configuração

```
.env (criar do .env.example)
VITE_API_URL=http://localhost:3001
```

## 🎉 Features técnicas

- **Performance**: Sem refreshKey/reload, updates otimistas
- **DX**: Hooks reutilizáveis, tipos TS completos
- **UX**: Feedback inline, loading states, responsivo
- **Manutenção**: API única, sem código duplicado

## 📈 Próximos passos (TODO.md)

- Testes Vitest
- Modal confirmações
- Dashboard métricas
- Deploy Vercel/Netlify

**StudyFlow v2.0** → Código produção-ready! 🚀
