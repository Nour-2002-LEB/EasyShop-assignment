import {useState} from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { clearCart } from "../store/cartSlice";
import CartItem from "../components/CartItem";
import CheckoutForm from "../components/ChecoutForm";

function Cart(){
    const items = useSelector((state) => state.cart.items)
    const dispatch = useDispatch()
    const [orderedBy, setOrderedBy] = useState(null)
    const total = items.reduce((sum, item) => sum + item.price * item.quantity,0)
    
    const handleOrder = (formData) =>{
        setOrderedBy(formData.name)
        dispatch(clearCart())
    }

    if(orderedBy){
        return(
            <section className="hero">
                <h2>Thank you, {orderedBy}! </h2>
                <p>Your order has been placed</p>
                <Link to="/products" className="btn">Keep Shopping</Link>
            </section>
        )
    }
    if(items.length === 0){
        return(
            <section className="hero">
                <h2>Your Cart is Emptyy</h2>
                <Link to="/products" className="btn">Go to Products</Link>
            </section>
        )
    }
    return(
        <section>
            <h2>Your Cart</h2>
        <ul className="cart-list">
            {items.map((item) =>(
                <CartItem key={item.id} item={item}/>
            ))}
        </ul>
            <h3 className="total">Total: ${total.toFixed(2)}</h3>
            <CheckoutForm onSubmitOrder={handleOrder}/>
        </section>
    )
}
export default Cart;