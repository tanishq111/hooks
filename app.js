import { useState, useEffect, useContext, useReducer, useCallback, useMemo, useRef, createContext } from 'react';
// remove css class names
// Theme Context for useContext example
const ThemeContext = createContext();

// 1. useState Hook
const UseStateExample = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  const [todos, setTodos] = useState([]);

  const addTodo = () => {
    if (name.trim()) {
      setTodos([...todos, { id: Date.now(), text: name, completed: false }]);
      setName('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h3 className="text-lg font-bold mb-2">1. useState Hook</h3>
      <p className="text-sm text-gray-600 mb-4">
        useState manages local state in functional components. It returns an array with the current state and a setter function.
      </p>
      
      <div className="space-y-4">
        <div>
          <h4 className="font-semibold">Simple Counter:</h4>
          <div className="flex items-center gap-2">
            <button onClick={() => setCount(count - 1)} className="px-3 py-1 bg-red-500 text-white rounded">-</button>
            <span className="px-4 py-1 bg-gray-100 rounded">Count: {count}</span>
            <button onClick={() => setCount(count + 1)} className="px-3 py-1 bg-green-500 text-white rounded">+</button>
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold">Todo List:</h4>
          <div className="flex gap-2 mb-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Add todo..."
              className="px-2 py-1 border rounded flex-1"
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            />
            <button onClick={addTodo} className="px-3 py-1 bg-blue-500 text-white rounded">Add</button>
          </div>
          <ul className="space-y-1">
            {todos.map(todo => (
              <li key={todo.id} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <span className={todo.completed ? 'line-through text-gray-500' : ''}>{todo.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

// 2. useEffect Hook
const UseEffectExample = () => {
  const [seconds, setSeconds] = useState(0);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Effect with cleanup (timer)
  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds(s => s + 1);
    }, 1000);

    return () => clearInterval(interval); // Cleanup
  }, []); // Empty dependency array - runs once

  // Effect with dependency (window resize)
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Effect that runs on every render (demonstration only)
  useEffect(() => {
    console.log(`Component rendered. Seconds: ${seconds}`);
  });

  const fetchPosts = () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setPosts([
        { id: 1, title: 'First Post', content: 'This is the first post' },
        { id: 2, title: 'Second Post', content: 'This is the second post' }
      ]);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h3 className="text-lg font-bold mb-2">2. useEffect Hook</h3>
      <p className="text-sm text-gray-600 mb-4">
        useEffect handles side effects like API calls, subscriptions, and DOM manipulation. It runs after render.
      </p>
      
      <div className="space-y-4">
        <div>Timer: {seconds} seconds</div>
        <div>Window width: {windowWidth}px</div>
        
        <div>
          <button onClick={fetchPosts} disabled={loading} className="px-3 py-1 bg-purple-500 text-white rounded disabled:opacity-50">
            {loading ? 'Loading...' : 'Fetch Posts'}
          </button>
          {posts.length > 0 && (
            <div className="mt-2 space-y-2">
              {posts.map(post => (
                <div key={post.id} className="p-2 bg-gray-100 rounded">
                  <h5 className="font-semibold">{post.title}</h5>
                  <p className="text-sm">{post.content}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// 3. useContext Hook
const UseContextExample = () => {
  const [theme, setTheme] = useState('light');

  const ThemeProvider = ({ children }) => (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );

  const ThemedComponent = () => {
    const { theme, setTheme } = useContext(ThemeContext);
    
    return (
      <div className={`p-4 rounded ${theme === 'dark' ? 'bg-gray-800 text-white' : 'bg-white text-black border'}`}>
        <h4 className="font-semibold mb-2">Themed Component</h4>
        <p>Current theme: {theme}</p>
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          className={`px-3 py-1 rounded mt-2 ${theme === 'dark' ? 'bg-white text-black' : 'bg-black text-white'}`}
        >
          Toggle Theme
        </button>
      </div>
    );
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h3 className="text-lg font-bold mb-2">3. useContext Hook</h3>
      <p className="text-sm text-gray-600 mb-4">
        useContext consumes context values without wrapping components in Consumer components. Useful for passing data through component tree.
      </p>
      
      <ThemeProvider>
        <ThemedComponent />
      </ThemeProvider>
    </div>
  );
};

// 4. useReducer Hook
const UseReducerExample = () => {
  const initialState = { count: 0, step: 1 };

  const reducer = (state, action) => {
    switch (action.type) {
      case 'increment':
        return { ...state, count: state.count + state.step };
      case 'decrement':
        return { ...state, count: state.count - state.step };
      case 'reset':
        return { ...state, count: 0 };
      case 'setStep':
        return { ...state, step: action.payload };
      default:
        throw new Error(`Unknown action: ${action.type}`);
    }
  };

  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div className="p-4 border rounded mb-4">
      <h3 className="text-lg font-bold mb-2">4. useReducer Hook</h3>
      <p className="text-sm text-gray-600 mb-4">
        useReducer is an alternative to useState for more complex state logic. It accepts a reducer function and returns current state and dispatch function.
      </p>
      
      <div className="space-y-4">
        <div>Count: {state.count}</div>
        <div>Step: {state.step}</div>
        
        <div className="space-x-2">
          <button onClick={() => dispatch({ type: 'decrement' })} className="px-3 py-1 bg-red-500 text-white rounded">-{state.step}</button>
          <button onClick={() => dispatch({ type: 'increment' })} className="px-3 py-1 bg-green-500 text-white rounded">+{state.step}</button>
          <button onClick={() => dispatch({ type: 'reset' })} className="px-3 py-1 bg-gray-500 text-white rounded">Reset</button>
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Step size:</label>
          <input
            type="number"
            value={state.step}
            onChange={(e) => dispatch({ type: 'setStep', payload: parseInt(e.target.value) || 1 })}
            className="px-2 py-1 border rounded w-20"
          />
        </div>
      </div>
    </div>
  );
};

// 5. useCallback Hook
const UseCallbackExample = () => {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);

  // Without useCallback, this function is recreated on every render
  const increment = useCallback(() => {
    setCount(c => c + 1);
  }, []); // No dependencies, so function never changes

  // With dependencies
  const addTodo = useCallback((text) => {
    setTodos(current => [...current, { id: Date.now(), text, completed: false }]);
  }, []); // No dependencies needed since we use functional update

  const ExpensiveChild = ({ onIncrement, onAddTodo }) => {
    console.log('ExpensiveChild rendered');
    
    return (
      <div className="p-2 bg-yellow-100 rounded">
        <p className="text-sm mb-2">This child component only re-renders when its props change</p>
        <button onClick={onIncrement} className="px-2 py-1 bg-blue-500 text-white rounded text-sm mr-2">
          Increment
        </button>
        <button onClick={() => onAddTodo(`Todo ${Date.now()}`)} className="px-2 py-1 bg-green-500 text-white rounded text-sm">
          Add Todo
        </button>
      </div>
    );
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h3 className="text-lg font-bold mb-2">5. useCallback Hook</h3>
      <p className="text-sm text-gray-600 mb-4">
        useCallback memoizes functions to prevent unnecessary re-renders of child components. Returns a memoized version of the callback.
      </p>
      
      <div className="space-y-4">
        <div>Count: {count}</div>
        <div>Todos: {todos.length}</div>
        
        <ExpensiveChild onIncrement={increment} onAddTodo={addTodo} />
        
        <button onClick={() => setCount(c => c + 1)} className="px-3 py-1 bg-orange-500 text-white rounded">
          Direct increment (causes child re-render)
        </button>
      </div>
    </div>
  );
};

// 6. useMemo Hook
const UseMemoExample = () => {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);

  // Expensive calculation that we want to memoize
  const expensiveValue = useMemo(() => {
    console.log('Computing expensive value...');
    return count ** 2;
  }, [count]); // Only recalculate when count changes

  // Memoize filtered items
  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item => item.value > 5);
  }, [items]);

  const addRandomItem = () => {
    setItems(current => [...current, { id: Date.now(), value: Math.floor(Math.random() * 10) + 1 }]);
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h3 className="text-lg font-bold mb-2">6. useMemo Hook</h3>
      <p className="text-sm text-gray-600 mb-4">
        useMemo memoizes expensive calculations and only recalculates when dependencies change. Helps optimize performance.
      </p>
      
      <div className="space-y-4">
        <div>
          <div>Count: {count}</div>
          <div>Expensive calculation (count²): {expensiveValue}</div>
          <button onClick={() => setCount(c => c + 1)} className="px-3 py-1 bg-blue-500 text-white rounded mr-2">
            Increment Count
          </button>
        </div>
        
        <div>
          <div>Items ({items.length}): {items.map(item => item.value).join(', ')}</div>
          <div>Filtered items (value > 5): {filteredItems.map(item => item.value).join(', ')}</div>
          <button onClick={addRandomItem} className="px-3 py-1 bg-green-500 text-white rounded">
            Add Random Item
          </button>
        </div>
      </div>
    </div>
  );
};

// 7. useRef Hook
const UseRefExample = () => {
  const [count, setCount] = useState(0);
  const inputRef = useRef(null);
  const countRef = useRef(0);
  const renderCount = useRef(0);

  // Update render count on every render
  renderCount.current++;

  // Update count ref without causing re-render
  const updateCountRef = () => {
    countRef.current++;
  };

  const focusInput = () => {
    inputRef.current.focus();
  };

  const logValues = () => {
    console.log('State count:', count);
    console.log('Ref count:', countRef.current);
  };

  return (
    <div className="p-4 border rounded mb-4">
      <h3 className="text-lg font-bold mb-2">7. useRef Hook</h3>
      <p className="text-sm text-gray-600 mb-4">
        useRef returns a mutable ref object that persists across renders. Used for DOM access and storing mutable values without causing re-renders.
      </p>
      
      <div className="space-y-4">
        <div>Component rendered: {renderCount.current} times</div>
        <div>State count: {count}</div>
        <div>Ref count: {countRef.current}</div>
        
        <div className="space-x-2">
          <button onClick={() => setCount(c => c + 1)} className="px-3 py-1 bg-blue-500 text-white rounded">
            Increment State (causes re-render)
          </button>
          <button onClick={updateCountRef} className="px-3 py-1 bg-green-500 text-white rounded">
            Increment Ref (no re-render)
          </button>
          <button onClick={logValues} className="px-3 py-1 bg-purple-500 text-white rounded">
            Log Values
          </button>
        </div>
        
        <div>
          <input
            ref={inputRef}
            placeholder="Click button to focus me"
            className="px-2 py-1 border rounded mr-2"
          />
          <button onClick={focusInput} className="px-3 py-1 bg-orange-500 text-white rounded">
            Focus Input
          </button>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8">React Hooks Tutorial</h1>
      <div className="space-y-6">
        <UseStateExample />
        <UseEffectExample />
        <UseContextExample />
        <UseReducerExample />
        <UseCallbackExample />
        <UseMemoExample />
        <UseRefExample />
      </div>
      
      <div className="mt-8 p-4 bg-blue-50 rounded">
        <h2 className="text-xl font-bold mb-4">Hook Rules</h2>
        <ul className="space-y-2 text-sm">
          <li>• Only call hooks at the top level of function components or custom hooks</li>
          <li>• Don't call hooks inside loops, conditions, or nested functions</li>
          <li>• Custom hooks should start with "use" (e.g., useCustomHook)</li>
          <li>• Always include all dependencies in useEffect, useCallback, and useMemo dependency arrays</li>
        </ul>
      </div>
    </div>
  );
};

export default App;
