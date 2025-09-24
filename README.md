#1️ Estrutura de Componentes
App
 ├── TaskInput
 └── TaskList
        └── TaskItem (cada tarefa da lista)


App: componente principal que gerencia o estado (tasks).

TaskInput: recebe o input do usuário e adiciona tarefas.

TaskList: exibe todas as tarefas.

TaskItem: cada tarefa individual, clicável para marcar como concluída.

#2️ Fluxo de Dados (State e Props)
User Input
   │
   ▼
TaskInput (onAdd)
   │
   ▼
App State (tasks)  <---->  TaskList (props: tasks, onToggle)
   │                           │
   ▼                           ▼
Updated UI                   User clicks


SetTasks atualiza o estado no App.

Props passam os dados (tasks) e funções (onToggle) para os componentes filhos.

TaskList reage a alterações e re-renderiza a interface.

#3️ Fluxo de Interação do Usuário
[Usuário digita tarefa] 
          │
          ▼
[Pressiona "Adicionar"] 
          │
          ▼
[TaskInput chama onAdd] 
          │
          ▼
[App atualiza tasks com setTasks] 
          │
          ▼
[TaskList renderiza lista atualizada] 
          │
          ▼
[Usuário clica em tarefa] 
          │
          ▼
[App chama toggleTask] 
          │
          ▼
[TaskList atualiza tarefa concluída]


#Este diagrama mostra o ciclo completo de interação, do usuário até a atualização da interface.