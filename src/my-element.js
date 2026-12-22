
import { LitElement, html, css } from "lit";

class MyElement extends LitElement {

  static properties = {
    menuOpen: { type: Boolean }
  };

  constructor() {
    super();
    this.menuOpen = false;
  }

  static styles = css`
    :host {
      --red: #a51f29;
      --yellow: #e6b83f;
      --green: #174b35;
      --cream: #fff9ed;
      --dark: #211b17;
      display: block;
      font-family: Arial, sans-serif;
      color: var(--dark);
    }

    * {
      box-sizing: border-box;
    }

    button {
      cursor: pointer;
      border: none;
      font: inherit;
    }

    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 18px 8%;
      background: var(--cream);
      position: sticky;
      top: 0;
      z-index: 10;
      box-shadow: 0 3px 15px #0001;
    }

    .logo {
      color: var(--red);
      font-size: 25px;
      font-weight: 800;
    }

    .logo span {
      display: block;
      color: var(--green);
      font-size: 12px;
      letter-spacing: 6px;
      text-align: center;
    }

    .nav-links {
      display: flex;
      gap: 25px;
    }

    .nav-links a {
      color: var(--dark);
      text-decoration: none;
      font-size: 14px;
      font-weight: bold;
    }

    .nav-links a:hover {
      color: var(--red);
    }

    .order-btn {
      background: var(--red);
      color: white;
      padding: 13px 22px;
      border-radius: 5px;
      font-weight: bold;
      transition: .3s;
    }

    .order-btn:hover {
      background: var(--green);
      transform: translateY(-3px);
    }

    .menu-toggle {
      display: none;
      background: var(--green);
      color: white;
      padding: 10px 15px;
      border-radius: 5px;
    }

    .hero {
      min-height: 620px;
      display: flex;
      align-items: center;
      padding: 80px 10%;
      color: white;
      background:
        linear-gradient(90deg, #180c0ced, #25130a99),
        url("https://images.unsplash.com/photo-1547592180-85f173990554?w=1600")
        center/cover;
    }

    .hero-content {
      max-width: 700px;
    }

    .subtitle {
      color: var(--yellow);
      letter-spacing: 4px;
      font-weight: bold;
      font-size: 13px;
    }

    .hero h1 {
      font-size: clamp(40px, 6vw, 70px);
      line-height: 1.2;
      margin: 20px 0;
    }

    .hero h1 span {
      color: var(--yellow);
    }

    .hero p {
      line-height: 1.9;
      color: #eee;
      margin-bottom: 25px;
    }

    .secondary-btn {
      display: inline-block;
      color: white;
      border: 1px solid white;
      padding: 13px 22px;
      border-radius: 5px;
      text-decoration: none;
      margin-left: 10px;
    }

    .section {
      padding: 90px 9%;
    }

    .about {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 55px;
      align-items: center;
    }

    .about img {
      width: 100%;
      height: 400px;
      object-fit: cover;
      border-radius: 10px;
      box-shadow: 12px 12px var(--yellow);
    }

    h2 {
      font-size: 38px;
    }

    .about h2 span,
    .section-heading h2 span {
      color: var(--red);
    }

    .about p {
      color: #777;
      line-height: 1.9;
      margin: 20px 0;
    }

    .menu-section {
      background: #f4ead8;
    }

    .section-heading {
      text-align: center;
      margin-bottom: 45px;
    }

    .section-heading p {
      color: #777;
      line-height: 1.8;
    }

    .menu-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 25px;
    }

    .food-card {
      background: white;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 5px 20px #0001;
      transition: .3s;
    }

    .food-card:hover {
      transform: translateY(-8px);
    }

    .food-card img {
      width: 100%;
      height: 230px;
      object-fit: cover;
    }

    .food-info {
      padding: 22px;
    }

    .food-info h3 {
      margin-top: 0;
    }

    .food-info p {
      color: #777;
      font-size: 13px;
    }

    .food-bottom {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 10px;
      margin-top: 20px;
    }

    .price {
      color: var(--red);
      font-weight: bold;
    }

    .small-btn {
      background: var(--green);
      color: white;
      padding: 10px 13px;
      border-radius: 5px;
      font-size: 12px;
    }

    .banner {
      text-align: center;
      background: var(--green);
      color: white;
      padding: 80px 20px;
    }

    .banner h2 {
      color: var(--yellow);
    }

    .banner button {
      background: var(--yellow);
      color: var(--dark);
      padding: 14px 25px;
      border-radius: 5px;
      font-weight: bold;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 40px;
    }

    .contact-info h3 {
      color: var(--red);
      font-size: 27px;
    }

    .contact-info p {
      color: #777;
      line-height: 1.9;
    }

    .contact-form {
      background: white;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 5px 25px #0001;
      display: grid;
      gap: 15px;
    }

    .contact-form h3 {
      color: var(--red);
    }

    .contact-form input,
    .contact-form textarea {
      padding: 14px;
      border: 1px solid #ddd;
      border-radius: 5px;
      font: inherit;
      width: 100%;
    }

    .contact-form textarea {
      min-height: 110px;
    }

    .contact-form button {
      background: var(--green);
      color: white;
      padding: 14px;
      border-radius: 5px;
    }

    footer {
      background: var(--dark);
      color: white;
      text-align: center;
      padding: 40px 20px;
    }

    footer h2 {
      color: var(--yellow);
    }

    footer p {
      color: #ddd;
      font-size: 13px;
      margin-top: 12px;
    }

    .floating-whatsapp {
      position: fixed;
      right: 20px;
      bottom: 20px;
      background: #168c4c;
      color: white;
      padding: 15px 22px;
      border-radius: 30px;
      z-index: 20;
      font-weight: bold;
      box-shadow: 0 4px 15px #0003;
    }

    @media(max-width: 768px) {
      .navbar {
        padding: 15px 5%;
        flex-wrap: wrap;
      }

      .menu-toggle {
        display: block;
      }

      .nav-links {
        display: none;
        width: 100%;
        flex-direction: column;
        padding: 15px 0;
      }

      .nav-links.open {
        display: flex;
      }

      .navbar > .order-btn {
        display: none;
      }

      .hero {
        min-height: 540px;
        padding: 60px 7%;
      }

      .hero h1 {
        font-size: 42px;
      }

      .about,
      .contact-grid {
        grid-template-columns: 1fr;
      }

      .menu-grid {
        grid-template-columns: repeat(2, 1fr);
      }

      .section {
        padding: 65px 7%;
      }
    }

    @media(max-width: 480px) {
      .menu-grid {
        grid-template-columns: 1fr;
      }

      .hero h1 {
        font-size: 36px;
      }

      h2 {
        font-size: 30px;
      }

      .secondary-btn {
        margin: 15px 0 0;
      }
    }

    .reveal {
      opacity: 0;
      transform: translateY(25px);
      transition: .7s ease;
    }

    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }

    @media(prefers-reduced-motion: reduce) {
      .reveal {
        opacity: 1;
        transform: none;
        transition: none;
      }
    }
  `;

  whatsappNumber = "923001234567";

  dishes = [
    {
      name: "Chicken Karahi",
      price: "Rs. 1,450",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
      description: "Traditional spicy chicken karahi."
    },
    {
      name: "Special Biryani",
      price: "Rs. 450",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800",
      description: "Authentic aromatic Pakistani biryani."
    },
    {
      name: "BBQ Platter",
      price: "Rs. 1,850",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=800",
      description: "Freshly grilled BBQ specialties."
    },
    {
      name: "Seekh Kebab",
      price: "Rs. 650",
      image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800",
      description: "Juicy traditional seekh kebabs."
    },
    {
      name: "Chicken Tikka",
      price: "Rs. 750",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800",
      description: "Smoky and delicious chicken tikka."
    },
    {
      name: "Special Platter",
      price: "Rs. 2,200",
      image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
      description: "A selection of traditional food."
    }
  ];

  orderNow(dish = "") {
    const message = encodeURIComponent(
      dish
        ? `Assalam o Alaikum! I want to order ${dish} from Angara Kitchen.`
        : "Assalam o Alaikum! I want to order from Angara Kitchen."
    );

    window.open(
      `https://wa.me/${this.whatsappNumber}?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  handleContact(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const name = form.querySelector("#name").value;
    const phone = form.querySelector("#phone").value;
    const message = form.querySelector("#message").value;

    const text = encodeURIComponent(
      `Hello Angara Kitchen!\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`
    );

    window.open(
      `https://wa.me/${this.whatsappNumber}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  updated() {
    this.shadowRoot.querySelectorAll(".reveal").forEach((element) => {
      this.observer?.observe(element);
    });
  }

  firstUpdated() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          this.observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    this.shadowRoot.querySelectorAll(".reveal").forEach((element) => {
      this.observer.observe(element);
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.observer?.disconnect();
  }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu() {
    this.menuOpen = false;
  }

  render() {
    return html`
      <header class="navbar">
        <div class="logo">
          ANGARA
          <span>KITCHEN</span>
        </div>

        <button
          class="menu-toggle"
          @click=${this.toggleMenu}
          aria-label="Toggle menu"
          aria-expanded=${this.menuOpen}
        >
          ☰
        </button>

        <nav class=${this.menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" @click=${this.closeMenu}>Home</a>
          <a href="#about" @click=${this.closeMenu}>About</a>
          <a href="#menu" @click=${this.closeMenu}>Menu</a>
          <a href="#contact" @click=${this.closeMenu}>Contact</a>
        </nav>

        <button class="order-btn" @click=${() => this.orderNow()}>
          Order Now
        </button>
      </header>

      <section class="hero" id="home">
        <div class="hero-content reveal">
          <div class="subtitle">WELCOME TO ANGARA KITCHEN</div>

          <h1>
            Taste The <span>Tradition.</span>
            Feel The Fire.
          </h1>

          <p>
            Experience the authentic taste of Pakistani cuisine.
            Fresh ingredients, traditional recipes and
            unforgettable flavours.
          </p>

          <button class="order-btn" @click=${() => this.orderNow()}>
            Order On WhatsApp →
          </button>

          <a href="#menu" class="secondary-btn">Explore Menu</a>

          <p>WhatsApp: +92 300 1234567</p>
        </div>
      </section>

      <section class="about section" id="about">
        <div class="reveal">
          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Traditional food"
          >
        </div>

        <div class="reveal">
          <div class="subtitle">OUR STORY</div>

          <h2>
            More Than Food,
            <span>It's Tradition.</span>
          </h2>

          <p>
            Welcome to Angara Kitchen, where traditional
            Pakistani flavours meet exceptional hospitality.
            Every dish is prepared with passion, fresh
            ingredients and authentic spices.
          </p>

          <button class="order-btn" @click=${() => this.orderNow()}>
            Order Your Food
          </button>
        </div>
      </section>

      <section class="menu-section section" id="menu">
        <div class="section-heading reveal">
          <div class="subtitle">OUR SPECIALITIES</div>
          <h2>Explore Our <span>Menu</span></h2>
          <p>Delicious flavours made with love.</p>
        </div>

        <div class="menu-grid">
          ${this.dishes.map((dish) => html`
            <article class="food-card reveal">
              <img src=${dish.image} alt=${dish.name} loading="lazy">

              <div class="food-info">
                <h3>${dish.name}</h3>
                <p>${dish.description}</p>

                <div class="food-bottom">
                  <span class="price">${dish.price}</span>

                  <button
                    class="small-btn"
                    @click=${() => this.orderNow(dish.name)}
                  >
                    Order Now →
                  </button>
                </div>
              </div>
            </article>
          `)}
        </div>
      </section>

      <section class="banner reveal">
        <div class="subtitle">ANGARA KITCHEN EXPERIENCE</div>
        <h2>Good Food. Great Memories.</h2>
        <p>Traditional taste for unforgettable moments.</p>

        <button @click=${() => this.orderNow()}>
          Place Your Order
        </button>
      </section>

      <section class="contact section" id="contact">
        <div class="section-heading reveal">
          <div class="subtitle">GET IN TOUCH</div>
          <h2>Contact <span>Us</span></h2>
          <p>We are just one message away!</p>
        </div>

        <div class="contact-grid">
          <div class="contact-info reveal">
            <h3>ANGARA KITCHEN</h3>

            <p>
              Delicious food, authentic taste and
              unforgettable dining experiences.
            </p>

            <p>📞 +92 300 1234567</p>
            <p>📍 Your Restaurant Address Here</p>

            <button class="order-btn" @click=${() => this.orderNow()}>
              WhatsApp Us
            </button>
          </div>

          <form class="contact-form reveal"
            @submit=${this.handleContact}>
            <h3>Send Us A Message</h3>

            <input id="name" type="text"
              placeholder="Your Name" required>

            <input id="phone" type="tel"
              placeholder="Your Phone Number" required>

            <textarea id="message"
              placeholder="Your Message" required></textarea>

            <button type="submit">
              Send Message on WhatsApp →
            </button>
          </form>
        </div>
      </section>

      <footer>
        <h2>ANGARA KITCHEN</h2>
        <p>Authentic Taste | Traditional Flavours</p>
        <p>© 2026 Angara Kitchen. All Rights Reserved.</p>
        <p>Made with ❤️ for Food Lovers</p>
      </footer>

      <button class="floating-whatsapp"
        @click=${() => this.orderNow()}>
        ☎ WhatsApp Us
      </button>
    `;
  }
}

