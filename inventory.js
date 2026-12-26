/* Herts Vapes inventory data. IMPORTANT: preserve this stock exactly during design/function updates. Only change stock when explicitly requested. */
// Set to true when the XROS Pro 6.0 Kit is back in stock.
const xros6InStock = false;

window.HV_INVENTORY = {
  special: {
    title: "Special Deals",
    type: "deals",
    items: [
      {
        name: "Complete XROS Bundle",
        bestValue: true,
        components: ["1 × Vaporesso XROS Pro 6.0 Kit", "4 × Vaporesso XROS Pods", "4 × Nic Salts"],
        price: "£40",
        meta: "Complete XROS bundle",
        saving: "Save £10",
        confirm: "Flavours confirmed in message",
        visuals: [
          { label: "Vaporesso XROS Pro 6.0 Kit" },
          { label: "Vaporesso XROS Pods", qty: "×4" },
          { label: "Nic Salts", qty: "×4" }
        ],
        prompts: ["Kit colour", "Nic Salt 1", "Nic Salt 2", "Nic Salt 3", "Nic Salt 4"]
      },
      {
        name: "Aura Bar Twist Deal",
        bestValue: true,
        components: ["4 × Aura Bar Twist 40k"],
        price: "£30",
        meta: "40k disposable bundle",
        saving: "Save £10",
        confirm: "Flavours confirmed in message",
        visuals: [{ label: "Aura Bar Twist 40k", qty: "×4" }],
        prompts: ["Device 1", "Device 2", "Device 3", "Device 4"]
      },
      {
        name: "XROS & Salts Bundle",
        components: ["1 × Vaporesso XROS Pro 6.0 Kit", "4 × Nic Salts"],
        price: "£30",
        meta: "Kit bundle",
        saving: "Save £5",
        confirm: "Flavours confirmed in message",
        visuals: [{ label: "Vaporesso XROS Pro 6.0 Kit" }, { label: "Nic Salts", qty: "×4" }],
        prompts: ["Kit colour", "Nic Salt 1", "Nic Salt 2", "Nic Salt 3", "Nic Salt 4"]
      },
      {
        name: "15 Nic Salts Deal",
        components: ["15 × Elux Legend Nic Salts"],
        price: "£30",
        meta: "Nic salts bundle",
        saving: "Save £7.50",
        confirm: "Flavours confirmed in message",
        visuals: [{ label: "Elux Legend Nic Salts", qty: "×15" }],
        prompts: Array.from({ length: 15 }, (_, i) => `Nic Salt ${i + 1}`)
      },
      {
        name: "Hayati 25K Deal",
        components: ["2 × Hayati Dual Flavour 25000"],
        price: "£25",
        meta: "25K disposable bundle",
        saving: "Save £5",
        confirm: "Flavours confirmed in message",
        visuals: [{ label: "Hayati 25K", qty: "×2" }],
        prompts: ["Device 1", "Device 2"]
      },
      {
        name: "Lost Mary Deal",
        components: ["3 × Lost Mary BM6000"],
        price: "£25",
        meta: "BM6000 bundle",
        saving: "Save £5",
        confirm: "Flavours confirmed in message",
        visuals: [{ label: "Lost Mary BM6000", qty: "×3" }],
        prompts: ["Lost Mary 1", "Lost Mary 2", "Lost Mary 3"]
      },
      {
        name: "Pods & Salts Bundle",
        components: ["2 × Vaporesso XROS Pods", "6 × Nic Salts"],
        price: "£20",
        meta: "Pods and liquids bundle",
        saving: "Save £5",
        confirm: "Flavours confirmed in message",
        visuals: [{ label: "XROS Pods", qty: "×2" }, { label: "Nic Salts", qty: "×6" }],
        prompts: ["Nic Salt 1", "Nic Salt 2", "Nic Salt 3", "Nic Salt 4", "Nic Salt 5", "Nic Salt 6"]
      },
      {
        name: "SKE Crystal Deal",
        components: ["6 × SKE Crystal 600"],
        price: "£20",
        meta: "SKE 600 disposable bundle",
        saving: "Save £10",
        confirm: "Flavours confirmed in message",
        visuals: [{ label: "SKE Crystal 600", qty: "×6" }],
        prompts: ["SKE 1", "SKE 2", "SKE 3", "SKE 4", "SKE 5", "SKE 6"]
      }
    ]
  },

  disposable: {
    title: "Disposable Vapes",
    items: [
      { name: "Lost Mary BM6000", price: "£10", meta: "17 flavours available", popular: true, flavours: ["Banana Volcano", "Blue Sour Raspberry", "Blueberry Cherry Cranberry", "Cherry Peach Lemonade", "Fizzy Cherry", "Juicy Peach", "Latte", "Lime Mint", "Miami Mint", "Mr Blue", "Pineapple Passion Fruit", "Strawberry Raspberry Cherry Ice", "Strawberry Watermelon", "Triple Mango", "Triple Melon", "Tropical Punch", "Watermelon Ice"] },
      { name: "Aura Bar Twist 40k", price: "£10", meta: "13 dual flavour combinations", popular: true, flavours: ["Blueberry cherry cranberry ↔ Berry Blaze", "Blueberry raspberry ↔ Summer Dream", "Fizzy cherry ↔ Blue Razz Cherry", "Fruit bomb ↔ Blue Razz Gummy Bear", "Grape berry burst ↔ Cherry Berry", "Juicy peach ↔ Black Mamba", "Lemon lime ↔ Strawberry Raspberry Cherry Ice", "Rainbow ↔ Prime Special", "Sour pineapple ↔ Rocky Candy Orange", "Spearmint ↔ Fresh Mint", "Strawberry raspberry ice ↔ Strawberry Gummy Bear", "Watermelon skittles ↔ Strawberry Burst", "Blue Sour Raspberry ↔ Mr Blue"] },
      { name: "Hayati Dual Flavour 25000", price: "£15", meta: "5 flavour combinations", flavours: ["Kiwi Banana ↔ Strawberry Banana", "Cherry Ice ↔ Peach Mango", "Strawberry Ice ↔ Strawberry Raspberry Ice", "Blueberry Cotton Candy ↔ Raspberry Cotton Candy", "Blueberry Raspberry ↔ Mr Blue"] },
      { name: "Hayati Pro Max 6000", price: "£10", meta: "5 flavours available", flavours: ["Blackberry Raspberry", "Blueberry Mint", "Cherry Sour Raspberry", "Passion Fruit Orange", "Peach Gummy Bear"] },
      { name: "SKE Crystal 600", price: "£5", meta: "4 flavours available", flavours: ["Cherry Ice", "Lemon Lime", "Mr Blue", "Pineapple Peach Mango"] }
    ]
  },

  podkits: {
    title: "Pod Kits",
    items: [
      { name: "Vaporesso XROS Pro 6.0 Kit", price: "£25", meta: "New • Includes 2 pods", details: ["Cosmic Black", "Abyssal Blue"] },
      { name: "Vaporesso XROS Pro 2.0 Kit", price: "£25", meta: "2 colours available", details: ["Glittering Black", "Sunlight Silver"] }
    ]
  },

  salts: {
    title: "Nic Salts",
    items: [
      { name: "Elux Legend Nic Salts", price: "£2.50", meta: "20mg • 28 flavours available", popular: true, flavours: ["Blackberry Ice", "Oasis", "Blue Razz Gummy", "Banana Ice", "Black Cherry", "Blueberry Cranberry Cherry", "Watermelon Ice", "Strawberry Ice", "Mr Blue", "Lemon Lime", "Grape", "Pineapple Ice", "Gummy Bear", "Strawberry Ice Cream", "Triple Mango", "Triple Melon", "Double Apple", "Juicy Peach", "Cherry Ice", "Blue Razz Cherry", "Blue Sour Raspberry", "Cherry Sour Raspberry", "Grape Gummy Bear", "Strawberry Kiwi", "Tiger Blood", "Strawberry Watermelon Bubblegum", "Blue Razz Bubblegum", "Strawberry Raspberry Cherry"] }
    ]
  },

  pods: {
    title: "Replacement Pods",
    items: [
      { name: "Vaporesso XROS Pods", meta: "0.6Ω", pricing: [{ label: "1 Pod", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" }
    ]
  },

  pouches: {
    title: "Nicotine Pouches",
    items: [
      { name: "Pablo Frosted Mint", meta: "50mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" },
      { name: "Pablo Gold Edition Passion Fruit", meta: "17mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" },
      { name: "Pablo Gold Edition Grape Ice", meta: "17mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" },
      { name: "Pablo Gold Edition Blue Raspberry", meta: "17mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" },
      { name: "Hayati Frosted Mint", meta: "30mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" },
      { name: "Hayati Cola", meta: "30mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" },
      { name: "Hayati Banana Ice", meta: "30mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" },
      { name: "Hayati Ice Cold", meta: "30mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" },
      { name: "Hayati Bubblegum", meta: "30mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" },
      { name: "VELO Orange Ice", meta: "10mg", pricing: [{ label: "1 Box", price: "£5" }, { label: "Pack of 4", price: "£15" }], saving: "Save £5" }
    ]
  },

  bulk: {
    title: "HV Bulk",
    type: "bulk",
    intro: "Save big on larger pre-orders.",
    points: [
      "Manufacturer-sealed boxes",
      "A much wider range than our in-stock menu",
      "Reserved exclusively for your order"
    ],
    minimum: "Available on bulk pre-orders from £100.",
    link: "https://wa.me/447885752823?text=Hi%20Herts%20Vapes%2C%0A%0AI%27m%20interested%20in%20your%20bulk%20prices.%0A%0AProducts%20I%27m%20interested%20in%3A%0A%0A%E2%80%A2"
  }
};


// Hide the 6.0 kit and bundles that require it while it is out of stock.
// All original product and bundle details remain above for easy restocking.
if (!xros6InStock) {
  const unavailableKit = "Vaporesso XROS Pro 6.0 Kit";
  window.HV_INVENTORY.podkits.items = window.HV_INVENTORY.podkits.items.filter(item => item.name !== unavailableKit);
  window.HV_INVENTORY.special.items = window.HV_INVENTORY.special.items.filter(deal =>
    !(deal.components || []).some(component => component.includes(unavailableKit))
  );
}
