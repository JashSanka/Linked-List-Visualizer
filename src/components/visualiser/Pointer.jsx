import styles from './Pointer.module.css'
export default function Pointer({name}){
    return(
        <div className={styles.point}>
            <span>{name}</span>
            <span>↓</span>
        </div>
    )
}