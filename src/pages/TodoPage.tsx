import { useTodos } from '@/hooks/useTodos';
import Header from '@/components/Header';
import AddTodoForm from '@/components/AddTodoForm';
import FilterBar from '@/components/FilterBar';
import TodoList from '@/components/TodoList';
import StatsBar from '@/components/StatsBar';

export default function TodoPage() {
  const todoState = useTodos();

  return (
    <div className="min-h-screen bg-[#13131f] px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <Header activeCount={todoState.activeCount} />
        <AddTodoForm onAdd={todoState.addTodo} />
        <FilterBar
          filter={todoState.filter}
          setFilter={todoState.setFilter}
          search={todoState.search}
          setSearch={todoState.setSearch}
          categories={todoState.categories}
          selectedCategory={todoState.selectedCategory}
          setSelectedCategory={todoState.setSelectedCategory}
        />
        <StatsBar
          activeCount={todoState.activeCount}
          completedCount={todoState.completedCount}
          onClearCompleted={todoState.clearCompleted}
        />
        <TodoList
          todos={todoState.filteredTodos}
          onToggle={todoState.toggleTodo}
          onDelete={todoState.deleteTodo}
          onEdit={todoState.editTodo}
        />
      </div>
    </div>
  );
}
