(()=>{var c={USERS:"glowcart_users",SESSION:"glowcart_session",PRODUCTS:"glowcart_products",GUEST_CART:"glowcart_guest_cart",GUEST_WISHLIST:"glowcart_guest_wishlist",ORDERS:"glowcart_orders",ADMIN_SESSION:"glowcart_admin_session",CARTS_BY_USER:"glowcart_customer_carts",WISHLISTS_BY_USER:"glowcart_customer_wishlists",ADDRESSES_BY_USER:"glowcart_customer_addresses",CONTACT_MESSAGES:"glowcart_contact_messages",NEWSLETTER:"glowcart_newsletter_subscribers",ANNOUNCEMENT_DISMISSED:"glowcart_announcement_dismissed"};function d(e,t=null,a=!1){try{let o=(a?window.sessionStorage:window.localStorage).getItem(e);if(o==null||o==="")return t;let s=JSON.parse(o);return s===null?t:s}catch(r){return console.warn(`[AUVYRA Storage] Could not read key "${e}":`,r),t}}function v(e,t,a=!1){try{return(a?window.sessionStorage:window.localStorage).setItem(e,JSON.stringify(t)),!0}catch(r){return console.error(`[AUVYRA Storage] Could not write key "${e}":`,r),!1}}function k(e,t=!1){try{return(t?window.sessionStorage:window.localStorage).removeItem(e),!0}catch(a){return console.warn(`[AUVYRA Storage] Could not remove key "${e}":`,a),!1}}function Y(e){if(!e)return[];let t=d(c.CARTS_BY_USER,{}),a=t&&typeof t=="object"?t[e]:[];return Array.isArray(a)?a:[]}function J(e,t){if(!e)return!1;let a=d(c.CARTS_BY_USER,{}),r=a&&typeof a=="object"&&!Array.isArray(a)?a:{};return r[e]=Array.isArray(t)?t:[],v(c.CARTS_BY_USER,r)}function Q(e){if(!e)return[];let t=d(c.WISHLISTS_BY_USER,{}),a=t&&typeof t=="object"?t[e]:[];return Array.isArray(a)?a:[]}function Z(){if(typeof document<"u"&&document.body&&document.body.hasAttribute("data-admin-page"))return"../";let e=window.location.pathname||"";return/\/admin(\/([^/]*\.html)?)?$/i.test(e)?"../":"./"}function i(e){let t=e.replace(/^\/+/,"");return`${Z()}${t}`}function I(e){if(!e)return"";if(e.startsWith("data:")||e.startsWith("http"))return e;let t=e.replace(/^\/+/,"");return`${Z()}${t}`}function b(e){return`\u20B9${(Number(e)||0).toLocaleString("en-IN")}`}function f(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function O(e){let t=f(e?.name||"AUVYRA Edition"),a=f((e?.brand||"ATELIER").toUpperCase()),r=f(e?.subcategory||e?.category||"Beauty"),o=e?.variants?.[0]?.hex||"#C5A059",s=e?.svgShape||ce(e?.subcategory||e?.category||""),l="";s==="lipstick"?l=`
      <rect x="165" y="190" width="70" height="165" rx="4" fill="#D4B575" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="174" y="145" width="52" height="50" fill="#E3C98D" stroke="#1C1B1A" stroke-width="1.5"/>
      <path d="M180 145 L180 96 C180 78 220 72 220 98 L220 145 Z" fill="${o}" stroke="#1C1B1A" stroke-width="1.5"/>
    `:s==="serum"?l=`
      <rect x="188" y="88" width="24" height="36" rx="10" fill="#1C1B1A"/>
      <rect x="174" y="120" width="52" height="22" rx="2" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="148" y="142" width="104" height="210" rx="12" fill="#D9A86C" fill-opacity="0.35" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="158" y="182" width="84" height="118" fill="#F9F7F4" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="226" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${a}</text>
      <text x="200" y="248" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${r}</text>
    `:s==="compact"?l=`
      <circle cx="200" cy="228" r="102" fill="#E8E1D5" stroke="#1C1B1A" stroke-width="1.5"/>
      <circle cx="200" cy="228" r="78" fill="${o}" fill-opacity="0.88" stroke="#1C1B1A" stroke-width="1.2"/>
      <circle cx="200" cy="228" r="78" fill="none" stroke="#F9F7F4" stroke-opacity="0.35" stroke-width="4"/>
    `:s==="perfume"?l=`
      <rect x="176" y="92" width="48" height="44" rx="2" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="132" y="136" width="136" height="206" rx="10" fill="#E7D8B5" fill-opacity="0.45" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="148" y="176" width="104" height="104" fill="#F9F7F4" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="222" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#1C1B1A">${a}</text>
      <text x="200" y="244" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">EAU DE PARFUM</text>
    `:s==="jar"?l=`
      <rect x="128" y="182" width="144" height="36" rx="6" fill="#D8C39A" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="122" y="218" width="156" height="122" rx="10" fill="#F9F7F4" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="144" y="246" width="112" height="66" fill="#EFECE6" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="276" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${a}</text>
      <text x="200" y="294" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${r}</text>
    `:s==="palette"?l=`
      <rect x="96" y="152" width="208" height="162" rx="8" fill="#E8E1D5" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="116" y="172" width="48" height="52" rx="3" fill="#D7B49E" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="176" y="172" width="48" height="52" rx="3" fill="#A67458" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="236" y="172" width="48" height="52" rx="3" fill="#7D4E3D" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="116" y="238" width="48" height="52" rx="3" fill="#C5A059" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="176" y="238" width="48" height="52" rx="3" fill="#8D5852" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="236" y="238" width="48" height="52" rx="3" fill="#3D2B27" stroke="#1C1B1A" stroke-width="1"/>
    `:s==="brush"?l=`
      <path d="M180 155 C170 95 230 95 220 155 Z" fill="#8D6E63" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="184" y="155" width="32" height="44" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="189" y="199" width="22" height="158" rx="4" fill="#1C1B1A"/>
    `:l=`
      <rect x="168" y="100" width="64" height="34" rx="4" fill="#1C1B1A"/>
      <rect x="142" y="134" width="116" height="218" rx="10" fill="#F9F7F4" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="156" y="178" width="88" height="114" fill="#EFECE6" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="224" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${a}</text>
      <text x="200" y="246" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${r}</text>
    `;let n=`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F5F2EC"/>
          <stop offset="100%" stop-color="#E7E1D6"/>
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#bg)"/>
      <rect x="52" y="346" width="296" height="22" rx="2" fill="#DED7CA" stroke="#C8C0B1" stroke-width="1"/>
      ${l}
      <text x="200" y="424" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#1C1B1A">${t.slice(0,32)}</text>
      <text x="200" y="446" text-anchor="middle" font-family="sans-serif" font-size="10" letter-spacing="2" fill="#6E6A63">${a}</text>
    </svg>
  `.trim();return`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(n)}`}function ce(e){let t=e.toLowerCase();return t.includes("lipstick")||t.includes("kajal")||t.includes("liner")||t.includes("mascara")?"lipstick":t.includes("serum")||t.includes("oil")||t.includes("elixir")||t.includes("toner")||t.includes("essence")?"serum":t.includes("blush")||t.includes("compact")||t.includes("highlighter")?"compact":t.includes("palette")?"palette":t.includes("perfume")||t.includes("parfum")||t.includes("toilette")||t.includes("mist")?"perfume":t.includes("cream")||t.includes("mask")||t.includes("butter")||t.includes("scrub")||t.includes("moisturizer")?"jar":t.includes("brush")||t.includes("sponge")||t.includes("tool")||t.includes("curler")?"brush":"bottle"}function P(e,t){e&&e.addEventListener("error",()=>{e.dataset.fallbackApplied!=="true"&&(e.dataset.fallbackApplied="true",e.src=O(t))},{once:!0})}var ee={GLOW15:{code:"GLOW15",type:"percent",value:15,minOrder:1200,label:"15% off orders above \u20B91,200"},LUXE500:{code:"LUXE500",type:"flat",value:500,minOrder:3e3,label:"\u20B9500 off orders above \u20B93,000"},FIRST10:{code:"FIRST10",type:"percent",value:10,minOrder:500,label:"10% welcome saving"}},de=[{id:"GC-MK-001",name:"Velvet Matte Atelier Lipstick",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Lipstick",price:1250,originalPrice:1490,image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",svgShape:"lipstick",description:"Cushiony, high-pigment matte lipstick infused with rosehip seed oil and squalane for six-hour non-drying comfort.",ingredients:"Caprylic Triglyceride, Rosa Canina Seed Oil, Candelilla Wax, Tocopherol, Mineral Pigments.",variants:[{name:"Rosewood Dusk",hex:"#9E4B4B"},{name:"Terracotta Silk",hex:"#B45D47"},{name:"Velvet Crimson",hex:"#8A2431"},{name:"Bare Cashmere",hex:"#BA8576"}],stock:28,tags:["bestseller","trending"],popularity:98,rating:4.8,reviews:[{author:"Ananya R.",rating:5,date:"12 Nov 2026",comment:"Rosewood Dusk sits effortlessly without settling into lip lines."},{author:"Meera K.",rating:5,date:"28 Oct 2026",comment:"The brushed gold case feels substantial and the pigment is one-swipe opaque."}]},{id:"GC-MK-002",name:"Silk Stay Liquid Lipstick",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Liquid Lipstick",price:980,originalPrice:1150,svgShape:"lipstick",description:"Weightless whip-mousse liquid lip colour that dries down to a soft-focus suede finish without cracking.",ingredients:"Isododecane, Dimethicone, Shea Butter Esters, Vitamin E, Iron Oxides.",variants:[{name:"Spiced Fig",hex:"#7D3C45"},{name:"Warm Chai",hex:"#A36655"},{name:"Garnet Muse",hex:"#7A1F2B"}],stock:34,tags:["trending"],popularity:89,rating:4.6,reviews:[{author:"Divya S.",rating:5,date:"03 Nov 2026",comment:"Lasted through dinner cleanly in Spiced Fig."}]},{id:"GC-MK-003",name:"Luminous Skin Veil Foundation",brand:"Verve Botanics",category:"Makeup",subcategory:"Foundation",price:2150,originalPrice:2450,svgShape:"serum",description:"Buildable medium-coverage serum foundation with niacinamide and centella that melts seamlessly into warm and neutral undertones.",ingredients:"Aqua, Niacinamide, Centella Asiatica Extract, Titanium Dioxide, Squalane.",variants:[{name:"110 Ivory Warm",hex:"#E8CFB8"},{name:"220 Sand Golden",hex:"#D4AF8A"},{name:"310 Honey Olive",hex:"#B98D64"},{name:"410 Espresso Rich",hex:"#7F5337"}],stock:22,tags:["bestseller","new"],popularity:94,rating:4.7,reviews:[{author:"Priya N.",rating:5,date:"18 Nov 2026",comment:"220 Sand Golden is a true olive-golden match with zero grey cast."}]},{id:"GC-MK-004",name:"Radiant Lift Creaseless Concealer",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Concealer",price:1120,originalPrice:null,svgShape:"lipstick",description:"Serum-infused under-eye concealer with caffeine and hyaluronic spheres for natural brightening coverage.",ingredients:"Water, Caffeine, Sodium Hyaluronate, Glycerin, Silica.",variants:[{name:"Light Peach 02",hex:"#E5BF9E"},{name:"Medium Neutral 04",hex:"#C79B74"},{name:"Deep Amber 06",hex:"#946240"}],stock:19,tags:["new"],popularity:82,rating:4.5,reviews:[]},{id:"GC-MK-005",name:"Lengthening Botanical Lash Mascara",brand:"Verve Botanics",category:"Makeup",subcategory:"Mascara",price:890,originalPrice:1050,svgShape:"lipstick",description:"Smudge-resistant tubing mascara enriched with castor peptide complex for feathered, lifted lashes.",ingredients:"Aqua, Ricinus Communis Seed Oil, Carnauba Wax, Panthenol, Iron Black.",variants:[{name:"Obsidian Black",hex:"#1C1B1A"},{name:"Espresso Brown",hex:"#4A332B"}],stock:41,tags:["bestseller"],popularity:91,rating:4.7,reviews:[]},{id:"GC-MK-006",name:"Precision Silk Liquid Eyeliner",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Eyeliner",price:750,originalPrice:null,svgShape:"lipstick",description:"Ultra-fine 0.1mm calligraphy brush tip delivering waterproof satin-black definition in one stroke.",ingredients:"Aqua, Styrene Copolymer, Carbon Black, Aloe Barbadensis Leaf Juice.",variants:[{name:"Calligraphy Black",hex:"#171716"},{name:"Bronze Umber",hex:"#5A4132"}],stock:30,tags:["trending"],popularity:85,rating:4.6,reviews:[]},{id:"GC-MK-007",name:"Kohl Velvet Almond Kajal",brand:"Aurora Apothecary",category:"Makeup",subcategory:"Kajal",price:540,originalPrice:650,svgShape:"lipstick",description:"Ophthalmologist-tested intense kohl kajal formulated with sweet almond oil and camphor for sensitive waterlines.",ingredients:"Sweet Almond Oil, Beeswax, Candelilla Cera, Vitamin E, Carbon Pigment.",variants:[{name:"Deepest Kohl",hex:"#151515"},{name:"Slate Indigo",hex:"#2F3D4C"}],stock:45,tags:["bestseller"],popularity:92,rating:4.8,reviews:[{author:"Sneha M.",rating:5,date:"09 Nov 2026",comment:"Stays put on humid Mumbai mornings without stinging."}]},{id:"GC-MK-008",name:"Baked Mineral Silk Blush",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Blush",price:1380,originalPrice:1650,image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",svgShape:"compact",description:"Slow-baked mineral powder blush that imparts a sheer, sunlit flush with zero chalky fallout.",ingredients:"Mica, Simmondsia Chinensis Seed Oil, Squalane, Magnesium Stearate, Carmine-Free Pigments.",variants:[{name:"Rose Terracotta",hex:"#C67B70"},{name:"Petal Flush",hex:"#D98C94"},{name:"Apricot Glow",hex:"#D88D6D"}],stock:17,tags:["bestseller","trending"],popularity:95,rating:4.9,reviews:[{author:"Kavya T.",rating:5,date:"15 Nov 2026",comment:"Rose Terracotta looks like skin from within."}]},{id:"GC-MK-009",name:"Champagne Dew Luminizing Highlighter",brand:"Verve Botanics",category:"Makeup",subcategory:"Highlighter",price:1290,originalPrice:null,svgShape:"compact",description:"Micro-milled pearl balm-powder hybrid creating a glass-skin sheen without visible glitter particles.",ingredients:"Synthetic Fluorphlogopite, Caprylic Triglyceride, Jojoba Esters, Tocopherol.",variants:[{name:"Champagne Gold",hex:"#DFC394"},{name:"Rose Quartz",hex:"#DFB6B0"}],stock:25,tags:["new"],popularity:81,rating:4.6,reviews:[]},{id:"GC-MK-010",name:"Atelier 6-Shade Sculpt Eyeshadow Palette",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Eyeshadow Palette",price:2290,originalPrice:2650,svgShape:"palette",description:"Curated warm neutral mattes and satin bronze shimmers designed for effortless day-to-evening eye looks.",ingredients:"Talc-Free Mica, Silica, Squalane, Boron Nitride, Mineral Iron Oxides.",variants:[{name:"Warm Travertine Edit",hex:"#9A6E56"}],stock:14,tags:["trending","new"],popularity:88,rating:4.8,reviews:[]},{id:"GC-MK-011",name:"Cashmere Veil Pressed Compact Powder",brand:"Verve Botanics",category:"Makeup",subcategory:"Compact Powder",price:1180,originalPrice:1350,svgShape:"compact",description:"Weightless rice-starch blurring compact that controls shine while preserving natural skin luminosity.",ingredients:"Oryza Sativa Starch, Silica, Zinc Stearate, Green Tea Extract.",variants:[{name:"Translucent Ivory",hex:"#EFE0CE"},{name:"Warm Almond",hex:"#D3B08E"}],stock:31,tags:[],popularity:79,rating:4.5,reviews:[]},{id:"GC-MK-012",name:"Satin Grip Hydrating Primer",brand:"Botanica Labs",category:"Makeup",subcategory:"Primer",price:1320,originalPrice:null,svgShape:"bottle",description:"Silicone-free hyaluronic and polyglutamic gripping primer that smooths pores and anchors makeup for 12 hours.",ingredients:"Aqua, Polyglutamic Acid, Glycerin, Hyaluronic Acid, Panthenol.",variants:[{name:"30 ml Dew Finish",hex:"#E6DDD0"}],stock:23,tags:["new"],popularity:84,rating:4.7,reviews:[]},{id:"GC-SK-013",name:"Botanical Amino Gentle Face Wash",brand:"Botanica Labs",category:"Skincare",subcategory:"Face Wash",price:680,originalPrice:790,svgShape:"bottle",description:"pH-balanced oat amino acid gel wash that lifts daily grime and SPF without stripping the moisture barrier.",ingredients:"Aqua, Sodium Cocoyl Glutamate, Avena Sativa Kernel Extract, Panthenol, Betaine.",variants:[{name:"150 ml Pump",hex:"#D8CFC2"}],stock:48,tags:["bestseller"],popularity:93,rating:4.8,reviews:[]},{id:"GC-SK-014",name:"Chamomile Velvet Milk Cleanser",brand:"Aurora Apothecary",category:"Skincare",subcategory:"Cleanser",price:820,originalPrice:null,svgShape:"bottle",description:"Soothing non-foaming cleansing milk enriched with Roman chamomile and ceramide NP for dry or reactive skin.",ingredients:"Aqua, Anthemis Nobilis Flower Water, Ceramide NP, Squalane, Glycerin.",variants:[{name:"120 ml Glass Bottle",hex:"#ECE5DA"}],stock:27,tags:[],popularity:77,rating:4.6,reviews:[]},{id:"GC-SK-015",name:"15% Vitamin C + Kakadu Plum Serum",brand:"Botanica Labs",category:"Skincare",subcategory:"Serum",price:1650,originalPrice:1950,image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",svgShape:"serum",description:"Stabilized L-ascorbic acid, ferulic acid, and Australian kakadu plum to visibly brighten dark spots and boost radiance.",ingredients:"Aqua, 3-O-Ethyl Ascorbic Acid, Terminalia Ferdinandiana Fruit Extract, Ferulic Acid, Tocopherol.",variants:[{name:"30 ml Amber Dropper",hex:"#D9933B"}],stock:36,tags:["bestseller","trending"],popularity:99,rating:4.9,reviews:[{author:"Rhea V.",rating:5,date:"14 Nov 2026",comment:"Zero oxidation after two months and noticeable glow around week three."}]},{id:"GC-SK-016",name:"Ceramide Barrier Daily Moisturizer",brand:"Botanica Labs",category:"Skincare",subcategory:"Moisturizer",price:1190,originalPrice:1390,svgShape:"jar",description:"5-ceramide cloud cream with madecassoside that calms redness and locks in 48-hour hydration.",ingredients:"Aqua, Ceramide EOP, Ceramide NP, Madecassoside, Shea Butter, Cholesterol.",variants:[{name:"50 g Ceramic Jar",hex:"#EAE4DA"}],stock:32,tags:["bestseller"],popularity:90,rating:4.8,reviews:[]},{id:"GC-SK-017",name:"Invisible Silk Fluid Sunscreen SPF 50",brand:"Verve Botanics",category:"Skincare",subcategory:"Sunscreen",price:950,originalPrice:1100,svgShape:"bottle",description:"PA++++ broad-spectrum photostable fluid with zero white cast and a breathable natural-skin finish.",ingredients:"Aqua, Tinosorb S, Uvinul A Plus, Centella Asiatica, Ectoin, Glycerin.",variants:[{name:"50 ml Travel Fluid",hex:"#F3EAD7"}],stock:52,tags:["bestseller","trending"],popularity:97,rating:4.9,reviews:[{author:"Neha P.",rating:5,date:"20 Nov 2026",comment:"No pilling under foundation and truly invisible on medium-deep skin."}]},{id:"GC-SK-018",name:"Kannauj Rose & Niacinamide Essence Toner",brand:"Botanica Labs",category:"Skincare",subcategory:"Toner",price:890,originalPrice:null,image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",svgShape:"serum",description:"Alcohol-free botanical essence toner pairing steam-distilled rose hydrosol with 4% niacinamide.",ingredients:"Rosa Damascena Flower Water, Niacinamide, Aloe Vera Juice, Panthenol.",variants:[{name:"100 ml Frosted Mist",hex:"#DFC79F"}],stock:26,tags:["new"],popularity:83,rating:4.7,reviews:[]},{id:"GC-SK-019",name:"Kaolin & Uji Matcha Detox Face Mask",brand:"Aurora Apothecary",category:"Skincare",subcategory:"Face Mask",price:1080,originalPrice:1280,svgShape:"jar",description:"Whipped French kaolin and antioxidant matcha mask that refines pores without cracking or parching.",ingredients:"Kaolin, Camellia Sinensis Leaf Powder, Bentonite, Squalane, Aloe Vera.",variants:[{name:"75 g Clay Jar",hex:"#88947A"}],stock:15,tags:[],popularity:76,rating:4.5,reviews:[]},{id:"GC-SK-020",name:"Peptide Awakening Eye Cream",brand:"Botanica Labs",category:"Skincare",subcategory:"Eye Cream",price:1350,originalPrice:null,svgShape:"jar",description:"Cooling tri-peptide and green coffee bean eye cream targeting puffiness and fine dehydration lines.",ingredients:"Aqua, Palmitoyl Tripeptide-1, Coffea Arabica Seed Extract, Niacinamide, Shea Butter.",variants:[{name:"15 ml Ceramic Pot",hex:"#E4DDD2"}],stock:20,tags:["new"],popularity:80,rating:4.6,reviews:[]},{id:"GC-SK-021",name:"Sandalwood & Rosehip Restorative Night Cream",brand:"Botanica Labs",category:"Skincare",subcategory:"Night Cream",price:1780,originalPrice:2100,image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",svgShape:"jar",description:"Rich overnight recovery balm with Mysore sandalwood oil, cold-pressed rosehip, and bakuchiol.",ingredients:"Aqua, Rosa Rubiginosa Seed Oil, Bakuchiol, Santalum Album Oil, Ceramide NP.",variants:[{name:"50 g Ceramic Jar",hex:"#DFD6C7"}],stock:18,tags:["trending","new"],popularity:87,rating:4.8,reviews:[]},{id:"GC-SK-022",name:"Gentle 5% PHA Micro-Exfoliator",brand:"Botanica Labs",category:"Skincare",subcategory:"Exfoliator",price:940,originalPrice:1120,svgShape:"serum",description:"Sensitive-skin friendly gluconolactone resurfacing fluid that smooths rough texture overnight.",ingredients:"Aqua, Gluconolactone, Propanediol, Centella Asiatica, Panthenol.",variants:[{name:"50 ml Dropper",hex:"#E5DEC9"}],stock:0,tags:[],popularity:74,rating:4.6,reviews:[]},{id:"GC-HR-023",name:"Rosemary & Cedarwood Botanical Shampoo",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Shampoo",price:990,originalPrice:1190,image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",svgShape:"bottle",description:"Sulfate-free scalp-balancing shampoo steeped with rosemary leaf hydrosol and Himalayan cedarwood.",ingredients:"Aqua, Coco-Glucoside, Rosmarinus Officinalis Oil, Cedrus Deodara Wood Oil, Hydrolyzed Wheat Protein.",variants:[{name:"350 ml Amber Bottle",hex:"#8A572A"}],stock:34,tags:["bestseller"],popularity:91,rating:4.7,reviews:[]},{id:"GC-HR-024",name:"Silk Protein & Hibiscus Repair Conditioner",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Conditioner",price:1020,originalPrice:null,svgShape:"bottle",description:"Silicone-free slip-rich conditioner that detangles instantly and seals split ends.",ingredients:"Aqua, Cetearyl Alcohol, Hibiscus Sabdariffa Extract, Hydrolyzed Silk, Argan Oil.",variants:[{name:"350 ml Amber Bottle",hex:"#E7DDD0"}],stock:29,tags:[],popularity:78,rating:4.6,reviews:[]},{id:"GC-HR-025",name:"Cold-Pressed Bhringraj & Black Sesame Hair Oil",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Hair Oil",price:1150,originalPrice:1350,svgShape:"serum",description:"Traditional slow-infused pre-wash scalp elixir formulated to nourish follicles and restore natural lustre.",ingredients:"Sesamum Indicum Seed Oil, Eclipta Alba Extract, Cocos Nucifera Oil, Rosemary Oil.",variants:[{name:"100 ml Glass Bottle",hex:"#9E7334"}],stock:40,tags:["bestseller","trending"],popularity:89,rating:4.8,reviews:[]},{id:"GC-HR-026",name:"Moroccan Argan & Jojoba Hair Serum",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Hair Serum",price:1290,originalPrice:1490,image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",svgShape:"serum",description:"Featherweight leave-in shine serum that tames frizz and shields strands up to 220\xB0C heat.",ingredients:"Argania Spinosa Kernel Oil, Simmondsia Chinensis Oil, Hemisqualane, Vitamin E.",variants:[{name:"100 ml Frosted Pump",hex:"#DFC697"}],stock:24,tags:["trending"],popularity:86,rating:4.8,reviews:[]},{id:"GC-HR-027",name:"Shea Butter & Avocado Deep Hair Mask",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Hair Mask",price:1340,originalPrice:1580,image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",svgShape:"jar",description:"Intensive weekly conditioning mask with unrefined shea and cold-pressed avocado oil for dry curls and coils.",ingredients:"Aqua, Butyrospermum Parkii Butter, Persea Gratissima Oil, Panthenol, Keratin Amino Acids.",variants:[{name:"200 g Stoneware Jar",hex:"#DDD6CA"}],stock:21,tags:["new"],popularity:82,rating:4.7,reviews:[]},{id:"GC-HR-028",name:"Sea Salt & Aloe Texture Styling Mist",brand:"Verve Botanics",category:"Haircare",subcategory:"Styling Products",price:790,originalPrice:null,svgShape:"bottle",description:"Alcohol-free botanical wave spray adding airy volume and touchable hold without crunch.",ingredients:"Aqua, Maris Sal, Aloe Barbadensis Juice, Glycerin, White Tea Extract.",variants:[{name:"150 ml Fine Mist",hex:"#E3DED3"}],stock:27,tags:[],popularity:73,rating:4.4,reviews:[]},{id:"GC-FR-029",name:"Aurae Amber & White Iris Eau de Parfum",brand:"Maison Aurae",category:"Fragrance",subcategory:"Eau de Parfum",price:4250,originalPrice:4800,image:"/src/assets/images/collection_fragrance_parfum_1797609849046.jpg",svgShape:"perfume",description:"Warm Florentine iris, golden ambergris accord, and velvety sandalwood macerated for 12 weeks.",ingredients:"Alcohol Denat., Parfum (Fragrance), Aqua, Linalool, Limonene, Coumarin.",variants:[{name:"50 ml Flacon",hex:"#D9BC7E"},{name:"100 ml Signature Flacon",hex:"#C5A059"}],stock:16,tags:["bestseller","trending"],popularity:96,rating:4.9,reviews:[{author:"Tara S.",rating:5,date:"19 Nov 2026",comment:"Intimate, warm, and lingers gracefully on cashmere scarves for days."}]},{id:"GC-FR-030",name:"Eclipse Vetiver & Bergamot Perfume",brand:"Maison Aurae",category:"Fragrance",subcategory:"Perfume",price:3890,originalPrice:4400,image:"/src/assets/images/hero_glowcart_editorial_1797609846415.jpg",svgShape:"perfume",description:"Sunlit Calabrian bergamot layered over smoky Haitian vetiver and dry cedarwood.",ingredients:"Alcohol Denat., Parfum, Aqua, Citral, Geraniol, Vetiveria Zizanoides Root Oil.",variants:[{name:"50 ml Travertine Cap",hex:"#D6C28F"}],stock:12,tags:["new"],popularity:88,rating:4.8,reviews:[]},{id:"GC-FR-031",name:"Neroli Morning Eau de Toilette",brand:"Maison Aurae",category:"Fragrance",subcategory:"Eau de Toilette",price:2650,originalPrice:null,svgShape:"perfume",description:"Crisp orange blossom, crushed petitgrain leaf, and clean linen musk crafted for daytime wear.",ingredients:"Alcohol Denat., Parfum, Aqua, Citrus Aurantium Amara Flower Oil.",variants:[{name:"75 ml Clear Flacon",hex:"#EAE0C8"}],stock:22,tags:[],popularity:79,rating:4.6,reviews:[]},{id:"GC-FR-032",name:"Warm Vanilla & White Musk Body Mist & Deo",brand:"Maison Aurae",category:"Fragrance",subcategory:"Body Mist",price:1120,originalPrice:1350,svgShape:"perfume",description:"Layerable botanical body mist paired with a gentle aluminum-free magnesium deodorant.",ingredients:"Aqua, Aloe Hydrosol, Natural Fragrance Blend, Magnesium Hydroxide, Glycerin.",variants:[{name:"150 ml Mist + 50 ml Roll-On",hex:"#DFC7A5"}],stock:35,tags:["trending"],popularity:84,rating:4.5,reviews:[]},{id:"GC-BB-033",name:"Oat Milk & Wild Honey Body Wash",brand:"Aurora Apothecary",category:"Bath & Body",subcategory:"Body Wash",price:780,originalPrice:890,svgShape:"bottle",description:"Creamy soap-free shower gel infused with colloidal oat milk and forest honey.",ingredients:"Aqua, Sodium Lauroyl Sarcosinate, Avena Sativa Flour, Mel (Honey), Glycerin.",variants:[{name:"300 ml Bottle",hex:"#E4D4BA"}],stock:38,tags:[],popularity:80,rating:4.7,reviews:[]},{id:"GC-BB-034",name:"Whipped Shea & Saffron Body Butter",brand:"Aurora Apothecary",category:"Bath & Body",subcategory:"Body Butter",price:1240,originalPrice:1450,svgShape:"jar",description:"Velvety whipped body butter and silk lotion blend enriched with Kashmiri saffron and sweet almond.",ingredients:"Butyrospermum Parkii Butter, Prunus Amygdalus Oil, Crocus Sativus Extract, Tocopherol.",variants:[{name:"200 g Body Butter Jar",hex:"#E7CFA1"}],stock:25,tags:["bestseller"],popularity:87,rating:4.8,reviews:[]},{id:"GC-BB-035",name:"Roasted Espresso Body Scrub & Hand Cream Set",brand:"Solstice Atelier",category:"Bath & Body",subcategory:"Body Scrub",price:1180,originalPrice:1400,svgShape:"jar",description:"Finely ground Arabica coffee & raw cane polish paired with a 15% shea restorative hand cream.",ingredients:"Sucrose, Coffea Arabica Seed Powder, Cocos Nucifera Oil, Shea Butter.",variants:[{name:"200 g Scrub + 50 ml Cream",hex:"#7A5944"}],stock:19,tags:["new"],popularity:75,rating:4.6,reviews:[]},{id:"GC-BB-036",name:"Silk Almond & Neroli Body Lotion",brand:"Aurora Apothecary",category:"Bath & Body",subcategory:"Body Lotion",price:920,originalPrice:1080,svgShape:"bottle",description:"Fast-absorbing daily body lotion formulated with sweet almond milk, neroli water, and ceramide lipids.",ingredients:"Aqua, Prunus Amygdalus Dulcis Oil, Citrus Aurantium Flower Water, Ceramide NP, Glycerin.",variants:[{name:"250 ml Pump Bottle",hex:"#EDE4D3"}],stock:30,tags:["new"],popularity:81,rating:4.7,reviews:[]},{id:"GC-TL-036",name:"Artisan 6-Piece Vegan Brush Collection",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Makeup Brushes",price:2490,originalPrice:2950,image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",svgShape:"brush",description:"Hand-sculpted ultra-soft Taklon bristle brushes with weighted brushed-champagne ferrules and linen roll.",ingredients:"Synthetic Taklon Bristles, Anodized Aluminum Ferrule, FSC Birch Handle.",variants:[{name:"Champagne & Birch Set",hex:"#C5A059"}],stock:14,tags:["bestseller","trending"],popularity:92,rating:4.9,reviews:[]},{id:"GC-TL-037",name:"Velvet Microfiber Beauty Sponge Duo",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Beauty Sponges",price:690,originalPrice:820,svgShape:"compact",description:"Latex-free dual-density complexion sponges that expand with water for zero-streak foundation blending.",ingredients:"Hydrophilic Polyurethane Foam (Latex-Free).",variants:[{name:"Warm Sand & Terracotta Duo",hex:"#C8A592"}],stock:44,tags:[],popularity:83,rating:4.7,reviews:[]},{id:"GC-TL-038",name:"Precision Eyelash Curler & Quartz Facial Tool",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Facial Tools",price:1450,originalPrice:1700,svgShape:"brush",description:"Ergonomic pinch-free stainless eyelash curler paired with a hand-carved rose quartz lymphatic gua sha.",ingredients:"Brushed Stainless Steel, Medical Silicone Pad, Natural Rose Quartz.",variants:[{name:"Rose Quartz + Brushed Steel",hex:"#DFB6B2"}],stock:18,tags:["new"],popularity:79,rating:4.6,reviews:[]},{id:"GC-TL-039",name:"Woven Linen Vanity Pouch & Beauty Accessories",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Beauty Accessories",price:880,originalPrice:null,svgShape:"compact",description:"Structured raw linen travel pouch with brass zip pull and reusable organic cotton cleansing pads.",ingredients:"100% Unbleached Belgian Linen, Organic Cotton Flannel, Brushed Brass Hardware.",variants:[{name:"Warm Travertine Linen",hex:"#DDD6C9"}],stock:26,tags:[],popularity:76,rating:4.7,reviews:[]}];function X(e){return e.map(t=>{let a=O(t);return{...t,image:t.image||a,gallery:t.image?[t.image,a]:[a]}})}function F(){let e=d(c.PRODUCTS,null);if(Array.isArray(e)&&e.length>0)return X(e);let t=X(de);return v(c.PRODUCTS,t),t}function B(e){return e&&F().find(a=>a.id===e)||null}var N=999,ue=99;function te(){let e=d(c.SESSION,null,!0)||d(c.SESSION,null,!1);return e&&e.customerId?e.customerId:null}function me(){window.dispatchEvent(new CustomEvent("glowcart:cart-updated"))}function G(){let e=te();if(e)return Y(e);let t=d(c.GUEST_CART,[]);return Array.isArray(t)?t:[]}function ae(e){let t=te();t?J(t,e):v(c.GUEST_CART,e),me()}function U(e,t,a){let r=B(e);if(!r)return{ok:!1,message:"Product unavailable."};let o=parseInt(a,10);if(Number.isNaN(o)||o<=0)return H(e,t);if(o>r.stock)return{ok:!1,message:`Maximum ${r.stock} unit(s) available in stock.`};let s=G().map(l=>l.productId===e&&l.variant===t?{...l,quantity:o}:l);return ae(s),{ok:!0,cart:s}}function H(e,t){let a=G().filter(r=>!(r.productId===e&&r.variant===t));return ae(a),{ok:!0,cart:a}}function q(){return re().reduce((e,t)=>e+(Number(t.quantity)||0),0)}function re(){let e=G(),t=[];for(let a of e){let r=B(a.productId);if(!r)continue;let o=Math.min(Math.max(1,a.quantity),Math.max(1,r.stock));t.push({...a,quantity:o,product:r,lineTotal:r.price*o,lineOriginalTotal:(r.originalPrice||r.price)*o,inStock:r.stock>=a.quantity&&r.stock>0})}return t}function W(e,t){let a=String(e||"").trim().toUpperCase();if(!a)return{valid:!1,message:"Enter a coupon code.",discount:0};let r=ee[a];if(!r)return{valid:!1,message:`Coupon "${a}" is not recognized.`,discount:0};if(t<r.minOrder)return{valid:!1,message:`${a} requires a minimum bag total of \u20B9${r.minOrder.toLocaleString("en-IN")}.`,discount:0};let o=r.type==="percent"?Math.round(t*r.value/100):Math.min(t,r.value);return{valid:!0,code:r.code,label:r.label,discount:o,message:`${r.code} applied (${r.label}).`}}function ie(e=""){let t=re(),a=t.reduce((p,y)=>p+y.lineOriginalTotal,0),r=t.reduce((p,y)=>p+y.lineTotal,0),o=Math.max(0,a-r),s=0,l=null;if(e){let p=W(e,r);p.valid&&(s=p.discount,l=p.code)}let n=Math.max(0,r-s),m=t.length===0||n>=N?0:ue,h=n+m;return{items:t,mrpTotal:a,subtotal:r,productSavings:o,couponDiscount:s,appliedCoupon:l,shipping:m,total:h}}function ge(){let e=d(c.SESSION,null,!0)||d(c.SESSION,null,!1);return e&&e.customerId?e.customerId:null}function he(){let e=ge();if(e)return Q(e);let t=d(c.GUEST_WISHLIST,[]);return Array.isArray(t)?t:[]}function V(){return he().filter(e=>!!B(e)).length}function pe(){let e=d(c.USERS,[]);return Array.isArray(e)?e:[]}function fe(){return d(c.SESSION,null,!0)||d(c.SESSION,null,!1)}function D(){let e=fe();if(!e||!e.customerId)return null;let a=pe().find(r=>r.customerId===e.customerId);return a?ye(a):null}function ye(e){if(!e)return null;let{passwordHash:t,...a}=e;return a}function ve(){let e=document.getElementById("gc-toast-region");return e||(e=document.createElement("div"),e.id="gc-toast-region",e.className="toast-region",e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),document.body.appendChild(e)),e}function C(e,t="default",a=3400){let r=ve(),o=document.createElement("div");o.className=`toast ${t==="error"?"toast-error":""}`,o.setAttribute("role","status");let s=document.createElement("span");s.textContent=e;let l=document.createElement("button");l.type="button",l.className="toast-close",l.setAttribute("aria-label","Dismiss notification"),l.textContent="\xD7",l.addEventListener("click",()=>o.remove()),o.appendChild(s),o.appendChild(l),r.appendChild(o),window.setTimeout(()=>{o.parentNode&&o.remove()},a)}function oe(e=""){let t=document.getElementById("site-header-mount");if(!t)return;let a=D(),r=q(),o=V(),s=a?i("account.html"):i("login.html"),l=a?a.fullName.split(" ")[0]:"Account",n=d(c.ANNOUNCEMENT_DISMISSED,!1,!0),m=[{key:"home",label:"Home",href:i("index.html")},{key:"shop",label:"Shop",href:i("products.html")},{key:"categories",label:"Categories",href:i("categories.html")},{key:"brands",label:"Brands",href:i("brands.html")},{key:"offers",label:"Offers",href:i("offers.html")}],h=n?"":`
      <div class="announcement-bar" id="gc-announcement">
        <span>Free shipping above \u20B9999 \xB7 Code <strong>GLOW15</strong> for 15% off orders \u20B91,200+ <a href="${i("offers.html")}">View Offers</a></span>
        <button type="button" class="announcement-close" id="gc-announcement-close" aria-label="Dismiss announcement">\xD7</button>
      </div>
    `;t.innerHTML=`
    ${h}
    <header class="site-header">
      <div class="container header-inner">
        <div class="header-left">
          <button type="button" class="mobile-menu-toggle" id="gc-mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <a href="${i("index.html")}" class="brand-wordmark">AUVYRA</a>
        </div>

        <nav class="desktop-nav" aria-label="Primary navigation">
          ${m.map(g=>`<a href="${g.href}" class="nav-link ${e===g.key?"is-active":""}">${g.label}</a>`).join("")}
        </nav>

        <div class="header-actions">
          <div class="header-search-wrap" id="gc-header-search-wrap">
            <form class="header-search-form" id="gc-header-search-form" action="${i("search.html")}" method="get" role="search">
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
            <span class="icon-label" id="gc-header-account-label">${f(l)}</span>
          </a>

          <a href="${i("wishlist.html")}" class="icon-action" aria-label="Wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span class="icon-label">Wishlist</span>
            <span class="icon-count" id="gc-wishlist-count">${o}</span>
          </a>

          <a href="${i("cart.html")}" class="icon-action" aria-label="Shopping Bag">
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
          <form class="header-search-form" action="${i("search.html")}" method="get" role="search">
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
          <a href="${i("index.html")}" class="brand-wordmark">AUVYRA</a>
          <button type="button" class="btn btn-sm btn-subtle" id="gc-drawer-close" aria-label="Close menu">Close</button>
        </div>
        <form action="${i("search.html")}" method="get" class="header-search-form">
          <label for="gc-mobile-search-input" class="sr-only">Search catalog</label>
          <input type="search" id="gc-mobile-search-input" name="q" class="header-search-input" placeholder="Search products..." />
          <button type="submit" class="header-search-btn" aria-label="Search">Go</button>
        </form>
        <nav class="mobile-drawer-links" aria-label="Mobile primary navigation">
          <a href="${i("index.html")}">Home</a>
          <a href="${i("products.html")}">Shop All Products</a>
          <a href="${i("categories.html")}">Categories</a>
          <a href="${i("brands.html")}">Brands</a>
          <a href="${i("offers.html")}">Special Offers</a>
          <a href="${i("beauty-studio.html")}">Virtual Beauty Studio</a>
          <a href="${i("visual-search.html")}">Visual Search Demo</a>
          <a href="${s}">${a?"My Account":"Sign In / Register"}</a>
          <a href="${i("wishlist.html")}">Wishlist (${o})</a>
          <a href="${i("cart.html")}">Shopping Bag (${r})</a>
        </nav>
      </div>
    </div>

    <nav class="mobile-bottom-nav" aria-label="Mobile quick navigation">
      <a href="${i("index.html")}" class="mobile-bottom-link ${e==="home"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>
        <span>Home</span>
      </a>
      <a href="${i("categories.html")}" class="mobile-bottom-link ${e==="categories"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
        <span>Categories</span>
      </a>
      <a href="${i("search.html")}" class="mobile-bottom-link ${e==="search"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        <span>Search</span>
      </a>
      <a href="${i("wishlist.html")}" class="mobile-bottom-link ${e==="wishlist"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        <span>Wishlist</span>
      </a>
      <a href="${s}" class="mobile-bottom-link ${e==="account"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>Account</span>
      </a>
    </nav>
  `;let p=new URLSearchParams(window.location.search);if(p.get("loggedOut")==="1"){C("You have signed out cleanly. Your saved profile and bag remain safe."),p.delete("loggedOut");let g=p.toString(),E=`${window.location.pathname}${g?`?${g}`:""}`;window.history.replaceState({},"",E)}let y=document.getElementById("gc-announcement-close");y&&y.addEventListener("click",()=>{v(c.ANNOUNCEMENT_DISMISSED,!0,!0);let g=document.getElementById("gc-announcement");g&&g.remove()});let u=document.getElementById("gc-mobile-drawer"),S=document.getElementById("gc-mobile-menu-btn"),w=document.getElementById("gc-drawer-close"),x=document.getElementById("gc-drawer-backdrop"),M=g=>{u&&(u.classList.toggle("is-open",g),u.setAttribute("aria-hidden",String(!g)),S&&S.setAttribute("aria-expanded",String(g)))};S&&S.addEventListener("click",()=>M(!0)),w&&w.addEventListener("click",()=>M(!1)),x&&x.addEventListener("click",()=>M(!1)),ne("gc-header-search-input","gc-search-suggestions","gc-header-search-wrap"),ne("gc-mobile-bar-search-input","gc-mobile-bar-search-suggestions","gc-mobile-bar-search-wrap");let z=g=>{g&&(g.classList.remove("is-popping"),g.offsetWidth,g.classList.add("is-popping"))},L=g=>{let E=document.getElementById("gc-cart-count"),_=document.getElementById("gc-wishlist-count"),j=document.getElementById("gc-header-account-link"),K=document.getElementById("gc-header-account-label");E&&(E.textContent=String(q()),g?.type==="glowcart:cart-updated"&&z(E)),_&&(_.textContent=String(V()),g?.type==="glowcart:wishlist-updated"&&z(_));let R=D();j&&(j.href=R?i("account.html"):i("login.html")),K&&(K.textContent=R?R.fullName.split(" ")[0]:"Account")};window.addEventListener("glowcart:cart-updated",L),window.addEventListener("glowcart:wishlist-updated",L),window.addEventListener("glowcart:auth-updated",L)}function ne(e,t,a){let r=document.getElementById(e),o=document.getElementById(t),s=document.getElementById(a);if(!r||!o||!s)return;let l=n=>{let m=n.trim().toLowerCase();if(m.length<1){o.classList.remove("is-open"),o.innerHTML="";return}let p=F().filter(u=>u.name.toLowerCase().includes(m)||u.brand.toLowerCase().includes(m)||u.category.toLowerCase().includes(m)||u.subcategory.toLowerCase().includes(m)).slice(0,6);if(p.length===0){o.innerHTML='<div class="suggestion-item"><span class="muted">No instant matches \u2014 press Enter to search catalog</span></div>',o.classList.add("is-open");return}o.innerHTML="",p.forEach(u=>{let S=document.createElement("a");S.className="suggestion-item",S.href=`${i("product-details.html")}?id=${encodeURIComponent(u.id)}`;let w=document.createElement("img");w.className="suggestion-thumb",w.src=I(u.image),w.alt=u.name,w.loading="lazy",w.referrerPolicy="no-referrer",P(w,u);let x=document.createElement("div");x.className="suggestion-meta",x.innerHTML=`
        <div class="suggestion-name">${f(u.name)}</div>
        <div class="suggestion-sub">${f(u.brand)} \xB7 ${b(u.price)}</div>
      `,S.appendChild(w),S.appendChild(x),o.appendChild(S)});let y=document.createElement("a");y.className="suggestion-item",y.href=`${i("search.html")}?q=${encodeURIComponent(n.trim())}`,y.innerHTML=`<strong style="font-size:0.8125rem;">View all results for "${f(n.trim())}" \u2192</strong>`,o.appendChild(y),o.classList.add("is-open")};r.addEventListener("input",n=>l(n.target.value)),r.addEventListener("focus",n=>{n.target.value.trim()&&l(n.target.value)}),document.addEventListener("click",n=>{s.contains(n.target)||o.classList.remove("is-open")})}function se(e){let t=String(e||"").trim();return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)}function le(){let e=document.getElementById("site-footer-mount");if(!e)return;let a=D()?i("account.html"):i("login.html");e.innerHTML=`
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="${i("index.html")}" class="footer-brand">AUVYRA</a>
            <p class="muted" style="font-size:0.875rem;">
              Curated skincare, quiet-luxury cosmetics, botanical haircare, and fine fragrance crafted for modern daily rituals.
            </p>
            <p class="muted" style="font-size:0.78rem;margin-top:0.75rem;">
              Interactive Experience: <a href="${i("beauty-studio.html")}" style="text-decoration:underline;">Virtual Beauty Studio</a> \xB7
              <a href="${i("visual-search.html")}" style="text-decoration:underline;">Visual Search Demo</a>
            </p>
          </div>

          <div>
            <h2 class="footer-col-title">Shop</h2>
            <ul class="footer-links">
              <li><a href="${i("products.html")}">Products</a></li>
              <li><a href="${i("categories.html")}">Categories</a></li>
              <li><a href="${i("brands.html")}">Brands</a></li>
              <li><a href="${i("offers.html")}">Offers</a></li>
              <li><a href="${i("search.html")}">Search</a></li>
            </ul>
          </div>

          <div>
            <h2 class="footer-col-title">Customer Care</h2>
            <ul class="footer-links">
              <li><a href="${a}">My Account</a></li>
              <li><a href="${i("orders.html")}">My Orders</a></li>
              <li><a href="${i("wishlist.html")}">Wishlist</a></li>
              <li><a href="${i("cart.html")}">Shopping Bag</a></li>
              <li><a href="${i("admin/index.html")}">Admin Demo</a></li>
            </ul>
          </div>

          <div>
            <h2 class="footer-col-title">House & Policies</h2>
            <ul class="footer-links">
              <li><a href="${i("about.html")}">About Us</a></li>
              <li><a href="${i("contact.html")}">Contact Us</a></li>
              <li><a href="${i("privacy-policy.html")}">Privacy Policy</a></li>
              <li><a href="${i("terms.html")}">Terms and Conditions</a></li>
              <li><a href="${i("return-policy.html")}">Return Policy</a></li>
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
  `;let r=document.getElementById("gc-footer-newsletter"),o=document.getElementById("gc-newsletter-email"),s=document.getElementById("gc-newsletter-feedback");r&&o&&r.addEventListener("submit",l=>{l.preventDefault();let n=o.value.trim().toLowerCase();if(!se(n)){s&&(s.textContent="Please enter a valid email address.");return}let m=d(c.NEWSLETTER,[]),h=Array.isArray(m)?m:[];if(h.includes(n)){s&&(s.textContent="This email is already subscribed in this browser demo."),C("Already subscribed to Atelier Notes.");return}h.push(n),v(c.NEWSLETTER,h),o.value="",s&&(s.textContent="Subscribed in local browser demo. Welcome code: GLOW15."),C("Subscribed to AUVYRA Atelier Notes.")})}oe("cart");le();var T="glowcart_pending_coupon",$=document.getElementById("cart-main-mount");function A(){if(!$)return;let e=d(T,"",!0),t=ie(e);if(t.items.length===0){k(T,!0),$.innerHTML=`
      <div class="empty-state">
        <span class="eyebrow">Shopping Bag</span>
        <h1>Your bag is currently empty</h1>
        <p>Explore our skincare, makeup, haircare, and fragrance collections to add essentials to your bag.</p>
        <a href="${i("products.html")}" class="btn btn-primary">Back to Shopping</a>
      </div>
    `;return}let a=Math.max(0,N-(t.subtotal-t.couponDiscount)),r=t.items.some(n=>!n.inStock);$.innerHTML=`
    ${r?'<div class="alert alert-error">One or more items in your bag are out of stock or exceed remaining inventory. Remove or adjust those items before checkout.</div>':""}
    <div class="cart-layout">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1rem;">
          <span class="muted" style="font-size:0.9rem;">
            ${a===0?"Your bag qualifies for complimentary delivery.":`Add ${b(a)} more for complimentary delivery.`}
          </span>
          <a href="${i("products.html")}" style="font-size:0.875rem;text-decoration:underline;">Continue Shopping</a>
        </div>

        <div class="cart-list" id="cart-items-list">
          ${t.items.map(n=>`
            <article class="cart-item" data-id="${f(n.productId)}" data-variant="${f(n.variant)}">
              <a href="${i(`product-details.html?id=${encodeURIComponent(n.productId)}`)}">
                <img
                  src="${I(n.product.image)}"
                  alt="${f(n.product.name)}"
                  class="cart-item-img"
                  referrerpolicy="no-referrer"
                />
              </a>

              <div>
                <div class="muted" style="font-size:0.75rem;text-transform:uppercase;letter-spacing:0.06em;">
                  ${f(n.product.brand)}
                </div>
                <a href="${i(`product-details.html?id=${encodeURIComponent(n.productId)}`)}" style="font-family:var(--font-serif);font-size:1.2rem;font-weight:600;display:inline-block;margin:0.15rem 0;">
                  ${f(n.product.name)}
                </a>
                <div class="muted" style="font-size:0.8125rem;margin-bottom:0.65rem;">
                  Variant: ${f(n.variant)} \xB7 ${b(n.product.price)} each
                  ${n.inStock?"":` \xB7 <strong style="color:var(--state-error);">Out of stock / quantity exceeds ${n.product.stock}</strong>`}
                </div>

                <div style="display:flex;align-items:center;flex-wrap:wrap;gap:0.85rem;">
                  <div class="qty-stepper">
                    <button type="button" class="cart-qty-dec" aria-label="Decrease quantity">\u2212</button>
                    <span>${n.quantity}</span>
                    <button type="button" class="cart-qty-inc" aria-label="Increase quantity" ${n.product.stock<=n.quantity?"disabled":""}>+</button>
                  </div>
                  <button type="button" class="btn btn-subtle btn-sm cart-remove-btn">Remove</button>
                </div>
              </div>

              <div class="tabular-nums" style="text-align:right;">
                <div style="font-weight:600;">${b(n.lineTotal)}</div>
                ${n.lineOriginalTotal>n.lineTotal?`<div class="price-original">${b(n.lineOriginalTotal)}</div>`:""}
              </div>
            </article>
          `).join("")}
        </div>
      </div>

      <aside class="summary-card">
        <h2 style="font-size:1.5rem;margin-bottom:1rem;">Order Summary</h2>

        <form id="cart-coupon-form" style="display:flex;gap:0.5rem;margin-bottom:1rem;">
          <label for="cart-coupon-input" class="sr-only">Coupon code</label>
          <input
            type="text"
            id="cart-coupon-input"
            class="form-control"
            value="${f(t.appliedCoupon||"")}"
            placeholder="Code: GLOW15, LUXE500, FIRST10"
          />
          <button type="submit" class="btn btn-secondary btn-sm">Apply</button>
        </form>
        <div id="cart-coupon-msg" class="muted" style="font-size:0.8rem;margin-bottom:0.85rem;">
          ${t.appliedCoupon?`Applied ${f(t.appliedCoupon)}`:"Try GLOW15 (15% off \u20B91,200+) or FIRST10."}
        </div>

        <div class="summary-row"><span>Bag MRP</span><span>${b(t.mrpTotal)}</span></div>
        <div class="summary-row"><span>Catalog Savings</span><span>\u2212${b(t.productSavings)}</span></div>
        <div class="summary-row"><span>Subtotal</span><span>${b(t.subtotal)}</span></div>
        ${t.couponDiscount>0?`<div class="summary-row" style="color:var(--state-success);"><span>Coupon (${f(t.appliedCoupon)})</span><span>\u2212${b(t.couponDiscount)}</span></div>`:""}
        <div class="summary-row"><span>Delivery Charges</span><span>${t.shipping===0?"Free":b(t.shipping)}</span></div>
        <div class="summary-row summary-total"><span>Estimated Total</span><span>${b(t.total)}</span></div>

        ${r?'<button type="button" class="btn btn-primary btn-block" style="margin-top:1.25rem;" disabled>Resolve Unavailable Items First</button>':`<a href="${i("checkout.html")}" class="btn btn-primary btn-block" style="margin-top:1.25rem;">Proceed to Checkout</a>`}
        <a href="${i("products.html")}" class="btn btn-subtle btn-block" style="margin-top:0.65rem;">
          Continue Shopping
        </a>
      </aside>
    </div>
  `,$.querySelectorAll(".cart-item").forEach(n=>{let m=n.dataset.id,h=n.dataset.variant,p=t.items.find(u=>u.productId===m&&u.variant===h),y=n.querySelector("img");p&&y&&P(y,p.product),n.querySelector(".cart-qty-dec")?.addEventListener("click",()=>{U(m,h,(p?.quantity||1)-1),A()}),n.querySelector(".cart-qty-inc")?.addEventListener("click",()=>{let u=U(m,h,(p?.quantity||1)+1);u.ok||C(u.message,"error"),A()}),n.querySelector(".cart-remove-btn")?.addEventListener("click",()=>{H(m,h),C("Item removed from bag."),A()})});let o=document.getElementById("cart-coupon-form"),s=document.getElementById("cart-coupon-input"),l=document.getElementById("cart-coupon-msg");o?.addEventListener("submit",n=>{n.preventDefault();let m=s?.value.trim().toUpperCase()||"";if(!m){k(T,!0),A();return}let h=W(m,t.subtotal);if(!h.valid){l&&(l.textContent=h.message),C(h.message,"error");return}v(T,h.code,!0),C(h.message),A()})}A();window.addEventListener("glowcart:auth-updated",A);})();
