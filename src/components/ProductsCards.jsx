import { products } from "../data"
import styles from "../styles/ProductsCards.module.css"
const ProductsCards = () => {
  return (
    <div className={styles.card}>
        {
            products.map((item)=>(
            <div key={(item.id)} className={styles.box}>
               <img src={item.img} alt="" />
                <h1>{item.name}</h1>
                <p>{item.price}</p>
                <button>select options</button>
            </div>
           
            

            ))
        }
    </div>
  )
}

export default ProductsCards