import { useReducer } from "react"

function reducer(state, action){
    //console.log(action.value, action.type);
    switch(action.type){
        case "add": 
            return ({...state,
                    taskList: 
                        [...state.taskList,
                            {id: crypto.randomUUID(),
                            name: state.name,
                            checked: false,
                            isEdit: false  
                            }   
                        ]
                    }
            );
        case "changeText":     
            return ({...state,
                    name: action.value}
             );
        
    
    }
}
export default function Itinerary(){
    const[state,dispatch] = useReducer(reducer,{taskList:[], name:""});

    function handlerChange(e){ 
        //console.log(e.target.value);
        dispatch({type: "changeText", value: e.target.value});
    }
    
    function handlerChangeTask(e){ 
        //console.log(e.target.value);
        dispatch({type: "changeTextTask", value: e.target.value});
    }

    function handlerAdd(){
        dispatch({type: "add"});
    }

    function handlerEdit(){
        dispatch({type: "edit"});
    }

    function handlerSave(){
        dispatch({type: "save"});
    }
    
    function handlerDelete(){
        dispatch({type: "delete"});
    }
    
    return(
        <>
        <h1>Prage Itinerary</h1>
        <input  value={state.name} onChange={handlerChange}></input>
        <button onClick={handlerAdd}>Add</button>

        <ul>
         {state.taskList.map((task) =>  {task.isEdit?
                                        <li key={task.id}> 
                                            <input  value={task.name} onChange={handlerChangeTask}></input> 
                                            <button onClick={handlerSave}>Save</button>
                                            <button onClick={handlerDelete}>Delete</button>
                                        </li>
                                        :
                                        <li key={task.id}> 
                                            {task.name} 
                                            <button onClick={handlerEdit}>Edit</button>
                                            <button onClick={handlerDelete}>Delete</button>
                                        </li>
                                        }
                                        )
                                        }               
        </ul>
        </>
    )
}


