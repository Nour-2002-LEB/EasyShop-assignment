import {useDispatch} from "react-redux";
import {changeQuantity, removeFromCart} from "../store/cartSlice";
function CartItem({item}){
    const dispatch = useDispatch();
    return(
        <li className="cart-item">
            <img src={item.image} alt={item.title}/>
            <div className="cart-info">
                <h4>{item.title}</h4>
                <p>${item.price.toFixed(2)} each</p>
            </div>
            <div className="qty" >
                <button onClick={() => dispatch(changeQuantity({id: item.id, amount: -1}))}>-</button>
                <span>{item.quantity}</span>                 
                <button onClick={() => dispatch(changeQuantity({id: item.id, amount: 1}))}>+</button>
            </div>
            <strong>${(item.price * item.quantity).toFixed(2)}</strong>
            <button className="btn btn-danger" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
        </li>
    )
}
export default CartItem;