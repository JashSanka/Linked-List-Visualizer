import styles from "./Arrow.module.css"
export default function Arrow({target}){
    return (
        <span className={styles.arrow}>→ (Node {target+1})</span>
    )
}