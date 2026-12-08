import {Link} from "react-router-dom";

function Home() {
    return (
        <div className="home-page">
            <section className="home-hero">
                <p className="home-eyebrow">Good finds, made easy</p>
                <h1>Find something you'll love.</h1>
                <p className="home-intro">
                    Browse everyday essentials and discover something new at Shop Easy.
                </p>
                <div className="home-actions">
                    <Link to="/products" className="btn">Browse Products</Link>
                    <Link to="/cart" className="btn btn-outline">View Your Cart</Link>
                </div>
            </section>

            <section className="home-highlights" aria-labelledby="home-highlights-title">
                <h2 id="home-highlights-title">A simpler way to shop</h2>
                <p className="home-section-intro">
                    Find what you need, keep track of your picks, and check out when you're ready.
                </p>
                <div className="home-highlight-grid">
                    <article className="home-highlight">
                        <span className="home-highlight-number" aria-hidden="true">01</span>
                        <h3>Explore the collection</h3>
                        <p>Browse products by category or search for a particular item.</p>
                    </article>
                    <article className="home-highlight">
                        <span className="home-highlight-number" aria-hidden="true">02</span>
                        <h3>Build your cart</h3>
                        <p>Add your favorites and adjust quantities any time.</p>
                    </article>
                    <article className="home-highlight">
                        <span className="home-highlight-number" aria-hidden="true">03</span>
                        <h3>Check out simply</h3>
                        <p>Review your order and complete checkout in a few steps.</p>
                    </article>
                </div>
            </section>

            <section className="home-callout">
                <div>
                    <h2>Ready to find your next favorite?</h2>
                    <p>Take a look through the latest products.</p>
                </div>
                <Link to="/products" className="btn">Start Browsing</Link>
            </section>
        </div>
    )
}

export default Home;