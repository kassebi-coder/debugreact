import React, { useState } from 'react';

// BUG 1: Component doesn't update due to incorrect state dependency
const Counter = ({ initialValue = 0 }) => {
    const [count, setCount] = useState(initialValue);
    
    // BUG: This effect runs once and doesn't respond to prop changes
    React.useEffect(() => {
        // Missing dependency on initialValue
        console.log('Counter effect - Initial Setup');
    }, []); // Should include initialValue in dependency array
    
    return (
        <div style={styles.card}>
            <h3>Counter Component</h3>
            <p>Count: <strong>{count}</strong></p>
            <button onClick={() => setCount(count + 1)} style={styles.button}>Increment</button>
            <button onClick={() => setCount(count - 1)} style={styles.button}>Decrement</button>
            <button onClick={() => setCount(initialValue)} style={styles.button}>Reset</button>
        </div>
    );
};

// BUG 2: Props not passed correctly to child
const UserProfile = () => {
    const [userName, setUserName] = useState('');
    const [userAge, setUserAge] = useState('');
    
    return (
        <div style={styles.card}>
            <h3>User Profile</h3>
            <input
                type="text"
                placeholder="Enter name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                style={styles.input}
            />
            <input
                type="number"
                placeholder="Enter age"
                value={userAge}
                onChange={(e) => setUserAge(e.target.value)}
                style={styles.input}
            />
            {/* BUG: Missing name prop - should pass userName */}
            <UserDisplay age={userAge} />
        </div>
    );
};

// BUG 3: Expecting props but they're not provided
const UserDisplay = ({ name, age }) => {
    return (
        <div style={styles.displayBox}>
            <p>Name: {name || 'Not provided'}</p>
            <p>Age: {age || 'Not provided'}</p>
        </div>
    );
};

// BUG 4: Incorrect state update logic
const TodoList = () => {
    const [todos, setTodos] = useState(['Learn React', 'Debug Components']);
    const [inputValue, setInputValue] = useState('');
    
    const addTodo = () => {
        if (inputValue.trim()) {
            // BUG: Mutating state directly instead of creating new array
            todos.push(inputValue);
            setTodos(todos);
            setInputValue('');
        }
    };
    
    const removeTodo = (index) => {
        // BUG: Also mutating state directly
        todos.splice(index, 1);
        setTodos(todos);
    };
    
    return (
        <div style={styles.card}>
            <h3>Todo List</h3>
            <div>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Add a new todo"
                    style={styles.input}
                    onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                />
                <button onClick={addTodo} style={styles.button}>Add Todo</button>
            </div>
            <ul style={styles.todoList}>
                {todos.map((todo, index) => (
                    <li key={index} style={styles.todoItem}>
                        {todo}
                        <button onClick={() => removeTodo(index)} style={styles.deleteButton}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

// BUG 5: State not being shared between components
const AppHeader = () => {
    const [theme, setTheme] = useState('light');
    
    return (
        <div>
            <h1>React Debug Application</h1>
            <p>Current Theme: {theme}</p>
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} style={styles.button}>
                Toggle Theme
            </button>
            {/* BUG: Theme state not passed to child components */}
        </div>
    );
};

const App = () => {
    return (
        <div style={styles.container}>
            <AppHeader />
            <div style={styles.grid}>
                <Counter initialValue={0} />
                <UserProfile />
                <TodoList />
            </div>
        </div>
    );
};

const styles = {
    container: {
        padding: '20px',
        maxWidth: '1200px',
        margin: '0 auto',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '20px',
        marginTop: '30px',
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: '8px',
        padding: '20px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    },
    input: {
        width: '100%',
        padding: '10px',
        margin: '10px 0',
        border: '1px solid #ddd',
        borderRadius: '4px',
        fontSize: '14px',
    },
    button: {
        margin: '5px',
        padding: '10px 15px',
        backgroundColor: '#667eea',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '14px',
    },
    displayBox: {
        backgroundColor: '#f5f5f5',
        padding: '15px',
        marginTop: '15px',
        borderRadius: '4px',
        border: '1px solid #ddd',
    },
    todoList: {
        listStyle: 'none',
        marginTop: '15px',
    },
    todoItem: {
        backgroundColor: '#f9f9f9',
        padding: '10px',
        marginBottom: '10px',
        borderRadius: '4px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        border: '1px solid #eee',
    },
    deleteButton: {
        padding: '5px 10px',
        backgroundColor: '#ff6b6b',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '12px',
    },
};

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
