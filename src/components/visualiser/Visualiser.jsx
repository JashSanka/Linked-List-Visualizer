import {useState,useLayoutEffect,useRef,useMemo} from 'react'
import Node from "./Node"
import styles from "./Visualiser.module.css"
import Pointer from "./Pointer"
import { parseTraversal } from '../parser/parseTraversal'

export default function Visualiser({code}){
    const [valueInput,setValueInput]=useState("10,20,3,4,5")
    const [values,setValues]=useState([10,20,3,4,5])
    const [cyclePosition,setCyclePosition]=useState(-1)
    function handleGenerate(){
        const parsedValues=valueInput.split(",").map(value=>value.trim()).filter(value=>value!=="").map(Number)
        if(parsedValues.length===0){
            alert("Bruhh you can't visualize emptiness.")
            return;
        }
        const hadInvalidValue=parsedValues.some(value=>Number.isNaN(value))
        if(hadInvalidValue){
            alert("Use numbers separated by commas.")
            return;
        }
        setValues(parsedValues)
        setCurrentStep(0)
    }
    
    const steps=useMemo(()=>{
        return parseTraversal(code,values,cyclePosition)
    },[code,values,cyclePosition])
    const nodeRefs=useRef({})
    const visualiserRef = useRef(null);
    const [currentStep,setCurrentStep]=useState(0)
    const [nodePositions,setNodePositions]=useState({})
    
    const safeStep=Math.min(currentStep,steps.length-1)
    const activeStep=steps[safeStep] ?? {pointers:[],nodes:[]}
    const pointers = activeStep.pointers
    const currentNodes=activeStep.nodes

    useLayoutEffect(()=>{
        function updateNodePositions(){
            if(!visualiserRef.current){
                return;
            }
            const visualiserRect=visualiserRef.current.getBoundingClientRect()
            const nextPositions={}
            for(const id in nodeRefs.current){
                const element=nodeRefs.current[id]
                if(!element){
                    continue;
                }
                const rect=element.getBoundingClientRect()
                nextPositions[id]={
                    left: rect.left - visualiserRect.left,
                    right: rect.right - visualiserRect.left,
                    top: rect.top - visualiserRect.top,
                    bottom: rect.bottom - visualiserRect.top,
                    centerX: rect.left - visualiserRect.left + rect.width/2,
                    centerY: rect.top - visualiserRect.top + rect.height/2
                }
            }
            setNodePositions(nextPositions)
        }
        updateNodePositions()
        window.addEventListener("resize",updateNodePositions)
        return ()=>window.removeEventListener("resize",updateNodePositions)
    },[currentNodes,pointers])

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
    function getArrowPath(node){
        const source=nodePositions[node.id]
        const target=nodePositions[node.next]
        if(!source || !target){
            return null
        }
        const edgePadding=14
        const startX=source.right - edgePadding
        const startY=source.centerY
        const endX=target.left + edgePadding
        const endY=target.centerY
        const distance=Math.abs(node.next-node.id)
        const isBackward = node.next < node.id
        if(isBackward){
            const curveHeight=Math.min(170,90+distance*34)
            const controlX=(source.centerX+target.centerX)/2
            const controlY=Math.min(source.top,target.top)-curveHeight
            return `M ${startX} ${startY} Q ${controlX} ${controlY} ${endX} ${endY}`
        }
        return `M ${startX} ${startY} L ${endX} ${endY}`
    }

    return(
        <section className={styles.panel}>
        <div className={styles.builder}>
            <div>
                <p className={styles.eyebrow}>Input</p>
                <h2>Linked list builder</h2>
            </div>
            <label className={styles.field}>
                <span>Values</span>
                <input value={valueInput} onChange={(event)=>{
                    setValueInput(event.target.value)
                }}/>
            </label>
            <label className={styles.field}>
                <span>Cycle position</span>
                <select value={cyclePosition} onChange={(event)=>{
                    setCyclePosition(Number(event.target.value))
                    setCurrentStep(0)
                }}>
                    <option value={-1}>No cycle</option>
                    { values.map((value,index)=>(
                    <option key={index} value={index}>
                        Node {index} ({value})
                    </option>
                    ))
                    }
                </select>
            </label>
            <button className={styles.primaryButton} onClick={handleGenerate}>
                Generate
            </button>
            <div className={styles.valuePreview}>
                {values.map((value,index)=>(
                    <span key={`${value}-${index}`}>{value}</span>
                ))}
            </div>
        </div>
       <div className={styles.visualiserShell}>
        <div className={styles.visualiserHeader}>
            <div>
                <p className={styles.eyebrow}>Pointer movement</p>
                <h2>Step-by-step view</h2>
            </div>
            <span className={styles.stepPill}>Step {safeStep+1} / {steps.length}</span>
        </div>
       <div className={styles.visualiser} ref={visualiserRef}>
            <svg className={styles.svgLayer}>
                <defs>
                    <marker
                        id='arrowhead'
                        markerWidth="8"
                        markerHeight="8"
                        refX="8"
                        refY="3.5"
                        orient="auto"
                    >
                        <polygon
                            points='0 0, 10 3.5, 0 7'
                            fill='var(--visualiser-arrow)'
                        />
                    </marker>
                </defs>
               
                {
                    currentNodes.map((node)=>{
                        if(node.next===null){
                            return null;
                        }
                        const path=getArrowPath(node)
                        if(!path){
                            return null;
                        }
                        return (
                            <path
                                key={node.id}
                                d={path}
                                stroke="var(--visualiser-arrow)" 
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                fill="none"
                                markerEnd='url(#arrowhead)'
                            />
                        )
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
                </div>
            ))}
            
            <span className={styles.nullText}>NULL</span>
       </div>
       </div>
       <div className={styles.connections}>
            <div>
                <p className={styles.eyebrow}>Links</p>
                <h2>Current connections</h2>
            </div>
            <div className={styles.connectionGrid}>
            {currentNodes.map((node)=>(
                <div className={styles.connectionItem} key={node.id}>
                    <span>Node {node.value}</span>
                    <span className={styles.connectionArrow}>to</span>
                    <strong>{node.next===null?"NULL":`Node ${currentNodes[node.next].value}`}</strong>
                </div>
            ))}
            </div>
       </div>
       <div className={styles.controls}>
            <button onClick={handlePrev} disabled={currentStep===0}>
                Prev
            </button>
            <button onClick={()=>setCurrentStep(0)}>
            Reset
            </button>
            <button onClick={handleNext} disabled={currentStep===steps.length-1}>
                    Next
            </button>
       </div>
       </section>
    )
}
