import {useState,useEffect,useRef,useMemo} from 'react'
import Node from "./Node"
import Arrow from "./Arrow"
import styles from "./Visualiser.module.css"
import Pointer from "./Pointer"
import { parseTraversal } from '../parser/parseTraversal'

export default function Visualiser({code}){
    const [valueInput,setValueInput]=useState("10,20,3,4,5")
    const values=valueInput.split(",").map(value=>value.trim()).filter(value=>value!=="").map(Number)
    const cyclicPosition=-1;
    const steps=useMemo(()=>{
        return parseTraversal(code,values,cyclicPosition)
    },[code,values,cyclicPosition])
    const nodeRefs=useRef({})
    const visualiserRef = useRef(null);
    const [currentStep,setCurrentStep]=useState(0)
     useEffect(() => {
        console.log(steps)
    setCurrentStep(0)
    }, [code])
    if(steps.length===0){
        return(
            <div className={styles.visualiser}>
                 No traversal detected
            </div>
        )
    }
   
    const pointers = steps[currentStep].pointers
    const currentNodes=steps[currentStep].nodes
    function handleNext(){
        if(currentStep<steps.length-1){
            setCurrentStep(currentStep+1)
        }
    }
    function handlePrev(){
        if(currentStep>0){
            setCurrentStep(currentStep-1)
        }
    }
    function handleCoordinates(){
        for(const id in nodeRefs.current){
            const rect=nodeRefs.current[id].getBoundingClientRect()
            
            console.log(id,rect.left,rect.top,rect.width,rect.height);
        }
    }
    
    function getNodePosition(nodeId){
        const element=nodeRefs.current[nodeId]
        if(!element || !visualiserRef.current){
            return null;
        }
        const rect=element.getBoundingClientRect();
        const visualiserRect=visualiserRef.current.getBoundingClientRect()
        return{
            left: rect.left - visualiserRect.left,
            right: rect.right - visualiserRect.left,
            top: rect.top-visualiserRect.top,
            centerY: rect.top-visualiserRect.top+ rect.height/2
        }
    }
   
    
    
    return(
        <div>
        <div className={styles.builder}>
            <h3>Linked List Builder</h3>
            <label>Values</label>
            <input value={valueInput} onChange={(event)=>{
                setValueInput(event.target.value)
            }}/>
            <p>
                Parsed Value:
                {JSON.stringify(values)}
            </p>
        </div>
       <div className={styles.visualiser} ref={visualiserRef}>
            <svg className={styles.svgLayer}>
                <defs>
                    <marker
                        id='arrowhead'
                        markerWidth="10"
                        markerHeight="7"
                        refX="10"
                        refY="3.5"
                        orient="auto"
                    >
                        <polygon
                            points='0 0, 10 3.5, 0 7'
                            fill='black'
                        />
                    </marker>
                </defs>
               
                {
                    currentNodes.map((node)=>{
                        if(node.next===null){
                            return null;
                        }
                        const source=getNodePosition(node.id)
                        const target=getNodePosition(node.next)
                        if(!source||!target){
                            return null;
                        }
                        const isBackward = node.next < node.id
                        if(isBackward){
                            return (
                            <path

                                key={node.id}
                                d={`
                                    M ${source.right} ${source.centerY}
                                    Q ${(source.right+target.left)/2} ${source.centerY-150}
                                    ${target.left} ${target.centerY}
                                `}
                                stroke="black" 
                                strokeWidth="2"
                                fill='none'
                                markerEnd='url(#arrowhead)'

                                />
                            )
                        }else{
                            return(

                            <line
                                key={node.id}
                                x1={source.right}
                                y1={source.centerY}
                                x2={target.left}
                                y2={target.centerY}
                                stroke='black'
                                strokeWidth='2'
                                markerEnd='url(#arrowhead)'
                            />
                        )
                        }

                        
                    })
                }
            </svg>
            {currentNodes.map((node, index) => (
                
                <div className={styles.nodeGroup} key={node.id} ref={(element)=>{
                    nodeRefs.current[node.id]=element;
                }}>
                    <div className={styles.subgrp}>
                    {pointers.map((pointer,pointerIndex)=>(
                     index===pointer.position && (
                        <Pointer
                            key={pointerIndex}
                            name={pointer.name}
                        />
                     )   
                    ))}
                    <Node 
                        value={node.value}
                        nextValue={
                            node.next===null?null:currentNodes[node.next].value
                        } 

                    />
                    </div>
                    {/* {node.next !== null && <Arrow target={node.next}/>} */}
                </div>
            ))}
            
            <span className={styles.nullText}>NULL</span>
       </div>
       <div className={styles.connections}>
            <h3>Current Connections</h3>
            {currentNodes.map((node)=>(
                <div key={node.id}>
                    Node {node.value}

                    →

                    {node.next===null?"NULL":`Node ${currentNodes[node.next].value}`}
                </div>
            ))}
       </div>
       <div className={styles.controls}>
            <p>
                Step {currentStep+1} / {steps.length}
            </p>
            <button onClick={handlePrev} disabled={currentStep===0}>
                Prev
            </button>
            <button onClick={()=>setCurrentStep(0)}>
            Reset
            </button>
            <button onClick={handleNext} disabled={currentStep===steps.length-1}>
                    Next
            </button>
            <button onClick={handleCoordinates}>Show Coordinates</button>
       </div>
       </div>
    )
}
