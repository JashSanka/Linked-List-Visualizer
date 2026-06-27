import styles from "./Header.module.css"

export default function Header(){
    return(
        <header className={styles.header}>
            <p>Data structure MVP</p>
            <h1>Linked List Visualiser</h1>
            <h2>Trace pointer movement across generated lists, cycles, and step snapshots.</h2>
        </header>
    )
}
