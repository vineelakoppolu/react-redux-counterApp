import { increment, decrement } from "../redux/action";
import { useSelector, useDispatch } from "react-redux";

const Counter = ()=>{
     const Count = useSelector((state)=>state.count)

    const dispatch = useDispatch()

    return(
        <>
         <h1>{Count}</h1>
         <button onClick={()=>dispatch(increment())}>INCREMENT</button>
         <button onClick={()=>dispatch(decrement())}>DECREMENt</button>
        </>
    )
}

export default Counter