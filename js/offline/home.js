(()=>{var g={USERS:"glowcart_users",SESSION:"glowcart_session",PRODUCTS:"glowcart_products",GUEST_CART:"glowcart_guest_cart",GUEST_WISHLIST:"glowcart_guest_wishlist",ORDERS:"glowcart_orders",ADMIN_SESSION:"glowcart_admin_session",CARTS_BY_USER:"glowcart_customer_carts",WISHLISTS_BY_USER:"glowcart_customer_wishlists",ADDRESSES_BY_USER:"glowcart_customer_addresses",CONTACT_MESSAGES:"glowcart_contact_messages",NEWSLETTER:"glowcart_newsletter_subscribers",ANNOUNCEMENT_DISMISSED:"glowcart_announcement_dismissed"};function w(e,t=null,a=!1){try{let i=(a?window.sessionStorage:window.localStorage).getItem(e);if(i==null||i==="")return t;let s=JSON.parse(i);return s===null?t:s}catch(r){return console.warn(`[AUVYRA Storage] Could not read key "${e}":`,r),t}}function E(e,t,a=!1){try{return(a?window.sessionStorage:window.localStorage).setItem(e,JSON.stringify(t)),!0}catch(r){return console.error(`[AUVYRA Storage] Could not write key "${e}":`,r),!1}}function K(e){if(!e)return[];let t=w(g.CARTS_BY_USER,{}),a=t&&typeof t=="object"?t[e]:[];return Array.isArray(a)?a:[]}function Y(e,t){if(!e)return!1;let a=w(g.CARTS_BY_USER,{}),r=a&&typeof a=="object"&&!Array.isArray(a)?a:{};return r[e]=Array.isArray(t)?t:[],E(g.CARTS_BY_USER,r)}function J(e){if(!e)return[];let t=w(g.WISHLISTS_BY_USER,{}),a=t&&typeof t=="object"?t[e]:[];return Array.isArray(a)?a:[]}function Q(e,t){if(!e)return!1;let a=w(g.WISHLISTS_BY_USER,{}),r=a&&typeof a=="object"&&!Array.isArray(a)?a:{};return r[e]=Array.isArray(t)?t:[],E(g.WISHLISTS_BY_USER,r)}function Z(){if(typeof document<"u"&&document.body&&document.body.hasAttribute("data-admin-page"))return"../";let e=window.location.pathname||"";return/\/admin(\/([^/]*\.html)?)?$/i.test(e)?"../":"./"}function n(e){let t=e.replace(/^\/+/,"");return`${Z()}${t}`}function L(e){if(!e)return"";if(e.startsWith("data:")||e.startsWith("http"))return e;let t=e.replace(/^\/+/,"");return`${Z()}${t}`}function I(e){return`\u20B9${(Number(e)||0).toLocaleString("en-IN")}`}function T(e,t){return!t||t<=e?0:Math.round((t-e)/t*100)}function l(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function U(e){let t=l(e?.name||"AUVYRA Edition"),a=l((e?.brand||"ATELIER").toUpperCase()),r=l(e?.subcategory||e?.category||"Beauty"),i=e?.variants?.[0]?.hex||"#C5A059",s=e?.svgShape||pe(e?.subcategory||e?.category||""),o="";s==="lipstick"?o=`
      <rect x="165" y="190" width="70" height="165" rx="4" fill="#D4B575" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="174" y="145" width="52" height="50" fill="#E3C98D" stroke="#1C1B1A" stroke-width="1.5"/>
      <path d="M180 145 L180 96 C180 78 220 72 220 98 L220 145 Z" fill="${i}" stroke="#1C1B1A" stroke-width="1.5"/>
    `:s==="serum"?o=`
      <rect x="188" y="88" width="24" height="36" rx="10" fill="#1C1B1A"/>
      <rect x="174" y="120" width="52" height="22" rx="2" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="148" y="142" width="104" height="210" rx="12" fill="#D9A86C" fill-opacity="0.35" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="158" y="182" width="84" height="118" fill="#F9F7F4" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="226" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${a}</text>
      <text x="200" y="248" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${r}</text>
    `:s==="compact"?o=`
      <circle cx="200" cy="228" r="102" fill="#E8E1D5" stroke="#1C1B1A" stroke-width="1.5"/>
      <circle cx="200" cy="228" r="78" fill="${i}" fill-opacity="0.88" stroke="#1C1B1A" stroke-width="1.2"/>
      <circle cx="200" cy="228" r="78" fill="none" stroke="#F9F7F4" stroke-opacity="0.35" stroke-width="4"/>
    `:s==="perfume"?o=`
      <rect x="176" y="92" width="48" height="44" rx="2" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="132" y="136" width="136" height="206" rx="10" fill="#E7D8B5" fill-opacity="0.45" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="148" y="176" width="104" height="104" fill="#F9F7F4" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="222" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#1C1B1A">${a}</text>
      <text x="200" y="244" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">EAU DE PARFUM</text>
    `:s==="jar"?o=`
      <rect x="128" y="182" width="144" height="36" rx="6" fill="#D8C39A" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="122" y="218" width="156" height="122" rx="10" fill="#F9F7F4" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="144" y="246" width="112" height="66" fill="#EFECE6" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="276" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${a}</text>
      <text x="200" y="294" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${r}</text>
    `:s==="palette"?o=`
      <rect x="96" y="152" width="208" height="162" rx="8" fill="#E8E1D5" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="116" y="172" width="48" height="52" rx="3" fill="#D7B49E" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="176" y="172" width="48" height="52" rx="3" fill="#A67458" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="236" y="172" width="48" height="52" rx="3" fill="#7D4E3D" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="116" y="238" width="48" height="52" rx="3" fill="#C5A059" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="176" y="238" width="48" height="52" rx="3" fill="#8D5852" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="236" y="238" width="48" height="52" rx="3" fill="#3D2B27" stroke="#1C1B1A" stroke-width="1"/>
    `:s==="brush"?o=`
      <path d="M180 155 C170 95 230 95 220 155 Z" fill="#8D6E63" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="184" y="155" width="32" height="44" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="189" y="199" width="22" height="158" rx="4" fill="#1C1B1A"/>
    `:o=`
      <rect x="168" y="100" width="64" height="34" rx="4" fill="#1C1B1A"/>
      <rect x="142" y="134" width="116" height="218" rx="10" fill="#F9F7F4" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="156" y="178" width="88" height="114" fill="#EFECE6" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="224" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${a}</text>
      <text x="200" y="246" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${r}</text>
    `;let d=`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F5F2EC"/>
          <stop offset="100%" stop-color="#E7E1D6"/>
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#bg)"/>
      <rect x="52" y="346" width="296" height="22" rx="2" fill="#DED7CA" stroke="#C8C0B1" stroke-width="1"/>
      ${o}
      <text x="200" y="424" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#1C1B1A">${t.slice(0,32)}</text>
      <text x="200" y="446" text-anchor="middle" font-family="sans-serif" font-size="10" letter-spacing="2" fill="#6E6A63">${a}</text>
    </svg>
  `.trim();return`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(d)}`}function pe(e){let t=e.toLowerCase();return t.includes("lipstick")||t.includes("kajal")||t.includes("liner")||t.includes("mascara")?"lipstick":t.includes("serum")||t.includes("oil")||t.includes("elixir")||t.includes("toner")||t.includes("essence")?"serum":t.includes("blush")||t.includes("compact")||t.includes("highlighter")?"compact":t.includes("palette")?"palette":t.includes("perfume")||t.includes("parfum")||t.includes("toilette")||t.includes("mist")?"perfume":t.includes("cream")||t.includes("mask")||t.includes("butter")||t.includes("scrub")||t.includes("moisturizer")?"jar":t.includes("brush")||t.includes("sponge")||t.includes("tool")||t.includes("curler")?"brush":"bottle"}function M(e,t){e&&e.addEventListener("error",()=>{e.dataset.fallbackApplied!=="true"&&(e.dataset.fallbackApplied="true",e.src=U(t))},{once:!0})}var H=[{id:"Makeup",name:"Makeup",description:"Velvet lip colour, weightless complexions, mineral blushes, and precision eye artistry.",image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",subcategories:["Lipstick","Liquid Lipstick","Foundation","Concealer","Mascara","Eyeliner","Kajal","Blush","Highlighter","Eyeshadow Palette","Compact Powder","Primer"]},{id:"Skincare",name:"Skincare",description:"Botanical cleansers, clinical-grade vitamin C serums, ceramides, and daily SPF.",image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",subcategories:["Face Wash","Cleanser","Serum","Moisturizer","Sunscreen","Toner","Face Mask","Eye Cream","Night Cream","Exfoliator"]},{id:"Haircare",name:"Haircare",description:"Cold-pressed botanical elixirs, bond-building cleansers, and restorative hair masks.",image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",subcategories:["Shampoo","Conditioner","Hair Oil","Hair Serum","Hair Mask","Styling Products"]},{id:"Fragrance",name:"Fragrance",description:"Sculpted Eau de Parfum, crisp morning Eau de Toilette, and layered body mists.",image:"/src/assets/images/collection_fragrance_parfum_1797609849046.jpg",subcategories:["Perfume","Eau de Parfum","Eau de Toilette","Body Mist","Deodorant"]},{id:"Bath & Body",name:"Bath & Body",description:"Whipped shea butters, oat milk cleansers, and aromatic sugar scrubs.",image:"/src/assets/images/hero_glowcart_editorial_1797609846415.jpg",subcategories:["Body Wash","Body Lotion","Body Scrub","Hand Cream","Body Butter"]},{id:"Beauty Tools",name:"Beauty Tools",description:"Artisan cruelty-free brushes, velvet blending sponges, and stone sculpting tools.",image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",subcategories:["Makeup Brushes","Beauty Sponges","Eyelash Curler","Facial Tools","Beauty Accessories"]}],ee=[{name:"Aura Cosmetics",origin:"Mumbai Atelier",focus:"Velvet lip pigments and luminous complexion essentials"},{name:"Botanica Labs",origin:"Bengaluru Lab",focus:"Cold-processed clinical skincare with Indian botanicals"},{name:"Aurora Apothecary",origin:"Jaipur Heritage",focus:"Small-batch haircare and aromatic bath formulations"},{name:"Maison Aurae",origin:"Grasse & Delhi",focus:"Fine Eau de Parfum crafted with aged woods and amber"},{name:"Verve Botanics",origin:"Pune Studio",focus:"Mineral cheek colour and breathable daily sunscreens"},{name:"Solstice Atelier",origin:"Kochi Craft",focus:"Hand-assembled vegan brushes and facial rituals"}];var fe=[{id:"GC-MK-001",name:"Velvet Matte Atelier Lipstick",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Lipstick",price:1250,originalPrice:1490,image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",svgShape:"lipstick",description:"Cushiony, high-pigment matte lipstick infused with rosehip seed oil and squalane for six-hour non-drying comfort.",ingredients:"Caprylic Triglyceride, Rosa Canina Seed Oil, Candelilla Wax, Tocopherol, Mineral Pigments.",variants:[{name:"Rosewood Dusk",hex:"#9E4B4B"},{name:"Terracotta Silk",hex:"#B45D47"},{name:"Velvet Crimson",hex:"#8A2431"},{name:"Bare Cashmere",hex:"#BA8576"}],stock:28,tags:["bestseller","trending"],popularity:98,rating:4.8,reviews:[{author:"Ananya R.",rating:5,date:"12 Nov 2026",comment:"Rosewood Dusk sits effortlessly without settling into lip lines."},{author:"Meera K.",rating:5,date:"28 Oct 2026",comment:"The brushed gold case feels substantial and the pigment is one-swipe opaque."}]},{id:"GC-MK-002",name:"Silk Stay Liquid Lipstick",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Liquid Lipstick",price:980,originalPrice:1150,svgShape:"lipstick",description:"Weightless whip-mousse liquid lip colour that dries down to a soft-focus suede finish without cracking.",ingredients:"Isododecane, Dimethicone, Shea Butter Esters, Vitamin E, Iron Oxides.",variants:[{name:"Spiced Fig",hex:"#7D3C45"},{name:"Warm Chai",hex:"#A36655"},{name:"Garnet Muse",hex:"#7A1F2B"}],stock:34,tags:["trending"],popularity:89,rating:4.6,reviews:[{author:"Divya S.",rating:5,date:"03 Nov 2026",comment:"Lasted through dinner cleanly in Spiced Fig."}]},{id:"GC-MK-003",name:"Luminous Skin Veil Foundation",brand:"Verve Botanics",category:"Makeup",subcategory:"Foundation",price:2150,originalPrice:2450,svgShape:"serum",description:"Buildable medium-coverage serum foundation with niacinamide and centella that melts seamlessly into warm and neutral undertones.",ingredients:"Aqua, Niacinamide, Centella Asiatica Extract, Titanium Dioxide, Squalane.",variants:[{name:"110 Ivory Warm",hex:"#E8CFB8"},{name:"220 Sand Golden",hex:"#D4AF8A"},{name:"310 Honey Olive",hex:"#B98D64"},{name:"410 Espresso Rich",hex:"#7F5337"}],stock:22,tags:["bestseller","new"],popularity:94,rating:4.7,reviews:[{author:"Priya N.",rating:5,date:"18 Nov 2026",comment:"220 Sand Golden is a true olive-golden match with zero grey cast."}]},{id:"GC-MK-004",name:"Radiant Lift Creaseless Concealer",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Concealer",price:1120,originalPrice:null,svgShape:"lipstick",description:"Serum-infused under-eye concealer with caffeine and hyaluronic spheres for natural brightening coverage.",ingredients:"Water, Caffeine, Sodium Hyaluronate, Glycerin, Silica.",variants:[{name:"Light Peach 02",hex:"#E5BF9E"},{name:"Medium Neutral 04",hex:"#C79B74"},{name:"Deep Amber 06",hex:"#946240"}],stock:19,tags:["new"],popularity:82,rating:4.5,reviews:[]},{id:"GC-MK-005",name:"Lengthening Botanical Lash Mascara",brand:"Verve Botanics",category:"Makeup",subcategory:"Mascara",price:890,originalPrice:1050,svgShape:"lipstick",description:"Smudge-resistant tubing mascara enriched with castor peptide complex for feathered, lifted lashes.",ingredients:"Aqua, Ricinus Communis Seed Oil, Carnauba Wax, Panthenol, Iron Black.",variants:[{name:"Obsidian Black",hex:"#1C1B1A"},{name:"Espresso Brown",hex:"#4A332B"}],stock:41,tags:["bestseller"],popularity:91,rating:4.7,reviews:[]},{id:"GC-MK-006",name:"Precision Silk Liquid Eyeliner",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Eyeliner",price:750,originalPrice:null,svgShape:"lipstick",description:"Ultra-fine 0.1mm calligraphy brush tip delivering waterproof satin-black definition in one stroke.",ingredients:"Aqua, Styrene Copolymer, Carbon Black, Aloe Barbadensis Leaf Juice.",variants:[{name:"Calligraphy Black",hex:"#171716"},{name:"Bronze Umber",hex:"#5A4132"}],stock:30,tags:["trending"],popularity:85,rating:4.6,reviews:[]},{id:"GC-MK-007",name:"Kohl Velvet Almond Kajal",brand:"Aurora Apothecary",category:"Makeup",subcategory:"Kajal",price:540,originalPrice:650,svgShape:"lipstick",description:"Ophthalmologist-tested intense kohl kajal formulated with sweet almond oil and camphor for sensitive waterlines.",ingredients:"Sweet Almond Oil, Beeswax, Candelilla Cera, Vitamin E, Carbon Pigment.",variants:[{name:"Deepest Kohl",hex:"#151515"},{name:"Slate Indigo",hex:"#2F3D4C"}],stock:45,tags:["bestseller"],popularity:92,rating:4.8,reviews:[{author:"Sneha M.",rating:5,date:"09 Nov 2026",comment:"Stays put on humid Mumbai mornings without stinging."}]},{id:"GC-MK-008",name:"Baked Mineral Silk Blush",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Blush",price:1380,originalPrice:1650,image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",svgShape:"compact",description:"Slow-baked mineral powder blush that imparts a sheer, sunlit flush with zero chalky fallout.",ingredients:"Mica, Simmondsia Chinensis Seed Oil, Squalane, Magnesium Stearate, Carmine-Free Pigments.",variants:[{name:"Rose Terracotta",hex:"#C67B70"},{name:"Petal Flush",hex:"#D98C94"},{name:"Apricot Glow",hex:"#D88D6D"}],stock:17,tags:["bestseller","trending"],popularity:95,rating:4.9,reviews:[{author:"Kavya T.",rating:5,date:"15 Nov 2026",comment:"Rose Terracotta looks like skin from within."}]},{id:"GC-MK-009",name:"Champagne Dew Luminizing Highlighter",brand:"Verve Botanics",category:"Makeup",subcategory:"Highlighter",price:1290,originalPrice:null,svgShape:"compact",description:"Micro-milled pearl balm-powder hybrid creating a glass-skin sheen without visible glitter particles.",ingredients:"Synthetic Fluorphlogopite, Caprylic Triglyceride, Jojoba Esters, Tocopherol.",variants:[{name:"Champagne Gold",hex:"#DFC394"},{name:"Rose Quartz",hex:"#DFB6B0"}],stock:25,tags:["new"],popularity:81,rating:4.6,reviews:[]},{id:"GC-MK-010",name:"Atelier 6-Shade Sculpt Eyeshadow Palette",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Eyeshadow Palette",price:2290,originalPrice:2650,svgShape:"palette",description:"Curated warm neutral mattes and satin bronze shimmers designed for effortless day-to-evening eye looks.",ingredients:"Talc-Free Mica, Silica, Squalane, Boron Nitride, Mineral Iron Oxides.",variants:[{name:"Warm Travertine Edit",hex:"#9A6E56"}],stock:14,tags:["trending","new"],popularity:88,rating:4.8,reviews:[]},{id:"GC-MK-011",name:"Cashmere Veil Pressed Compact Powder",brand:"Verve Botanics",category:"Makeup",subcategory:"Compact Powder",price:1180,originalPrice:1350,svgShape:"compact",description:"Weightless rice-starch blurring compact that controls shine while preserving natural skin luminosity.",ingredients:"Oryza Sativa Starch, Silica, Zinc Stearate, Green Tea Extract.",variants:[{name:"Translucent Ivory",hex:"#EFE0CE"},{name:"Warm Almond",hex:"#D3B08E"}],stock:31,tags:[],popularity:79,rating:4.5,reviews:[]},{id:"GC-MK-012",name:"Satin Grip Hydrating Primer",brand:"Botanica Labs",category:"Makeup",subcategory:"Primer",price:1320,originalPrice:null,svgShape:"bottle",description:"Silicone-free hyaluronic and polyglutamic gripping primer that smooths pores and anchors makeup for 12 hours.",ingredients:"Aqua, Polyglutamic Acid, Glycerin, Hyaluronic Acid, Panthenol.",variants:[{name:"30 ml Dew Finish",hex:"#E6DDD0"}],stock:23,tags:["new"],popularity:84,rating:4.7,reviews:[]},{id:"GC-SK-013",name:"Botanical Amino Gentle Face Wash",brand:"Botanica Labs",category:"Skincare",subcategory:"Face Wash",price:680,originalPrice:790,svgShape:"bottle",description:"pH-balanced oat amino acid gel wash that lifts daily grime and SPF without stripping the moisture barrier.",ingredients:"Aqua, Sodium Cocoyl Glutamate, Avena Sativa Kernel Extract, Panthenol, Betaine.",variants:[{name:"150 ml Pump",hex:"#D8CFC2"}],stock:48,tags:["bestseller"],popularity:93,rating:4.8,reviews:[]},{id:"GC-SK-014",name:"Chamomile Velvet Milk Cleanser",brand:"Aurora Apothecary",category:"Skincare",subcategory:"Cleanser",price:820,originalPrice:null,svgShape:"bottle",description:"Soothing non-foaming cleansing milk enriched with Roman chamomile and ceramide NP for dry or reactive skin.",ingredients:"Aqua, Anthemis Nobilis Flower Water, Ceramide NP, Squalane, Glycerin.",variants:[{name:"120 ml Glass Bottle",hex:"#ECE5DA"}],stock:27,tags:[],popularity:77,rating:4.6,reviews:[]},{id:"GC-SK-015",name:"15% Vitamin C + Kakadu Plum Serum",brand:"Botanica Labs",category:"Skincare",subcategory:"Serum",price:1650,originalPrice:1950,image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",svgShape:"serum",description:"Stabilized L-ascorbic acid, ferulic acid, and Australian kakadu plum to visibly brighten dark spots and boost radiance.",ingredients:"Aqua, 3-O-Ethyl Ascorbic Acid, Terminalia Ferdinandiana Fruit Extract, Ferulic Acid, Tocopherol.",variants:[{name:"30 ml Amber Dropper",hex:"#D9933B"}],stock:36,tags:["bestseller","trending"],popularity:99,rating:4.9,reviews:[{author:"Rhea V.",rating:5,date:"14 Nov 2026",comment:"Zero oxidation after two months and noticeable glow around week three."}]},{id:"GC-SK-016",name:"Ceramide Barrier Daily Moisturizer",brand:"Botanica Labs",category:"Skincare",subcategory:"Moisturizer",price:1190,originalPrice:1390,svgShape:"jar",description:"5-ceramide cloud cream with madecassoside that calms redness and locks in 48-hour hydration.",ingredients:"Aqua, Ceramide EOP, Ceramide NP, Madecassoside, Shea Butter, Cholesterol.",variants:[{name:"50 g Ceramic Jar",hex:"#EAE4DA"}],stock:32,tags:["bestseller"],popularity:90,rating:4.8,reviews:[]},{id:"GC-SK-017",name:"Invisible Silk Fluid Sunscreen SPF 50",brand:"Verve Botanics",category:"Skincare",subcategory:"Sunscreen",price:950,originalPrice:1100,svgShape:"bottle",description:"PA++++ broad-spectrum photostable fluid with zero white cast and a breathable natural-skin finish.",ingredients:"Aqua, Tinosorb S, Uvinul A Plus, Centella Asiatica, Ectoin, Glycerin.",variants:[{name:"50 ml Travel Fluid",hex:"#F3EAD7"}],stock:52,tags:["bestseller","trending"],popularity:97,rating:4.9,reviews:[{author:"Neha P.",rating:5,date:"20 Nov 2026",comment:"No pilling under foundation and truly invisible on medium-deep skin."}]},{id:"GC-SK-018",name:"Kannauj Rose & Niacinamide Essence Toner",brand:"Botanica Labs",category:"Skincare",subcategory:"Toner",price:890,originalPrice:null,image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",svgShape:"serum",description:"Alcohol-free botanical essence toner pairing steam-distilled rose hydrosol with 4% niacinamide.",ingredients:"Rosa Damascena Flower Water, Niacinamide, Aloe Vera Juice, Panthenol.",variants:[{name:"100 ml Frosted Mist",hex:"#DFC79F"}],stock:26,tags:["new"],popularity:83,rating:4.7,reviews:[]},{id:"GC-SK-019",name:"Kaolin & Uji Matcha Detox Face Mask",brand:"Aurora Apothecary",category:"Skincare",subcategory:"Face Mask",price:1080,originalPrice:1280,svgShape:"jar",description:"Whipped French kaolin and antioxidant matcha mask that refines pores without cracking or parching.",ingredients:"Kaolin, Camellia Sinensis Leaf Powder, Bentonite, Squalane, Aloe Vera.",variants:[{name:"75 g Clay Jar",hex:"#88947A"}],stock:15,tags:[],popularity:76,rating:4.5,reviews:[]},{id:"GC-SK-020",name:"Peptide Awakening Eye Cream",brand:"Botanica Labs",category:"Skincare",subcategory:"Eye Cream",price:1350,originalPrice:null,svgShape:"jar",description:"Cooling tri-peptide and green coffee bean eye cream targeting puffiness and fine dehydration lines.",ingredients:"Aqua, Palmitoyl Tripeptide-1, Coffea Arabica Seed Extract, Niacinamide, Shea Butter.",variants:[{name:"15 ml Ceramic Pot",hex:"#E4DDD2"}],stock:20,tags:["new"],popularity:80,rating:4.6,reviews:[]},{id:"GC-SK-021",name:"Sandalwood & Rosehip Restorative Night Cream",brand:"Botanica Labs",category:"Skincare",subcategory:"Night Cream",price:1780,originalPrice:2100,image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",svgShape:"jar",description:"Rich overnight recovery balm with Mysore sandalwood oil, cold-pressed rosehip, and bakuchiol.",ingredients:"Aqua, Rosa Rubiginosa Seed Oil, Bakuchiol, Santalum Album Oil, Ceramide NP.",variants:[{name:"50 g Ceramic Jar",hex:"#DFD6C7"}],stock:18,tags:["trending","new"],popularity:87,rating:4.8,reviews:[]},{id:"GC-SK-022",name:"Gentle 5% PHA Micro-Exfoliator",brand:"Botanica Labs",category:"Skincare",subcategory:"Exfoliator",price:940,originalPrice:1120,svgShape:"serum",description:"Sensitive-skin friendly gluconolactone resurfacing fluid that smooths rough texture overnight.",ingredients:"Aqua, Gluconolactone, Propanediol, Centella Asiatica, Panthenol.",variants:[{name:"50 ml Dropper",hex:"#E5DEC9"}],stock:0,tags:[],popularity:74,rating:4.6,reviews:[]},{id:"GC-HR-023",name:"Rosemary & Cedarwood Botanical Shampoo",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Shampoo",price:990,originalPrice:1190,image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",svgShape:"bottle",description:"Sulfate-free scalp-balancing shampoo steeped with rosemary leaf hydrosol and Himalayan cedarwood.",ingredients:"Aqua, Coco-Glucoside, Rosmarinus Officinalis Oil, Cedrus Deodara Wood Oil, Hydrolyzed Wheat Protein.",variants:[{name:"350 ml Amber Bottle",hex:"#8A572A"}],stock:34,tags:["bestseller"],popularity:91,rating:4.7,reviews:[]},{id:"GC-HR-024",name:"Silk Protein & Hibiscus Repair Conditioner",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Conditioner",price:1020,originalPrice:null,svgShape:"bottle",description:"Silicone-free slip-rich conditioner that detangles instantly and seals split ends.",ingredients:"Aqua, Cetearyl Alcohol, Hibiscus Sabdariffa Extract, Hydrolyzed Silk, Argan Oil.",variants:[{name:"350 ml Amber Bottle",hex:"#E7DDD0"}],stock:29,tags:[],popularity:78,rating:4.6,reviews:[]},{id:"GC-HR-025",name:"Cold-Pressed Bhringraj & Black Sesame Hair Oil",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Hair Oil",price:1150,originalPrice:1350,svgShape:"serum",description:"Traditional slow-infused pre-wash scalp elixir formulated to nourish follicles and restore natural lustre.",ingredients:"Sesamum Indicum Seed Oil, Eclipta Alba Extract, Cocos Nucifera Oil, Rosemary Oil.",variants:[{name:"100 ml Glass Bottle",hex:"#9E7334"}],stock:40,tags:["bestseller","trending"],popularity:89,rating:4.8,reviews:[]},{id:"GC-HR-026",name:"Moroccan Argan & Jojoba Hair Serum",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Hair Serum",price:1290,originalPrice:1490,image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",svgShape:"serum",description:"Featherweight leave-in shine serum that tames frizz and shields strands up to 220\xB0C heat.",ingredients:"Argania Spinosa Kernel Oil, Simmondsia Chinensis Oil, Hemisqualane, Vitamin E.",variants:[{name:"100 ml Frosted Pump",hex:"#DFC697"}],stock:24,tags:["trending"],popularity:86,rating:4.8,reviews:[]},{id:"GC-HR-027",name:"Shea Butter & Avocado Deep Hair Mask",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Hair Mask",price:1340,originalPrice:1580,image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",svgShape:"jar",description:"Intensive weekly conditioning mask with unrefined shea and cold-pressed avocado oil for dry curls and coils.",ingredients:"Aqua, Butyrospermum Parkii Butter, Persea Gratissima Oil, Panthenol, Keratin Amino Acids.",variants:[{name:"200 g Stoneware Jar",hex:"#DDD6CA"}],stock:21,tags:["new"],popularity:82,rating:4.7,reviews:[]},{id:"GC-HR-028",name:"Sea Salt & Aloe Texture Styling Mist",brand:"Verve Botanics",category:"Haircare",subcategory:"Styling Products",price:790,originalPrice:null,svgShape:"bottle",description:"Alcohol-free botanical wave spray adding airy volume and touchable hold without crunch.",ingredients:"Aqua, Maris Sal, Aloe Barbadensis Juice, Glycerin, White Tea Extract.",variants:[{name:"150 ml Fine Mist",hex:"#E3DED3"}],stock:27,tags:[],popularity:73,rating:4.4,reviews:[]},{id:"GC-FR-029",name:"Aurae Amber & White Iris Eau de Parfum",brand:"Maison Aurae",category:"Fragrance",subcategory:"Eau de Parfum",price:4250,originalPrice:4800,image:"/src/assets/images/collection_fragrance_parfum_1797609849046.jpg",svgShape:"perfume",description:"Warm Florentine iris, golden ambergris accord, and velvety sandalwood macerated for 12 weeks.",ingredients:"Alcohol Denat., Parfum (Fragrance), Aqua, Linalool, Limonene, Coumarin.",variants:[{name:"50 ml Flacon",hex:"#D9BC7E"},{name:"100 ml Signature Flacon",hex:"#C5A059"}],stock:16,tags:["bestseller","trending"],popularity:96,rating:4.9,reviews:[{author:"Tara S.",rating:5,date:"19 Nov 2026",comment:"Intimate, warm, and lingers gracefully on cashmere scarves for days."}]},{id:"GC-FR-030",name:"Eclipse Vetiver & Bergamot Perfume",brand:"Maison Aurae",category:"Fragrance",subcategory:"Perfume",price:3890,originalPrice:4400,image:"/src/assets/images/hero_glowcart_editorial_1797609846415.jpg",svgShape:"perfume",description:"Sunlit Calabrian bergamot layered over smoky Haitian vetiver and dry cedarwood.",ingredients:"Alcohol Denat., Parfum, Aqua, Citral, Geraniol, Vetiveria Zizanoides Root Oil.",variants:[{name:"50 ml Travertine Cap",hex:"#D6C28F"}],stock:12,tags:["new"],popularity:88,rating:4.8,reviews:[]},{id:"GC-FR-031",name:"Neroli Morning Eau de Toilette",brand:"Maison Aurae",category:"Fragrance",subcategory:"Eau de Toilette",price:2650,originalPrice:null,svgShape:"perfume",description:"Crisp orange blossom, crushed petitgrain leaf, and clean linen musk crafted for daytime wear.",ingredients:"Alcohol Denat., Parfum, Aqua, Citrus Aurantium Amara Flower Oil.",variants:[{name:"75 ml Clear Flacon",hex:"#EAE0C8"}],stock:22,tags:[],popularity:79,rating:4.6,reviews:[]},{id:"GC-FR-032",name:"Warm Vanilla & White Musk Body Mist & Deo",brand:"Maison Aurae",category:"Fragrance",subcategory:"Body Mist",price:1120,originalPrice:1350,svgShape:"perfume",description:"Layerable botanical body mist paired with a gentle aluminum-free magnesium deodorant.",ingredients:"Aqua, Aloe Hydrosol, Natural Fragrance Blend, Magnesium Hydroxide, Glycerin.",variants:[{name:"150 ml Mist + 50 ml Roll-On",hex:"#DFC7A5"}],stock:35,tags:["trending"],popularity:84,rating:4.5,reviews:[]},{id:"GC-BB-033",name:"Oat Milk & Wild Honey Body Wash",brand:"Aurora Apothecary",category:"Bath & Body",subcategory:"Body Wash",price:780,originalPrice:890,svgShape:"bottle",description:"Creamy soap-free shower gel infused with colloidal oat milk and forest honey.",ingredients:"Aqua, Sodium Lauroyl Sarcosinate, Avena Sativa Flour, Mel (Honey), Glycerin.",variants:[{name:"300 ml Bottle",hex:"#E4D4BA"}],stock:38,tags:[],popularity:80,rating:4.7,reviews:[]},{id:"GC-BB-034",name:"Whipped Shea & Saffron Body Butter",brand:"Aurora Apothecary",category:"Bath & Body",subcategory:"Body Butter",price:1240,originalPrice:1450,svgShape:"jar",description:"Velvety whipped body butter and silk lotion blend enriched with Kashmiri saffron and sweet almond.",ingredients:"Butyrospermum Parkii Butter, Prunus Amygdalus Oil, Crocus Sativus Extract, Tocopherol.",variants:[{name:"200 g Body Butter Jar",hex:"#E7CFA1"}],stock:25,tags:["bestseller"],popularity:87,rating:4.8,reviews:[]},{id:"GC-BB-035",name:"Roasted Espresso Body Scrub & Hand Cream Set",brand:"Solstice Atelier",category:"Bath & Body",subcategory:"Body Scrub",price:1180,originalPrice:1400,svgShape:"jar",description:"Finely ground Arabica coffee & raw cane polish paired with a 15% shea restorative hand cream.",ingredients:"Sucrose, Coffea Arabica Seed Powder, Cocos Nucifera Oil, Shea Butter.",variants:[{name:"200 g Scrub + 50 ml Cream",hex:"#7A5944"}],stock:19,tags:["new"],popularity:75,rating:4.6,reviews:[]},{id:"GC-BB-036",name:"Silk Almond & Neroli Body Lotion",brand:"Aurora Apothecary",category:"Bath & Body",subcategory:"Body Lotion",price:920,originalPrice:1080,svgShape:"bottle",description:"Fast-absorbing daily body lotion formulated with sweet almond milk, neroli water, and ceramide lipids.",ingredients:"Aqua, Prunus Amygdalus Dulcis Oil, Citrus Aurantium Flower Water, Ceramide NP, Glycerin.",variants:[{name:"250 ml Pump Bottle",hex:"#EDE4D3"}],stock:30,tags:["new"],popularity:81,rating:4.7,reviews:[]},{id:"GC-TL-036",name:"Artisan 6-Piece Vegan Brush Collection",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Makeup Brushes",price:2490,originalPrice:2950,image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",svgShape:"brush",description:"Hand-sculpted ultra-soft Taklon bristle brushes with weighted brushed-champagne ferrules and linen roll.",ingredients:"Synthetic Taklon Bristles, Anodized Aluminum Ferrule, FSC Birch Handle.",variants:[{name:"Champagne & Birch Set",hex:"#C5A059"}],stock:14,tags:["bestseller","trending"],popularity:92,rating:4.9,reviews:[]},{id:"GC-TL-037",name:"Velvet Microfiber Beauty Sponge Duo",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Beauty Sponges",price:690,originalPrice:820,svgShape:"compact",description:"Latex-free dual-density complexion sponges that expand with water for zero-streak foundation blending.",ingredients:"Hydrophilic Polyurethane Foam (Latex-Free).",variants:[{name:"Warm Sand & Terracotta Duo",hex:"#C8A592"}],stock:44,tags:[],popularity:83,rating:4.7,reviews:[]},{id:"GC-TL-038",name:"Precision Eyelash Curler & Quartz Facial Tool",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Facial Tools",price:1450,originalPrice:1700,svgShape:"brush",description:"Ergonomic pinch-free stainless eyelash curler paired with a hand-carved rose quartz lymphatic gua sha.",ingredients:"Brushed Stainless Steel, Medical Silicone Pad, Natural Rose Quartz.",variants:[{name:"Rose Quartz + Brushed Steel",hex:"#DFB6B2"}],stock:18,tags:["new"],popularity:79,rating:4.6,reviews:[]},{id:"GC-TL-039",name:"Woven Linen Vanity Pouch & Beauty Accessories",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Beauty Accessories",price:880,originalPrice:null,svgShape:"compact",description:"Structured raw linen travel pouch with brass zip pull and reusable organic cotton cleansing pads.",ingredients:"100% Unbleached Belgian Linen, Organic Cotton Flannel, Brushed Brass Hardware.",variants:[{name:"Warm Travertine Linen",hex:"#DDD6C9"}],stock:26,tags:[],popularity:76,rating:4.7,reviews:[]}];function X(e){return e.map(t=>{let a=U(t);return{...t,image:t.image||a,gallery:t.image?[t.image,a]:[a]}})}function R(){let e=w(g.PRODUCTS,null);if(Array.isArray(e)&&e.length>0)return X(e);let t=X(fe);return E(g.PRODUCTS,t),t}function P(e){return e&&R().find(a=>a.id===e)||null}function re(){let e=w(g.SESSION,null,!0)||w(g.SESSION,null,!1);return e&&e.customerId?e.customerId:null}function ye(){window.dispatchEvent(new CustomEvent("glowcart:cart-updated"))}function ae(){let e=re();if(e)return K(e);let t=w(g.GUEST_CART,[]);return Array.isArray(t)?t:[]}function ve(e){let t=re();t?Y(t,e):E(g.GUEST_CART,e),ye()}function N(e,t=1,a=null){let r=P(e);if(!r)return{ok:!1,message:"Product could not be found."};if(r.stock<=0)return{ok:!1,message:"This item is currently out of stock."};let i=a||(r.variants&&r.variants[0]?r.variants[0].name:"Standard"),s=Math.max(1,parseInt(t,10)||1),o=[...ae()],d=o.findIndex(p=>p.productId===e&&p.variant===i);if(d>=0){let p=o[d].quantity+s;if(p>r.stock)return{ok:!1,message:`Only ${r.stock} unit(s) available in stock for ${r.name}.`};o[d]={...o[d],quantity:p}}else{if(s>r.stock)return{ok:!1,message:`Only ${r.stock} unit(s) available in stock for ${r.name}.`};o.push({productId:e,variant:i,quantity:s,addedAt:new Date().toISOString()})}return ve(o),{ok:!0,message:`${r.name} added to your bag.`,cart:o}}function q(){return we().reduce((e,t)=>e+(Number(t.quantity)||0),0)}function we(){let e=ae(),t=[];for(let a of e){let r=P(a.productId);if(!r)continue;let i=Math.min(Math.max(1,a.quantity),Math.max(1,r.stock));t.push({...a,quantity:i,product:r,lineTotal:r.price*i,lineOriginalTotal:(r.originalPrice||r.price)*i,inStock:r.stock>=a.quantity&&r.stock>0})}return t}function ie(){let e=w(g.SESSION,null,!0)||w(g.SESSION,null,!1);return e&&e.customerId?e.customerId:null}function be(){window.dispatchEvent(new CustomEvent("glowcart:wishlist-updated"))}function W(){let e=ie();if(e)return J(e);let t=w(g.GUEST_WISHLIST,[]);return Array.isArray(t)?t:[]}function Se(e){let t=ie();t?Q(t,e):E(g.GUEST_WISHLIST,e),be()}function ne(e){return W().includes(e)}function se(e){let t=P(e);if(!t)return{ok:!1,added:!1,message:"Product not found."};let a=[...W()],r=a.indexOf(e),i=!1;return r>=0?a.splice(r,1):(a.push(e),i=!0),Se(a),{ok:!0,added:i,message:i?`${t.name} saved to your wishlist.`:`${t.name} removed from your wishlist.`}}function V(){return W().filter(e=>!!P(e)).length}function Ae(){let e=w(g.USERS,[]);return Array.isArray(e)?e:[]}function Ce(){return w(g.SESSION,null,!0)||w(g.SESSION,null,!1)}function O(){let e=Ce();if(!e||!e.customerId)return null;let a=Ae().find(r=>r.customerId===e.customerId);return a?ke(a):null}function ke(e){if(!e)return null;let{passwordHash:t,...a}=e;return a}function xe(){let e=document.getElementById("gc-toast-region");return e||(e=document.createElement("div"),e.id="gc-toast-region",e.className="toast-region",e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),document.body.appendChild(e)),e}function D(e,t="default",a=3400){let r=xe(),i=document.createElement("div");i.className=`toast ${t==="error"?"toast-error":""}`,i.setAttribute("role","status");let s=document.createElement("span");s.textContent=e;let o=document.createElement("button");o.type="button",o.className="toast-close",o.setAttribute("aria-label","Dismiss notification"),o.textContent="\xD7",o.addEventListener("click",()=>i.remove()),i.appendChild(s),i.appendChild(o),r.appendChild(i),window.setTimeout(()=>{i.parentNode&&i.remove()},a)}function le(e=""){let t=document.getElementById("site-header-mount");if(!t)return;let a=O(),r=q(),i=V(),s=a?n("account.html"):n("login.html"),o=a?a.fullName.split(" ")[0]:"Account",d=w(g.ANNOUNCEMENT_DISMISSED,!1,!0),p=[{key:"home",label:"Home",href:n("index.html")},{key:"shop",label:"Shop",href:n("products.html")},{key:"categories",label:"Categories",href:n("categories.html")},{key:"brands",label:"Brands",href:n("brands.html")},{key:"offers",label:"Offers",href:n("offers.html")}],A=d?"":`
      <div class="announcement-bar" id="gc-announcement">
        <span>Free shipping above \u20B9999 \xB7 Code <strong>GLOW15</strong> for 15% off orders \u20B91,200+ <a href="${n("offers.html")}">View Offers</a></span>
        <button type="button" class="announcement-close" id="gc-announcement-close" aria-label="Dismiss announcement">\xD7</button>
      </div>
    `;t.innerHTML=`
    ${A}
    <header class="site-header">
      <div class="container header-inner">
        <div class="header-left">
          <button type="button" class="mobile-menu-toggle" id="gc-mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <a href="${n("index.html")}" class="brand-wordmark">AUVYRA</a>
        </div>

        <nav class="desktop-nav" aria-label="Primary navigation">
          ${p.map(m=>`<a href="${m.href}" class="nav-link ${e===m.key?"is-active":""}">${m.label}</a>`).join("")}
        </nav>

        <div class="header-actions">
          <div class="header-search-wrap" id="gc-header-search-wrap">
            <form class="header-search-form" id="gc-header-search-form" action="${n("search.html")}" method="get" role="search">
              <label for="gc-header-search-input" class="sr-only">Search products and brands</label>
              <input
                type="search"
                id="gc-header-search-input"
                name="q"
                class="header-search-input"
                placeholder="Search serum, lipstick, brand..."
                autocomplete="off"
              />
              <button type="submit" class="header-search-btn" aria-label="Search">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </button>
            </form>
            <div class="search-suggestions" id="gc-search-suggestions" role="listbox" aria-label="Search suggestions"></div>
          </div>

          <a href="${s}" class="icon-action" id="gc-header-account-link" aria-label="Customer account">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span class="icon-label" id="gc-header-account-label">${l(o)}</span>
          </a>

          <a href="${n("wishlist.html")}" class="icon-action" aria-label="Wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span class="icon-label">Wishlist</span>
            <span class="icon-count" id="gc-wishlist-count">${i}</span>
          </a>

          <a href="${n("cart.html")}" class="icon-action" aria-label="Shopping Bag">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span class="icon-label">Bag</span>
            <span class="icon-count" id="gc-cart-count">${r}</span>
          </a>
        </div>
      </div>
    </header>

    <div class="mobile-search-bar" aria-label="Mobile quick search">
      <div class="container">
        <div class="mobile-search-wrap" id="gc-mobile-bar-search-wrap">
          <form class="header-search-form" action="${n("search.html")}" method="get" role="search">
            <label for="gc-mobile-bar-search-input" class="sr-only">Search AUVYRA beauty catalog</label>
            <input
              type="search"
              id="gc-mobile-bar-search-input"
              name="q"
              class="header-search-input"
              placeholder="Search lipsticks, serums, sunscreen..."
              autocomplete="off"
            />
            <button type="submit" class="header-search-btn" aria-label="Search">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            </button>
          </form>
          <div class="search-suggestions" id="gc-mobile-bar-search-suggestions" role="listbox" aria-label="Mobile search suggestions"></div>
        </div>
      </div>
    </div>

    <div class="mobile-drawer" id="gc-mobile-drawer" aria-hidden="true">
      <div class="mobile-drawer-backdrop" id="gc-drawer-backdrop"></div>
      <div class="mobile-drawer-panel" role="dialog" aria-label="Mobile menu">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <a href="${n("index.html")}" class="brand-wordmark">AUVYRA</a>
          <button type="button" class="btn btn-sm btn-subtle" id="gc-drawer-close" aria-label="Close menu">Close</button>
        </div>
        <form action="${n("search.html")}" method="get" class="header-search-form">
          <label for="gc-mobile-search-input" class="sr-only">Search catalog</label>
          <input type="search" id="gc-mobile-search-input" name="q" class="header-search-input" placeholder="Search products..." />
          <button type="submit" class="header-search-btn" aria-label="Search">Go</button>
        </form>
        <nav class="mobile-drawer-links" aria-label="Mobile primary navigation">
          <a href="${n("index.html")}">Home</a>
          <a href="${n("products.html")}">Shop All Products</a>
          <a href="${n("categories.html")}">Categories</a>
          <a href="${n("brands.html")}">Brands</a>
          <a href="${n("offers.html")}">Special Offers</a>
          <a href="${n("beauty-studio.html")}">Virtual Beauty Studio</a>
          <a href="${n("visual-search.html")}">Visual Search Demo</a>
          <a href="${s}">${a?"My Account":"Sign In / Register"}</a>
          <a href="${n("wishlist.html")}">Wishlist (${i})</a>
          <a href="${n("cart.html")}">Shopping Bag (${r})</a>
        </nav>
      </div>
    </div>

    <nav class="mobile-bottom-nav" aria-label="Mobile quick navigation">
      <a href="${n("index.html")}" class="mobile-bottom-link ${e==="home"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
        <span>Home</span>
      </a>
      <a href="${n("categories.html")}" class="mobile-bottom-link ${e==="categories"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
        <span>Categories</span>
      </a>
      <a href="${n("search.html")}" class="mobile-bottom-link ${e==="search"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <span>Search</span>
      </a>
      <a href="${n("wishlist.html")}" class="mobile-bottom-link ${e==="wishlist"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        <span>Wishlist</span>
      </a>
      <a href="${s}" class="mobile-bottom-link ${e==="account"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>Account</span>
      </a>
    </nav>
  `;let b=new URLSearchParams(window.location.search);if(b.get("loggedOut")==="1"){D("You have signed out cleanly. Your saved profile and bag remain safe."),b.delete("loggedOut");let m=b.toString(),v=`${window.location.pathname}${m?`?${m}`:""}`;window.history.replaceState({},"",v)}let f=document.getElementById("gc-announcement-close");f&&f.addEventListener("click",()=>{E(g.ANNOUNCEMENT_DISMISSED,!0,!0);let m=document.getElementById("gc-announcement");m&&m.remove()});let u=document.getElementById("gc-mobile-drawer"),c=document.getElementById("gc-mobile-menu-btn"),h=document.getElementById("gc-drawer-close"),S=document.getElementById("gc-drawer-backdrop"),C=m=>{u&&(u.classList.toggle("is-open",m),u.setAttribute("aria-hidden",String(!m)),c&&c.setAttribute("aria-expanded",String(m)))};c&&c.addEventListener("click",()=>C(!0)),h&&h.addEventListener("click",()=>C(!1)),S&&S.addEventListener("click",()=>C(!1)),oe("gc-header-search-input","gc-search-suggestions","gc-header-search-wrap"),oe("gc-mobile-bar-search-input","gc-mobile-bar-search-suggestions","gc-mobile-bar-search-wrap");let k=m=>{m&&(m.classList.remove("is-popping"),m.offsetWidth,m.classList.add("is-popping"))},y=m=>{let v=document.getElementById("gc-cart-count"),x=document.getElementById("gc-wishlist-count"),_=document.getElementById("gc-header-account-link"),F=document.getElementById("gc-header-account-label");v&&(v.textContent=String(q()),m?.type==="glowcart:cart-updated"&&k(v)),x&&(x.textContent=String(V()),m?.type==="glowcart:wishlist-updated"&&k(x));let G=O();_&&(_.href=G?n("account.html"):n("login.html")),F&&(F.textContent=G?G.fullName.split(" ")[0]:"Account")};window.addEventListener("glowcart:cart-updated",y),window.addEventListener("glowcart:wishlist-updated",y),window.addEventListener("glowcart:auth-updated",y)}function oe(e,t,a){let r=document.getElementById(e),i=document.getElementById(t),s=document.getElementById(a);if(!r||!i||!s)return;let o=d=>{let p=d.trim().toLowerCase();if(p.length<1){i.classList.remove("is-open"),i.innerHTML="";return}let b=R().filter(u=>u.name.toLowerCase().includes(p)||u.brand.toLowerCase().includes(p)||u.category.toLowerCase().includes(p)||u.subcategory.toLowerCase().includes(p)).slice(0,6);if(b.length===0){i.innerHTML='<div class="suggestion-item"><span class="muted">No instant matches \u2014 press Enter to search catalog</span></div>',i.classList.add("is-open");return}i.innerHTML="",b.forEach(u=>{let c=document.createElement("a");c.className="suggestion-item",c.href=`${n("product-details.html")}?id=${encodeURIComponent(u.id)}`;let h=document.createElement("img");h.className="suggestion-thumb",h.src=L(u.image),h.alt=u.name,h.loading="lazy",h.referrerPolicy="no-referrer",M(h,u);let S=document.createElement("div");S.className="suggestion-meta",S.innerHTML=`
        <div class="suggestion-name">${l(u.name)}</div>
        <div class="suggestion-sub">${l(u.brand)} \xB7 ${I(u.price)}</div>
      `,c.appendChild(h),c.appendChild(S),i.appendChild(c)});let f=document.createElement("a");f.className="suggestion-item",f.href=`${n("search.html")}?q=${encodeURIComponent(d.trim())}`,f.innerHTML=`<strong style="font-size:0.8125rem;">View all results for "${l(d.trim())}" \u2192</strong>`,i.appendChild(f),i.classList.add("is-open")};r.addEventListener("input",d=>o(d.target.value)),r.addEventListener("focus",d=>{d.target.value.trim()&&o(d.target.value)}),document.addEventListener("click",d=>{s.contains(d.target)||i.classList.remove("is-open")})}function ce(e){let t=String(e||"").trim();return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)}function de(){let e=document.getElementById("site-footer-mount");if(!e)return;let a=O()?n("account.html"):n("login.html");e.innerHTML=`
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="${n("index.html")}" class="footer-brand">AUVYRA</a>
            <p class="muted" style="font-size:0.875rem;">
              Curated skincare, quiet-luxury cosmetics, botanical haircare, and fine fragrance crafted for modern daily rituals.
            </p>
            <p class="muted" style="font-size:0.78rem;margin-top:0.75rem;">
              Interactive Experience: <a href="${n("beauty-studio.html")}" style="text-decoration:underline;">Virtual Beauty Studio</a> \xB7
              <a href="${n("visual-search.html")}" style="text-decoration:underline;">Visual Search Demo</a>
            </p>
          </div>

          <div>
            <h2 class="footer-col-title">Shop</h2>
            <ul class="footer-links">
              <li><a href="${n("products.html")}">Products</a></li>
              <li><a href="${n("categories.html")}">Categories</a></li>
              <li><a href="${n("brands.html")}">Brands</a></li>
              <li><a href="${n("offers.html")}">Offers</a></li>
              <li><a href="${n("search.html")}">Search</a></li>
            </ul>
          </div>

          <div>
            <h2 class="footer-col-title">Customer Care</h2>
            <ul class="footer-links">
              <li><a href="${a}">My Account</a></li>
              <li><a href="${n("orders.html")}">My Orders</a></li>
              <li><a href="${n("wishlist.html")}">Wishlist</a></li>
              <li><a href="${n("cart.html")}">Shopping Bag</a></li>
              <li><a href="${n("admin/index.html")}">Admin Demo</a></li>
            </ul>
          </div>

          <div>
            <h2 class="footer-col-title">House & Policies</h2>
            <ul class="footer-links">
              <li><a href="${n("about.html")}">About Us</a></li>
              <li><a href="${n("contact.html")}">Contact Us</a></li>
              <li><a href="${n("privacy-policy.html")}">Privacy Policy</a></li>
              <li><a href="${n("terms.html")}">Terms and Conditions</a></li>
              <li><a href="${n("return-policy.html")}">Return Policy</a></li>
            </ul>
          </div>

          <div>
            <h2 class="footer-col-title">Atelier Notes</h2>
            <p class="muted" style="font-size:0.8125rem;margin-bottom:0.5rem;">
              Receive seasonal formulation releases and private member offers (local browser demo).
            </p>
            <form class="footer-newsletter-form" id="gc-footer-newsletter" novalidate>
              <label for="gc-newsletter-email" class="sr-only">Email address</label>
              <input
                type="email"
                id="gc-newsletter-email"
                class="form-control"
                placeholder="you@example.com"
                required
              />
              <button type="submit" class="btn btn-primary btn-sm">Join</button>
            </form>
            <div id="gc-newsletter-feedback" class="muted" style="font-size:0.78rem;margin-top:0.5rem;"></div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>\xA9 2026 AUVYRA Beauty Atelier. Browser-only interactive storefront demonstration.</span>
          <span>Free shipping above \u20B9999 \xB7 Cruelty-free formulations</span>
        </div>
      </div>
    </footer>
  `;let r=document.getElementById("gc-footer-newsletter"),i=document.getElementById("gc-newsletter-email"),s=document.getElementById("gc-newsletter-feedback");r&&i&&r.addEventListener("submit",o=>{o.preventDefault();let d=i.value.trim().toLowerCase();if(!ce(d)){s&&(s.textContent="Please enter a valid email address.");return}let p=w(g.NEWSLETTER,[]),A=Array.isArray(p)?p:[];if(A.includes(d)){s&&(s.textContent="This email is already subscribed in this browser demo."),D("Already subscribed to Atelier Notes.");return}A.push(d),E(g.NEWSLETTER,A),i.value="",s&&(s.textContent="Subscribed in local browser demo. Welcome code: GLOW15."),D("Subscribed to AUVYRA Atelier Notes.")})}function z(e,t={}){let{showBuyNow:a=!1,badgeOverride:r=""}=t,i=document.createElement("article");i.className="product-card",i.dataset.productId=e.id;let s=`${n("product-details.html")}?id=${encodeURIComponent(e.id)}`,o=`${n("products.html")}?brand=${encodeURIComponent(e.brand)}`,d=T(e.price,e.originalPrice),p=ne(e.id),A=e.stock<=0,b=Array.isArray(e.reviews)?e.reviews.length:0,f=(e.variants||[]).slice(0,4).map(v=>`<span class="swatch-dot" style="background-color:${l(v.hex||"#C5A059")}" title="${l(v.name)}"></span>`).join(""),u="",c="neutral";A?(u="Sold Out",c="muted"):r?(u=r,c=r==="SALE"?"accent":"dark"):e.tags&&e.tags.includes("bestseller")?(u="Bestseller",c="dark"):e.tags&&e.tags.includes("new")?(u="New",c="accent"):d>=15&&(u=`${d}% Off`,c="accent");let h=e.rating?e.rating.toFixed(1):"4.6",S=b>0?`(${b})`:"Verified";i.innerHTML=`
    <div class="product-card-media">
      <a href="${s}" class="product-card-media-link" aria-label="${l(e.name)}">
        <img
          src="${L(e.image)}"
          alt="${l(e.name)} by ${l(e.brand)}"
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
        />
      </a>
      ${u?`<span class="product-card-badge badge-${c}">${l(u)}</span>`:""}
      <button
        type="button"
        class="product-card-wish ${p?"is-active":""}"
        aria-label="${p?"Remove from wishlist":"Add to wishlist"}"
        aria-pressed="${p}"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="${p?"currentColor":"none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </div>

    <div class="product-card-body">
      <div class="product-card-meta">
        <a href="${o}" class="product-card-brand">${l(e.brand)}</a>
        <span class="product-card-category">${l(e.subcategory||e.category)}</span>
      </div>

      <a href="${s}" class="product-card-title">${l(e.name)}</a>

      <div class="product-card-rating" aria-label="Rated ${h} out of 5">
        <span class="rating-star" aria-hidden="true">\u2605</span>
        <span class="rating-score">${h}</span>
        <span class="rating-reviews">${l(S)}</span>
      </div>

      ${e.variants&&e.variants.length>0?`<div class="product-swatches" aria-label="Available variants">${f}</div>`:""}

      <div class="product-card-pricing">
        <span class="price-current">${I(e.price)}</span>
        ${e.originalPrice&&e.originalPrice>e.price?`<span class="price-original">${I(e.originalPrice)}</span>`:""}
        ${d>0?`<span class="price-discount">(${d}% off)</span>`:""}
      </div>

      <div class="product-card-actions">
        <button type="button" class="btn btn-primary btn-sm gc-add-cart-btn" ${A?"disabled":""}>
          ${A?"Out of Stock":"Add to Cart"}
        </button>
        ${a&&!A?'<button type="button" class="btn btn-subtle btn-sm gc-buy-now-btn">Buy Now</button>':`<a href="${s}" class="btn btn-subtle btn-sm product-card-view-link">View</a>`}
      </div>
    </div>
  `;let C=i.querySelector("img");M(C,e);let k=i.querySelector(".product-card-wish");k&&k.addEventListener("click",()=>{let v=se(e.id);if(v.ok){k.classList.toggle("is-active",v.added),k.setAttribute("aria-pressed",String(v.added)),k.setAttribute("aria-label",v.added?"Remove from wishlist":"Add to wishlist"),k.classList.remove("is-popping"),k.offsetWidth,k.classList.add("is-popping");let x=k.querySelector("svg");x&&x.setAttribute("fill",v.added?"currentColor":"none"),D(v.message)}});let y=i.querySelector(".gc-add-cart-btn");y&&!A&&y.addEventListener("click",()=>{let v=e.variants&&e.variants[0]?e.variants[0].name:null,x=N(e.id,1,v);D(x.message,x.ok?"default":"error"),x.ok&&(y.classList.add("is-added"),y.textContent="Added \u2713",window.setTimeout(()=>{document.body.contains(y)&&(y.classList.remove("is-added"),y.textContent="Add to Cart")},1100))});let m=i.querySelector(".gc-buy-now-btn");return m&&!A&&m.addEventListener("click",()=>{let v=e.variants&&e.variants[0]?e.variants[0].name:null,x=N(e.id,1,v);if(!x.ok){D(x.message,"error");return}window.location.href=n("checkout.html")}),i}function ue(e,t,a="No products found.",r={}){if(!e)return;if(e.innerHTML="",!t||t.length===0){e.innerHTML=`
      <div class="empty-state" style="grid-column:1 / -1;">
        <h2>No matching products</h2>
        <p>${l(a)}</p>
        <a href="${n("products.html")}" class="btn btn-primary">Browse All Products</a>
      </div>
    `;return}let i=document.createDocumentFragment();t.forEach(s=>{i.appendChild(z(s,r))}),e.appendChild(i)}var me=0;function $(e,t={}){if(!e)return;let{eyebrow:a="",title:r="Featured Collection",description:i="",viewAllHref:s="products.html",viewAllLabel:o="View All",products:d=[],emptyMessage:p="No products available in this collection right now.",cardOptions:A={}}=t;me+=1;let b=`gc-carousel-track-${me}`;if(!d||d.length===0){e.innerHTML=`
      <div class="section-header">
        <div>
          ${a?`<span class="eyebrow">${l(a)}</span>`:""}
          <h2>${l(r)}</h2>
          ${i?`<p class="carousel-subtitle">${l(i)}</p>`:""}
        </div>
        <a href="${n(s)}" class="section-header-link">${l(o)}</a>
      </div>
      <div class="empty-state">
        <p>${l(p)}</p>
      </div>
    `;return}e.innerHTML=`
    <div class="section-header carousel-section-header">
      <div class="carousel-heading-group">
        ${a?`<span class="eyebrow">${l(a)}</span>`:""}
        <h2>${l(r)}</h2>
        ${i?`<p class="carousel-subtitle">${l(i)}</p>`:""}
      </div>
      <div class="carousel-header-actions">
        <div class="carousel-nav-group" aria-label="${l(r)} slider controls">
          <button type="button" class="carousel-arrow-btn gc-prev-btn" aria-label="Previous ${l(r)}" aria-controls="${b}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="15 18 9 12 15 6"/></svg>
          </button>
          <button type="button" class="carousel-arrow-btn gc-next-btn" aria-label="Next ${l(r)}" aria-controls="${b}">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>
        <a href="${n(s)}" class="section-header-link">${l(o)}</a>
      </div>
    </div>

    <div class="gc-carousel-viewport">
      <div
        class="gc-carousel-track"
        id="${b}"
        tabindex="0"
        role="region"
        aria-roledescription="carousel"
        aria-label="${l(r)}"
      ></div>
    </div>
  `;let f=e.querySelector(".gc-carousel-track"),u=e.querySelector(".gc-prev-btn"),c=e.querySelector(".gc-next-btn");if(!f)return;let h=document.createDocumentFragment();d.forEach(y=>{let m=z(y,A);m.classList.add("gc-carousel-item"),h.appendChild(m)}),f.appendChild(h);let S=()=>{if(!u||!c)return;let y=Math.max(0,f.scrollWidth-f.clientWidth);u.disabled=f.scrollLeft<=4,c.disabled=f.scrollLeft>=y-4},C=y=>{let m=f.querySelector(".gc-carousel-item"),v=m?m.getBoundingClientRect().width+16:260,x=Math.max(1,Math.floor(f.clientWidth/v)),_=v*Math.max(1,x-(x>2?1:0)),F=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;f.scrollBy({left:y*_,behavior:F?"auto":"smooth"})};u?.addEventListener("click",()=>C(-1)),c?.addEventListener("click",()=>C(1)),f.addEventListener("keydown",y=>{y.key==="ArrowRight"?(y.preventDefault(),C(1)):y.key==="ArrowLeft"&&(y.preventDefault(),C(-1))});let k=!1;f.addEventListener("scroll",()=>{k||(k=!0,window.requestAnimationFrame(()=>{S(),k=!1}))},{passive:!0}),window.addEventListener("resize",S,{passive:!0}),window.requestAnimationFrame(S)}le("home");de();var B=R();Te();var j=document.getElementById("home-category-grid");j&&(j.innerHTML=H.map(e=>{let t=B.filter(a=>a.category===e.id).length;return`
      <a href="${n(`products.html?category=${encodeURIComponent(e.id)}`)}" class="category-card">
        <div class="category-card-img">
          <img src="${L(e.image)}" alt="${l(e.name)} collection" loading="lazy" decoding="async" referrerpolicy="no-referrer" />
        </div>
        <div class="category-card-body">
          <div class="category-card-title">${l(e.name)}</div>
          <div class="category-card-count">${t} curated essentials</div>
        </div>
      </a>
    `}).join(""),j.querySelectorAll("img").forEach((e,t)=>{M(e,{name:H[t]?.name,brand:"AUVYRA",category:H[t]?.id})}));var Ee=B.filter(e=>e.tags&&e.tags.includes("trending")).sort((e,t)=>(t.popularity||0)-(e.popularity||0)).slice(0,10);$(document.getElementById("home-trending-carousel"),{eyebrow:"Most Explored",title:"Trending Products",description:"Editor-tested formulations gaining momentum this season.",viewAllHref:"products.html?tag=trending",viewAllLabel:"View All Trending",products:Ee});var Be=B.filter(e=>e.tags&&e.tags.includes("bestseller")).sort((e,t)=>(t.popularity||0)-(e.popularity||0)).slice(0,10);$(document.getElementById("home-bestsellers-carousel"),{eyebrow:"Customer Favourites",title:"Best Sellers",description:"Highly rated signature essentials loved across skin tones and routines.",viewAllHref:"products.html?tag=bestseller",viewAllLabel:"View All Bestsellers",products:Be,cardOptions:{badgeOverride:"Bestseller"}});var De=B.filter(e=>e.tags&&e.tags.includes("new")).slice(0,10);$(document.getElementById("home-new-arrivals-carousel"),{eyebrow:"Fresh Releases",title:"New Arrivals",description:"Recently bottled lip tints, calming barriers, and cold-pressed rituals.",viewAllHref:"products.html?tag=new",viewAllLabel:"View All New Arrivals",products:De,cardOptions:{badgeOverride:"New"}});var $e=B.filter(e=>e.originalPrice&&e.originalPrice>e.price).sort((e,t)=>T(t.price,t.originalPrice)-T(e.price,e.originalPrice)).slice(0,10);$(document.getElementById("home-deals-carousel"),{eyebrow:"Limited Seasonal Offers",title:"Today's Best Deals",description:"Special pricing on studio lipsticks, clinical serums, and gift-ready sets.",viewAllHref:"offers.html",viewAllLabel:"View All Deals",products:$e,cardOptions:{badgeOverride:"SALE"}});var Le=B.filter(e=>e.category==="Makeup").slice(0,10);$(document.getElementById("home-makeup-carousel"),{eyebrow:"Colour & Complexion",title:"Makeup Collection",description:"Lipstick, serum foundation, concealer, mascara, eyeliner, blush, and eyeshadow.",viewAllHref:"products.html?category=Makeup",viewAllLabel:"View All Makeup",products:Le});var Me=B.filter(e=>e.category==="Skincare").slice(0,10);$(document.getElementById("home-skincare-carousel"),{eyebrow:"Barrier & Radiance",title:"Skincare Collection",description:"Gentle face washes, stabilized serums, ceramide moisturizers, SPF, toners, and masks.",viewAllHref:"products.html?category=Skincare",viewAllLabel:"View All Skincare",products:Me});var Pe=B.filter(e=>e.category==="Haircare");$(document.getElementById("home-haircare-carousel"),{eyebrow:"Scalp & Strand Rituals",title:"Haircare Collection",description:"Sulfate-free shampoos, conditioners, cold-pressed oils, serums, and repair masks.",viewAllHref:"products.html?category=Haircare",viewAllLabel:"View All Haircare",products:Pe});var ge=new Set(B.filter(e=>["Fragrance","Bath & Body","Beauty Tools"].includes(e.category)).map(e=>e.id)),Ie=[...B.filter(e=>ge.has(e.id)),...B.filter(e=>!ge.has(e.id)).sort((e,t)=>(t.rating||0)-(e.rating||0))].slice(0,10);ue(document.getElementById("home-recommended-grid"),Ie);var he=document.getElementById("home-brands-grid");he&&(he.innerHTML=ee.map(e=>{let t=B.filter(r=>r.brand===e.name).length,a=e.name.split(" ").map(r=>r[0]).join("").slice(0,2).toUpperCase();return`
      <a href="${n(`products.html?brand=${encodeURIComponent(e.name)}`)}" class="brand-card">
        <div>
          <div class="brand-card-top">
            <span class="brand-monogram" aria-hidden="true">${l(a)}</span>
            <span class="eyebrow" style="margin:0;">${l(e.origin)}</span>
          </div>
          <h3 style="margin-bottom:0.4rem;">${l(e.name)}</h3>
          <p class="muted" style="font-size:0.875rem;margin:0;">${l(e.focus)}</p>
        </div>
        <span class="brand-card-cta">Explore ${t} products \u2192</span>
      </a>
    `}).join(""));Re();function Te(){let e=document.getElementById("home-hero-slider"),t=e?Array.from(e.querySelectorAll(".hero-slide")):[],a=e?Array.from(e.querySelectorAll(".hero-dot")):[],r=document.getElementById("hero-prev-btn"),i=document.getElementById("hero-next-btn");if(!e||t.length<=1)return;let s=0,o=null,d=0,p=0,A=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;function b(c){s=(c+t.length)%t.length,t.forEach((h,S)=>{let C=S===s;h.classList.toggle("is-active",C),h.setAttribute("aria-hidden",String(!C))}),a.forEach((h,S)=>{let C=S===s;h.classList.toggle("is-active",C),h.setAttribute("aria-selected",String(C))})}function f(){A||o||(o=window.setInterval(()=>b(s+1),5800))}function u(){o&&(window.clearInterval(o),o=null)}r?.addEventListener("click",()=>{u(),b(s-1)}),i?.addEventListener("click",()=>{u(),b(s+1)}),a.forEach(c=>{c.addEventListener("click",()=>{u();let h=parseInt(c.dataset.slideTo||"0",10);b(h)})}),e.addEventListener("mouseenter",u,{passive:!0}),e.addEventListener("mouseleave",f,{passive:!0}),e.addEventListener("focusin",u),e.addEventListener("focusout",f),e.addEventListener("touchstart",c=>{c.touches&&c.touches[0]&&(d=c.touches[0].clientX,p=c.touches[0].clientY,u())},{passive:!0}),e.addEventListener("touchend",c=>{if(!c.changedTouches||!c.changedTouches[0])return;let h=c.changedTouches[0].clientX-d,S=c.changedTouches[0].clientY-p;Math.abs(h)>48&&Math.abs(h)>Math.abs(S)&&b(h<0?s+1:s-1)},{passive:!0}),f()}function Re(){let e=document.querySelectorAll("[data-reveal]");if(e.length===0)return;if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof window.IntersectionObserver!="function"){e.forEach(r=>r.classList.add("is-revealed"));return}let a=new IntersectionObserver(r=>{r.forEach(i=>{i.isIntersecting&&(i.target.classList.remove("gc-reveal-pending"),i.target.classList.add("is-revealed"),a.unobserve(i.target))})},{threshold:.04,rootMargin:"0px 0px -16px 0px"});e.forEach(r=>{r.getBoundingClientRect().top<window.innerHeight*.95?r.classList.add("is-revealed"):(r.classList.add("gc-reveal-pending"),a.observe(r))})}})();
