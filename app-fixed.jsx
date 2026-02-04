import React, { useState } from 'react';

// FIXED: Counter component now responds to prop changes
const Counter = ({ initialValue = 0 }) => {
    const [count, setCount] = useState(initialValue);
    
    // FIXED: Added initialValue to dependency array
    React.useEffect(() => {
        setCount(initialValue);
        console.log('Counter effect - Updated to', initialValue);
    }, [initialValue]);
    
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

// FIXED: Props now passed correctly to child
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
            {/* FIXED: Now passing name prop */}
            <UserDisplay name={userName} age={userAge} />
        </div>
    );
};

// Component receives props correctly
const UserDisplay = ({ name, age }) => {
    return (
        <div style={styles.displayBox}>
            <p>Name: {name || 'Not provided'}</p>
            <p>Age: {age || 'Not provided'}</p>
        </div>
    );
};

// FIXED: State updates now use immutable patterns
const TodoList = () => {
    const [todos, setTodos] = useState(['Learn React', 'Debug Components']);
    const [inputValue, setInputValue] = useState('');
    
    const addTodo = () => {
        if (inputValue.trim()) {
            // FIXED: Using spread operator to create new array
            setTodos([...todos, inputValue]);
            setInputValue('');
        }
    };
    
    const removeTodo = (index) => {
        // FIXED: Using filter to create new array
        setTodos(todos.filter((_, i) => i !== index));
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

// FIXED: Theme state now shared with entire app
const App = () => {
    const [theme, setTheme] = useState('light');
    const [counterInit, setCounterInit] = useState(0);
    
    const bgColor = theme === 'light' ? '#ffffff' : '#333333';
    const textColor = theme === 'light' ? '#000000' : '#ffffff';
    const containerStyle = {
        ...styles.container,
        backgroundColor: bgColor,
        color: textColor,
        minHeight: '100vh',
        transition: 'all 0.3s ease',
    };
    
    const appHeaderStyle = {
        ...styles.appHeader,
        borderBottom: `2px solid ${theme === 'light' ? '#ddd' : '#555'}`,
    };
    
    return (
        <div style={containerStyle}>
            <div style={appHeaderStyle}>
                <h1>React Debug Application</h1>
                <p>Current Theme: <strong>{theme.toUpperCase()}</strong></p>
                <button 
                    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} 
                    style={styles.button}
                >
                    Toggle Theme ({theme === 'light' ? 'to Dark' : 'to Light'})
                </button>
            </div>
            <div style={styles.grid}>
                {/* FIXED: Counter now receives prop that demonstrates useEffect fix */}
                <Counter initialValue={counterInit} />
                <UserProfile />
                <TodoList />
            </div>
            <div style={{ ...styles.card, marginTop: '20px', backgroundColor: bgColor }}>
                <h3>Component Interaction Demo</h3>
                <p>Change the counter initial value below and watch the Counter component update:</p>
                <input
                    type="number"
                    value={counterInit}
                    onChange={(e) => setCounterInit(parseInt(e.target.value) || 0)}
                    style={styles.input}
                    placeholder="Enter initial counter value"
                />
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
    appHeader: {
        marginBottom: '30px',
        paddingBottom: '20px',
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
        transition: 'background-color 0.3s ease',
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
