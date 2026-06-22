import { useState, useEffect } from 'react';
function Counter(){
    const [count, setCount] = useState(0);
    useEffect (() => {
        console.log('The count is changed to', count);
    }, [count]);
    return( <div>
        <h1>Counter: {count}</h1>    
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <p> The count is {count}</p>

    </div>)}
    export default Counter;
    