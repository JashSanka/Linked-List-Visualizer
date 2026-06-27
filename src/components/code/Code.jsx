import styles from "./Code.module.css"
import Editor from "@monaco-editor/react";
export default function Code({code,setCode}){
    return(
        <div className={styles.codeSection}>
            <div className={styles.codeHeader}>
                <div>
                    <p>Traversal code</p>
                    <h2>Editor</h2>
                </div>
                <span>Python-like</span>
            </div>
            <div className={styles.editor}>
           <Editor height="100%" defaultLanguage="python" theme="vs-dark" value={code} onChange={(value)=>setCode(value)}/>
            </div>
            <button className={styles.runButton} onClick={() => console.log(code)}>Run</button>
        </div>
    )
}
