import {useState} from "react";

function CheckoutForm({onSubmitOrder}) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        address: "",
    });
    const [errors, setErrors] = useState('');
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.email || !form.address) {
            setErrors('Please fill in all fields');
            return;
        }
        setErrors('');
        onSubmitOrder(form);
    };

    return(
        <form className="form" onSubmit={handleSubmit}>
            <h2 className="form-header">Checkout</h2>
            <input name="name" type="text" placeholder="Full Name" value={form.name} onChange={handleChange}/>
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange}/>
            <input name="address" type="text" placeholder="Address" value={form.address} onChange={handleChange}/>
            {errors && <p className="error">{errors}</p>}
            <button type="submit" className="btn">Place Order</button>
        </form>
    );
}

export default CheckoutForm;