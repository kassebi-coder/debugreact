# React Debugging Project - Quick Reference Card

## 🎯 At a Glance

| Bug # | Component | Issue | Solution |
|-------|-----------|-------|----------|
| 1 | Counter | Empty useEffect deps | Add initialValue to deps |
| 2 | UserDisplay | Missing name prop | Pass userName from parent |
| 3 | TodoList | Mutation in addTodo | Use `[...todos, item]` |
| 4 | TodoList | Mutation in removeTodo | Use `todos.filter()` |
| 5 | All | Theme not shared | Lift state to App |

## 🔧 Getting Started

```bash
# Start local server
python -m http.server 8000
# or
npx http-server

# Visit http://localhost:8000
```

## 🪛 React DevTools Steps

1. Open Browser → DevTools (F12)
2. Click "Components" tab
3. Find component in tree
4. Check props/state in right panel
5. Identify mismatch
6. Fix source code
7. Refresh & verify

## ⚠️ Bug Examples

### Bug #1: useEffect Dependency
```javascript
// ❌ BEFORE
useEffect(() => {
    console.log('runs once');
}, []); // Doesn't respond to prop changes

// ✅ AFTER
useEffect(() => {
    setCount(initialValue);
}, [initialValue]); // Responds to changes
```

### Bug #2: Missing Props
```javascript
// ❌ BEFORE
<UserDisplay age={userAge} />

// ✅ AFTER
<UserDisplay name={userName} age={userAge} />
```

### Bug #3 & 4: State Mutation
```javascript
// ❌ BEFORE (both)
todos.push(item);
setTodos(todos);

// ✅ AFTER addTodo
setTodos([...todos, inputValue]);

// ✅ AFTER removeTodo
setTodos(todos.filter((_, i) => i !== index));
```

### Bug #5: Shared State
```javascript
// ❌ BEFORE - isolated in AppHeader
const AppHeader = () => {
    const [theme, setTheme] = useState('light');
    // Children can't access theme
};

// ✅ AFTER - lifted to App
const App = () => {
    const [theme, setTheme] = useState('light');
    return (
        <div>
            <AppHeader theme={theme} setTheme={setTheme} />
            <Counter theme={theme} />
            {/* All children get theme */}
        </div>
    );
};
```

## 📋 Debugging Checklist

### Before Debugging
- [ ] Application running (python -m http.server)
- [ ] React DevTools installed
- [ ] Browser open to localhost:8000
- [ ] DevTools open (F12)

### During Debugging
- [ ] Select component in tree
- [ ] Check props panel
- [ ] Check hooks/state panel
- [ ] Compare with expected values
- [ ] Check browser console
- [ ] Test in UI to confirm issue

### After Fixing
- [ ] Apply fix to source code
- [ ] Refresh browser (F5)
- [ ] Verify in React DevTools
- [ ] Test in UI
- [ ] Check console for errors
- [ ] Move to next bug

## 🧪 Testing Each Bug

**Counter**: Type in "initial value" input → Counter should update
**UserProfile**: Type name and age → Both should appear
**TodoList**: Add/delete todos → UI should update immediately
**Theme**: Click toggle button → All components should change color

## 📂 Key Files

| File | Purpose |
|------|---------|
| app.jsx | Buggy version (for practice) |
| app-fixed.jsx | Fixed version (reference) |
| STEP_BY_STEP_DEBUGGING.md | Detailed instructions |
| DEBUGGING_REPORT.md | Bug analysis |

## 🚦 React DevTools Locations

**Props Panel**: Shows data passed from parent
**State Panel**: Shows component's own state (useState)
**Hooks Panel**: Shows effects and other hooks

## ✨ Tips

- Use Ctrl+F in DevTools to search components
- Hover component name to highlight in DOM
- Check console.log output in browser console
- Compare props/state with expected values
- Test each fix immediately after applying

## 🎓 Key Takeaways

1. **Always include dependencies in useEffect**
2. **Never mutate state directly** - use new arrays/objects
3. **Pass all needed props** to child components
4. **Lift state up** when siblings need to share it
5. **Use React DevTools** for professional debugging

---

**Practice Reference**: See STEP_BY_STEP_DEBUGGING.md for full instructions
