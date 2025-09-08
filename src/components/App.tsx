import { useState } from "react";
import './App.css';
import styled from "styled-components";

const Button = styled.div`
    background-color: aqua;
    padding: 10px;
`

export const App = () => {
    const [count, setCount] = useState<number>(0);
    return (
        <>
            <div>{count}</div>


            <button onClick={() => setCount(p => p+1)}>inc</button>
            <Button>hello</Button>
        </>
    )
}