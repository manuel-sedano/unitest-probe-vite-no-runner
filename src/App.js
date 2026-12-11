import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
export function App() {
    const [title, setTitle] = useState('todo');
    return (_jsxs("main", { children: [_jsx("h1", { children: title }), _jsx("button", { onClick: () => setTitle('updated'), children: "rename" })] }));
}
