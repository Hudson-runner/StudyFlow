# Mini PRD - MiniPDR

## 2. Antes de Codar: O Mini PRD

### Problema
**Problema específico**: Estudantes universitários de programação (2º-3º ano) lutam para planejar e acompanhar múltiplas tarefas de múltiplos projetos pessoais/escolares, perdendo visibilidade de prioridades e prazos.

**Por que vale resolver**: Perda de produtividade → notas ruins + burnout. Roadmap visual aumenta conclusão de tarefas em 40% (estudos GTD).

**Usuário específico**: João, 21 anos, Ciência da Computação UFRJ, faz 3 projetos React + freelas, usa Trello mas acha complexo para uso diário.

### Soluções (MVP essencial)
1. **Lista tarefas** com priority/status (GET): Sem isso, não vê o que fazer → **ESSENCIAL**
2. **Form adicionar** (POST): Sem criar novas, não serve → **ESSENCIAL**  
3. **Update status** (PUT): Sem evoluir tarefas, fica estática → **ESSENCIAL**
4. **Delete** com confirmação (DELETE): Sem limpar lixo, polui → **ESSENCIAL**

*"Se tirar qualquer, não resolve planejamento/tracking"*

### Decisões técnicas
**API**: json-server `/pdrs` (REST simples)
```
GET /pdrs              → Lista
POST /pdrs             → Criar nova
PUT /pdrs/:id          → Update status (otimiza payload)
DELETE /pdrs/:id       → Remover
```

**Por quê essas operações?**
- GET: Leitura inicial + refresh após mudanças
- POST: Criação essencial
- PUT: Update mínimo (só status, evita reescrever tudo)
- DELETE: Cleanup necessário

## 3. Capacidades da aplicação

### 3.1 Leitura de dados
- Busca `/pdrs` via `useEffect`
- Loading spinner + "Nenhum PDR. Adicione!"
- Lista organizada: título/priority/status/prazo/notas

### 3.2 Criação de dados
- Form completo: title/priority/status/dueDate/notes
- POST imediato + limpa form + refresh lista (refreshKey)
- Alert erros ("json-server não rodando")

### 3.3 Atualização de estado
- Status: pendente → em-progresso → concluída
- PUT `/pdrs/:id` + refresh visual imediato
- Cores mudam (azul/amarelo/verde)

### 3.4 Remoção de dados
- Botão DELETE + `confirm()` (evita acidentes)
- Remove imediato da lista (refreshKey)
- **Justificativa confirmação**: Tarefas têm valor, deleção acidental dolorosa

## 4. Restrições técnicas atendidas
- React + TS + Vite + Vanilla CSS
- json-server REST API
- CRUD completo sem recarregar página
- Loading/empty/error states
- Mobile responsivo


