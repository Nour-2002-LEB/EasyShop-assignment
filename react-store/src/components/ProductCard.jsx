import {useDispatch} from "react-redux";
import {addToCart} from "../store/cartSlice";
function ProductCard({product}){
    const dispatch = useDispatch();
    const handleAdd = () =>{
        dispatch(addToCart(product));
    }

    return(
        <article className="card">
            <img src={product.image} alt ={product.title} className = "card-img"/>
            <h3 className="card-title">{product.title}</h3>
            <p className="card-price">${product.price.toFixed(2)}</p>
            <button className="btn" onClick={handleAdd}>
                Add to Cart
            </button>
        </article>
    )
}

export default ProductCard;