/*
  MINARI MENU DATA — edit this file to change dishes and prices.

  Each dish looks like:
    { name: "Paneer Tikka", note: "(8 pcs.)", price: "299", diet: "veg", bestseller: true }

  name        Dish name, as printed.
  note        Optional small text after the name, e.g. "(Half/Full)" or "(8 pcs.)".
  sub         Optional line under the name, e.g. what a platter contains.
  price       Price as printed. Use "199/279" for Half/Full style prices.
  diet        "veg" (green dot) or "nonveg" (red dot). Used by the Veg / Non-veg filter.
  bestseller  true to show "(Bestseller)".
  icon        Optional picture for drinks, from assets/img/drinks/.

  To add a dish: copy one line, paste it where you want it, and change the words.
  To remove a dish: delete its line. Keep the comma at the end of each line.
  After saving, refresh the page. Nothing else needs to change.
*/

window.MINARI = {
  phones: ["8539985885", "9470595134"],
  instagram: "https://www.instagram.com/minari.restaurant.kt",
  instagramHandle: "@minari.restaurant.kt",
  facebook: "https://www.facebook.com/share/1Ex9nTghrA/",
  youtube: "https://youtube.com/@minaridesivibes",
  maps: "https://www.google.com/maps/search/?api=1&query=Minari+Restaurant+%26+Banquet+Karmatand+Dhanbad",

  /* The menu, in the same order as the printed menu.
     A "page" holds one or more sections. A "photo" is a full food picture.
     On a photo, x and y place each dish name (in % of the photo; use "bottom" instead of y
     for dishes near the lower edge), "arrow: true" draws the
     hand-drawn arrow next to the price, and "box" places the picture exactly as on the printed
     page. You only need to change name, desc and price there. */
  pages: [
    {
      type: "photo",
      id: "photo-drinks",
      image: "assets/img/photos/nimbu.webp",
      alt: "A glass of nimbu pani with lemon slices and mint",
      focus: "18% 60%",
      dishes: [
        { name: "Nimbu Pani", desc: "Refreshing lemon drink with a perfect balance of tangy citrus and sweetness.", price: "39/-",
          x: 8, y: 9, align: "left", arrow: true }
      ]
    },
    {
      type: "page",
      sections: [
        {
          id: "drinks", title: "Minari Special Drinks", short: "Drinks", dots: false,
          items: [
            { name: "Chocolate Shake", price: "169", diet: "veg", icon: "chocolate-shake" },
            { name: "Vanilla Milk Shake", price: "149", diet: "veg", icon: "vanilla-shake" },
            { name: "Strawberry Shake", price: "149", diet: "veg", icon: "strawberry-shake" },
            { name: "Kit-Kat Shake", price: "159", diet: "veg", icon: "kitkat-shake" },
            { name: "Oreo Shake", price: "159", diet: "veg", icon: "oreo-shake" },
            { name: "Nutella Shake", price: "159", diet: "veg", icon: "nutella-shake" },
            { name: "Cold Coffee", price: "129", diet: "veg", icon: "cold-coffee" },
            { name: "Cold Coffee with Ice Cream", price: "169", diet: "veg", icon: "cold-coffee-ice-cream" },
            { name: "Masala Coldrink", price: "59", diet: "veg", icon: "masala-coldrink" },
            { name: "Fresh Lime Soda (Sweet/Salt)", price: "59", diet: "veg", icon: "fresh-lime-soda" },
            { name: "Jaljeera Water", price: "49", diet: "veg", icon: "jaljeera" },
            { name: "Nimbu Pani", price: "39", diet: "veg", icon: "nimbu-pani" },
            { name: "Mineral Water", price: "29", diet: "veg", icon: "mineral-water" }
          ]
        },
        {
          id: "hot-beverages", title: "Hot Beverages", short: "Hot Beverages", dots: false,
          items: [
            { name: "Chai", price: "49", diet: "veg", icon: "chai" },
            { name: "Hot Coffee", price: "69", diet: "veg", icon: "hot-coffee" }
          ]
        }
      ]
    },
    {
      type: "page",
      sections: [
        {
          id: "mocktails", title: "Minari Signature Mocktail", short: "Mocktails", dots: false,
          items: [
            { name: "Virgin Mojito", price: "159", diet: "veg", bestseller: true, icon: "virgin-mojito" },
            { name: "Tropical Toffee", price: "140", diet: "veg", icon: "tropical-toffee" },
            { name: "Orange Twist", price: "149", diet: "veg", icon: "orange-twist" },
            { name: "Blue Lagoon", price: "159", diet: "veg", icon: "blue-lagoon" },
            { name: "Fruit Punch", price: "159", diet: "veg", icon: "fruit-punch" },
            { name: "Virgin Pinacolada", price: "149", diet: "veg", icon: "virgin-pinacolada" }
          ]
        },
        {
          id: "chatakdar", title: "Chatakdar", short: "Chatakdar", icon: "chatakdar",
          items: [
            { name: "Papad (Roasted/Fried)", price: "20/25", diet: "veg" },
            { name: "Gupchup", note: "(8 Pcs.)", price: "59", diet: "veg" },
            { name: "Masala Papad", price: "79", diet: "veg" },
            { name: "Sweet Corn Chaat", price: "179", diet: "veg", bestseller: true },
            { name: "French Fries", price: "179", diet: "veg" }
          ]
        },
        {
          /* Soups have two prices: veg and non-veg. Leave nonveg empty ("") when there is none. */
          id: "soups", title: "Soups", short: "Soups", icon: "soups", columns: true,
          items: [
            { name: "Hot & Sour Soup", veg: "119", nonveg: "149" },
            { name: "Manchow Soup", veg: "119", nonveg: "149", bestseller: true },
            { name: "Lemon Coriander Soup", veg: "119", nonveg: "149" },
            { name: "Cream of Tomato Soup", veg: "149", nonveg: "" }
          ]
        }
      ]
    },
    {
      type: "page",
      sections: [
        {
          id: "chinese-starters", title: "Chinese Starters", short: "Chinese Starters", icon: "chinese-starters",
          items: [
            { name: "Chinese Platter (Combo Meal)", sub: "(Fried Rice, Noodles, Paneer Chilli, Manchurian, Honey Chilli Potato)", price: "369", diet: "veg" },
            { name: "Mushroom Chilli", price: "279", diet: "veg" },
            { name: "Paneer Chilli Dry", note: "(Half/Full)", price: "199/279", diet: "veg", bestseller: true },
            { name: "Crispy Chilli Baby Corn", price: "279", diet: "veg", bestseller: true },
            { name: "American Corn Salt & Pepper", price: "279", diet: "veg", bestseller: true },
            { name: "Honey Chilli Potato", price: "219", diet: "veg" },
            { name: "Veg Spring Roll", price: "239", diet: "veg" },
            { name: "Veg Manchurian", price: "249", diet: "veg" },
            { name: "Paneer 65 Dry Style", price: "289", diet: "veg" },
            { name: "Cheese Ball", note: "(8 pcs.)", price: "299", diet: "veg" },
            { name: "Mushroom Salt & Pepper", price: "329", diet: "veg" },
            { name: "Chicken Chilli (Dry/Gravy)", note: "(8 pcs.)", price: "329", diet: "nonveg", bestseller: true },
            { name: "Chicken Lollipop", note: "(6 pcs.)", price: "329", diet: "nonveg" },
            { name: "Drums of Heaven", note: "(6 pcs.)", price: "369", diet: "nonveg" },
            { name: "Chicken Salt & Pepper", price: "329", diet: "nonveg" },
            { name: "Chicken 65", note: "(16 pcs.)", price: "349", diet: "nonveg" },
            { name: "Chinese Chicken Platter", sub: "(Fried Rice, Noodles, Chicken 65, Lollipop & Chicken Chilli)", price: "459", diet: "nonveg" }
          ]
        }
      ]
    },
    {
      type: "page",
      freeItem: true,
      sections: [
        {
          id: "indian-starters", title: "Indian Starters", short: "Indian Starters", icon: "indian-starters",
          items: [
            { name: "Paneer Pakoda", note: "(8 pcs.)", price: "279", diet: "veg", bestseller: true },
            { name: "Mixed Veg Pakoda", price: "199", diet: "veg" },
            { name: "Onion Jhura Pakoda", price: "169", diet: "veg" },
            { name: "Hara Bhara Kebab", note: "(8 pcs.)", price: "249", diet: "veg" },
            { name: "Chole Bhature", note: "(Advance Orders Only)", price: "199", diet: "veg" },
            { name: "Chicken Pakoda (Bone/Boneless)", note: "(8 pcs.)", price: "299", diet: "nonveg" },
            { name: "Chicken Dry Fry", note: "(8 pcs.)", price: "299", diet: "nonveg" },
            { name: "Fish Fry (Rohu)", note: "(2 pcs.)", price: "249", diet: "nonveg" },
            { name: "Egg Pakoda", price: "179", diet: "nonveg" }
          ]
        }
      ]
    },
    {
      type: "photo",
      id: "photo-tandoori",
      image: "assets/img/photos/tandoori.webp",
      box: [-2.18, -10.58, 114.45, 121.28],
      alt: "Tandoori chicken on a black plate with onion rings, and paneer hariyali tikka on a slate",
      focus: "50% 45%",
      dishes: [
        { name: "Tandoori Chicken", desc: "Juicy chicken marinated in aromatic spices and yogurt, grilled to smoky, charred perfection.", price: "279/- | 499/-",
          x: 18.5, y: 8, align: "right", arrow: true },
        { name: "Paneer Hariyali Tikka", desc: "Soft paneer cubes marinated in a refreshing mint-coriander blend and grilled with perfection.", price: "299/-", priceNote: "(8 Pcs.)",
          x: 8, y: 60, align: "left", arrow: true }
      ]
    },
    {
      type: "page",
      sections: [
        {
          id: "kebab", title: "Kebab", short: "Kebab", icon: "kebab",
          items: [
            { name: "Paneer Haryali Tikka", note: "(8 pcs.)", price: "299", diet: "veg" },
            { name: "Paneer Tikka", note: "(8 pcs.)", price: "299", diet: "veg", bestseller: true },
            { name: "Dahi Ke Kebab / Shole", note: "(8 pcs.)", price: "249", diet: "veg" },
            { name: "Minari Chef Special Platter", note: "(10 pcs.)", sub: "(Paneer, Mashroom, Baby Corn, Veg Seekh, Aloo)", price: "459", diet: "veg" },
            { name: "Tandoori Chicken", note: "(Half/Full)", price: "279/499", diet: "nonveg" },
            { name: "Chicken Tikka", note: "(8 pcs.)", price: "299", diet: "nonveg", bestseller: true },
            { name: "Chicken Reshmi Kebab", note: "(8 pcs.)", price: "379", diet: "nonveg" },
            { name: "Afghani Chicken", note: "(2 pcs.)", price: "349", diet: "nonveg" },
            { name: "Leg Kebab", note: "(2 pcs.)", price: "279", diet: "nonveg" },
            { name: "Chicken Haryali Kebab", note: "(8 pcs.)", price: "349", diet: "nonveg", bestseller: true }
          ]
        }
      ]
    },
    {
      type: "photo",
      id: "photo-chinese",
      image: "assets/img/photos/chinese.webp",
      box: [-0.34, -2.27, 100.5, 112.97],
      alt: "Veg hakka noodles, veg manchurian in gravy and veg fried rice in green ceramic bowls",
      focus: "50% 50%",
      dishes: [
        { name: "Veg Hakka Noodles", desc: "Stir-fried noodles tossed with fresh vegetables and savoury sauces.", price: "199/-",
          x: 39, y: 4.5, align: "left", arrow: true },
        { name: "Veg Manchurian", desc: "Crispy vegetable balls coated in a tangy, flavourful Manchurian sauce.", price: "279/-",
          x: 15.5, y: 24, align: "right", arrow: true },
        { name: "Veg Fried Rice", desc: "Fluffy rice tossed with fresh vegetables and aromatic seasonings.", price: "229/-",
          x: 9, bottom: 4, align: "left", arrow: true }
      ]
    },
    {
      type: "page",
      sections: [
        {
          id: "chinese-main", title: "Chinese Main Course", short: "Chinese Main", icon: "chinese-main",
          groups: [
            {
              title: "Gravy",
              items: [
                { name: "Mushroom Chilli Gravy", price: "319", diet: "veg" },
                { name: "Paneer Chilli Gravy", note: "(Half/Full)", price: "199/319", diet: "veg", bestseller: true },
                { name: "Veg Manchurian Gravy", price: "279", diet: "veg", bestseller: true },
                { name: "Schezwan Chicken", note: "(10 pcs.)", price: "299", diet: "nonveg" },
                { name: "Chicken Chilli Gravy", note: "(Half/Full) (5 pcs./10 pcs.)", price: "219/309", diet: "nonveg" },
                { name: "Lemon Chicken", note: "(10 pcs.)", price: "309", diet: "nonveg" }
              ]
            },
            {
              title: "Rice",
              items: [
                { name: "Veg Fried Rice", price: "229", diet: "veg", bestseller: true },
                { name: "Schezwan Fried Rice", price: "249", diet: "veg" },
                { name: "Chilli Garlic Fried Rice", price: "249", diet: "veg" },
                { name: "Chicken Fried Rice", price: "249", diet: "nonveg", bestseller: true },
                { name: "Schezwan Chicken Fried Rice", price: "259", diet: "nonveg" },
                { name: "Schezwan Tripple Rice", price: "349", diet: "nonveg" }
              ]
            },
            {
              title: "Noodles",
              items: [
                { name: "Veg Hakka Noodles", price: "199", diet: "veg", bestseller: true },
                { name: "Chilli Garlic Noodles", price: "229", diet: "veg" },
                { name: "Schezwan Noodles", price: "229", diet: "veg" },
                { name: "Chicken Hakka Noodles", price: "229", diet: "nonveg", bestseller: true },
                { name: "Chicken Garlic Noodles", price: "249", diet: "nonveg" },
                { name: "Chicken Schezwan Noodles", price: "249", diet: "nonveg" },
                { name: "Egg Hakka Noodles", price: "219", diet: "nonveg" }
              ]
            }
          ]
        }
      ]
    },
    {
      type: "photo",
      id: "photo-paneer",
      image: "assets/img/photos/paneer-butter.webp",
      box: [-12.44, -15.37, 135.97, 152.9],
      alt: "Paneer butter masala in a black pan with naan and curd behind",
      focus: "50% 50%",
      dishes: [
        { name: "Paneer Butter Masala", desc: "Soft paneer cubes simmered in a rich, creamy tomato gravy with aromatic Indian spices and butter.", price: "299/-",
          x: 16, y: 11, align: "right", arrow: true }
      ]
    },
    {
      type: "page",
      sections: [
        {
          id: "indian-veg", title: "Indian Main Course (Veg)", short: "Indian Veg", icon: "indian-veg",
          items: [
            { name: "Paneer Butter Masala", price: "299", diet: "veg", bestseller: true },
            { name: "Paneer Lababdar", price: "319", diet: "veg" },
            { name: "Paneer Do Pyaza", price: "299", diet: "veg" },
            { name: "Kadhai Paneer", price: "299", diet: "veg" },
            { name: "Shahi Paneer", price: "339", diet: "veg" },
            { name: "Paneer Tikka Masala", price: "349", diet: "veg" },
            { name: "Palak Paneer", price: "349", diet: "veg" },
            { name: "Mushroom Matar", price: "299", diet: "veg" },
            { name: "Mushroom Masala", price: "289", diet: "veg", bestseller: true },
            { name: "Malai Kofta", price: "329", diet: "veg" },
            { name: "Veg Kofta Curry", price: "299", diet: "veg" },
            { name: "Mix Vegetable", price: "249", diet: "veg" },
            { name: "Veg Jalfrezi", price: "279", diet: "veg" },
            { name: "Kadhai Vegetable", price: "279", diet: "veg" },
            { name: "Veg Kolhapuri", price: "279", diet: "veg" },
            { name: "Corn Palak", price: "299", diet: "veg" },
            { name: "Aloo Dum", price: "249", diet: "veg" },
            { name: "Jeera Aloo", price: "199", diet: "veg" },
            { name: "Aloo Posto", price: "279", diet: "veg" },
            { name: "Seasonal Bhujiya", price: "199", diet: "veg" }
          ]
        }
      ]
    },
    {
      type: "page",
      sections: [
        {
          id: "indian-nonveg", title: "Indian Main Course (Non-Veg)", short: "Indian Non-Veg", icon: "indian-nonveg",
          groups: [
            {
              title: "",
              items: [
                { name: "Mutton Masala", note: "(4 pcs.)", price: "479", diet: "nonveg" },
                { name: "Chicken Masala", note: "(2 pcs.)", price: "289", diet: "nonveg", bestseller: true },
                { name: "Chicken Do Pyaza", note: "(2 pcs.)", price: "289", diet: "nonveg" },
                { name: "Chicken Curry", price: "279", diet: "nonveg" },
                { name: "Kadhai Chicken", note: "(4 pcs.)", price: "419", diet: "nonveg", bestseller: true },
                { name: "Chicken Kassa", note: "(4 pcs.)", price: "419", diet: "nonveg" },
                { name: "Chicken Butter Masala", note: "(4 pcs.)", price: "439", diet: "nonveg", bestseller: true },
                { name: "Chicken Tikka Masala", note: "(6 pcs.)", price: "439", diet: "nonveg" },
                { name: "Handi Chicken", note: "(4 pcs.)", price: "419", diet: "nonveg" },
                { name: "Minari Special Chicken", note: "(6 pcs.)", price: "499", diet: "nonveg" },
                { name: "Chicken Tikka Butter Masala Boneless", note: "(6 pcs.)", price: "439", diet: "nonveg" },
                { name: "Fish Curry", note: "(2 pcs.)", price: "249", diet: "nonveg" }
              ]
            },
            {
              title: "Family Pack (Serves 6 ppl.)",
              items: [
                { name: "Minari Chicken Dehati (Whole Chicken Cooked Fresh)", price: "629", diet: "nonveg" },
                { name: "Minari Special Chicken Maharaja", price: "799", diet: "nonveg" },
                { name: "Minari Special Boti Chicken (Boneless)", price: "699", diet: "nonveg" }
              ]
            }
          ]
        }
      ]
    },
    {
      type: "page",
      sections: [
        {
          id: "tandoor", title: "Tandoor Ke Koyle Se", short: "Roti & Naan", icon: "tandoor", dots: false,
          items: [
            { name: "Tandoori Roti (Plain/Butter)", price: "25/35", diet: "veg" },
            { name: "Tawa Roti (Plain/Butter)", price: "25/30", diet: "veg" },
            { name: "Missi Roti", price: "55", diet: "veg" },
            { name: "Naan (Plain/Butter)", price: "69/79", diet: "veg" },
            { name: "Garlic Naan", price: "89", diet: "veg" },
            { name: "Cheese Garlic Naan", price: "129", diet: "veg" },
            { name: "Kashmiri Naan", price: "129", diet: "veg" },
            { name: "Masala Kulcha", price: "99", diet: "veg", bestseller: true },
            { name: "Paneer Kulcha", price: "111", diet: "veg" },
            { name: "Laccha Paratha", price: "99", diet: "veg" }
          ]
        },
        {
          id: "salads", title: "Salads and Raita", short: "Salads & Raita", icon: "salads",
          items: [
            { name: "Green Salad", note: "(Half/Full)", price: "49/79", diet: "veg" },
            { name: "Onion Salad", price: "59", diet: "veg" },
            { name: "Boondi Raita", price: "119", diet: "veg" },
            { name: "Mix Raita", price: "119", diet: "veg" },
            { name: "Pineapple Raita", price: "159", diet: "veg" }
          ]
        }
      ]
    },
    {
      type: "photo",
      id: "photo-biryani",
      image: "assets/img/photos/biryani.webp",
      box: [-22.7, -0.25, 145.7, 58.8], clip: "inset(0 0 15% 0)",
      alt: "Chicken biryani with star anise in a wooden bowl",
      image2: "assets/img/photos/gulab-icecream.webp",
      box2: [-1, 10.1, 101.2, 100.8], clip2: "inset(39.3% 0 0 0)",
      alt2: "Gulab jamun with pistachio, and vanilla ice cream with chocolate sauce",
      focus: "45% 50%",
      focus2: "50% 70%",
      dishes: [
        { name: "Chicken Biryani", desc: "Fragrant basmati rice layered with juicy chicken, aromatic spices, and rich flavours.", price: "299/-",
          x: 7.5, y: 6.5, align: "right", arrow: true },
        { name: "Gulab Jamun", desc: "Soft, golden milk dumplings soaked in sweet, fragrant sugar syrup.", price: "59/-", priceNote: "(2 pcs.)",
          x: 20, y: 53, align: "right", arrow: true },
        { name: "Ice-cream", desc: "Creamy, delicious ice cream served chilled for a sweet and refreshing treat.", price: "79/-",
          x: 10, bottom: 3, align: "left", arrow: true }
      ]
    },
    {
      type: "page",
      sections: [
        {
          id: "rice-biryani", title: "Rice & Biryani", short: "Rice & Biryani", icon: "rice",
          items: [
            { name: "Kashmiri Pulao", price: "259", diet: "veg" },
            { name: "Peas Pulao", price: "199", diet: "veg" },
            { name: "Veg Pulao", price: "219", diet: "veg" },
            { name: "Jeera Rice", price: "189", diet: "veg" },
            { name: "Steam Rice", price: "149", diet: "veg" },
            { name: "Veg Biryani", price: "239", diet: "veg" },
            { name: "Paneer Biryani", price: "299", diet: "veg" },
            { name: "Chicken Biryani", price: "299", diet: "nonveg", bestseller: true },
            { name: "Matka Biryani with Leg Pieces", price: "359", diet: "nonveg" }
          ]
        },
        {
          id: "dal", title: "Dal", short: "Dal", icon: "dal",
          items: [
            { name: "Yellow Dal Tadka", price: "199", diet: "veg", bestseller: true },
            { name: "Yellow Dal Fry", price: "179", diet: "veg" },
            { name: "Dal Makhani", price: "249", diet: "veg" },
            { name: "Lahsuni Dal Tadka", price: "229", diet: "veg" },
            { name: "Dhabe Wali Dal Tadka Serve in Matka", price: "299", diet: "veg" }
          ]
        },
        {
          id: "dessert", title: "Dessert", short: "Dessert", icon: "dessert", dots: false,
          items: [
            { name: "Hot Gulab Jamun", note: "(2 pcs.)", price: "59", diet: "veg" },
            { name: "Sizzling Brownie", price: "199", diet: "veg" },
            { name: "Vanilla Ice Cream", note: "(2 scoops)", price: "79", diet: "veg" },
            { name: "Butter Scotch Ice Cream", price: "79", diet: "veg" },
            { name: "Chocolate Ice Cream", price: "99", diet: "veg" },
            { name: "Lassi (Sweet / Salted)", price: "119", diet: "veg" }
          ]
        }
      ]
    }
  ]
};
