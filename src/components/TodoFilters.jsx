function TodoFilters({ filter, onFilterChange, activeCount }) {

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '20px'
    }}>

      <span>Осталось задач: {activeCount}</span>

      <div>
        {['all','active','completed'].map((type) => (

          <button
            key={type}
            onClick={() => onFilterChange(type)}
          >
            {type === 'all'
              ? 'Все'
              : type === 'active'
              ? 'Активные'
              : 'Выполненные'}
          </button>

        ))}
      </div>

    </div>
  );
}

export default TodoFilters;