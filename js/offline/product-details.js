(()=>{var g={USERS:"glowcart_users",SESSION:"glowcart_session",PRODUCTS:"glowcart_products",GUEST_CART:"glowcart_guest_cart",GUEST_WISHLIST:"glowcart_guest_wishlist",ORDERS:"glowcart_orders",ADMIN_SESSION:"glowcart_admin_session",CARTS_BY_USER:"glowcart_customer_carts",WISHLISTS_BY_USER:"glowcart_customer_wishlists",ADDRESSES_BY_USER:"glowcart_customer_addresses",CONTACT_MESSAGES:"glowcart_contact_messages",NEWSLETTER:"glowcart_newsletter_subscribers",ANNOUNCEMENT_DISMISSED:"glowcart_announcement_dismissed"};function f(e,t=null,r=!1){try{let n=(r?window.sessionStorage:window.localStorage).getItem(e);if(n==null||n==="")return t;let o=JSON.parse(n);return o===null?t:o}catch(a){return console.warn(`[AUVYRA Storage] Could not read key "${e}":`,a),t}}function C(e,t,r=!1){try{return(r?window.sessionStorage:window.localStorage).setItem(e,JSON.stringify(t)),!0}catch(a){return console.error(`[AUVYRA Storage] Could not write key "${e}":`,a),!1}}function j(e){if(!e)return[];let t=f(g.CARTS_BY_USER,{}),r=t&&typeof t=="object"?t[e]:[];return Array.isArray(r)?r:[]}function K(e,t){if(!e)return!1;let r=f(g.CARTS_BY_USER,{}),a=r&&typeof r=="object"&&!Array.isArray(r)?r:{};return a[e]=Array.isArray(t)?t:[],C(g.CARTS_BY_USER,a)}function Y(e){if(!e)return[];let t=f(g.WISHLISTS_BY_USER,{}),r=t&&typeof t=="object"?t[e]:[];return Array.isArray(r)?r:[]}function J(e,t){if(!e)return!1;let r=f(g.WISHLISTS_BY_USER,{}),a=r&&typeof r=="object"&&!Array.isArray(r)?r:{};return a[e]=Array.isArray(t)?t:[],C(g.WISHLISTS_BY_USER,a)}function Q(){if(typeof document<"u"&&document.body&&document.body.hasAttribute("data-admin-page"))return"../";let e=window.location.pathname||"";return/\/admin(\/([^/]*\.html)?)?$/i.test(e)?"../":"./"}function i(e){let t=e.replace(/^\/+/,"");return`${Q()}${t}`}function D(e){if(!e)return"";if(e.startsWith("data:")||e.startsWith("http"))return e;let t=e.replace(/^\/+/,"");return`${Q()}${t}`}function P(e){return`\u20B9${(Number(e)||0).toLocaleString("en-IN")}`}function O(e,t){return!t||t<=e?0:Math.round((t-e)/t*100)}function c(e){return e==null?"":String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Z(e){return new URLSearchParams(window.location.search).get(e)}function H(e){let t=c(e?.name||"AUVYRA Edition"),r=c((e?.brand||"ATELIER").toUpperCase()),a=c(e?.subcategory||e?.category||"Beauty"),n=e?.variants?.[0]?.hex||"#C5A059",o=e?.svgShape||de(e?.subcategory||e?.category||""),u="";o==="lipstick"?u=`
      <rect x="165" y="190" width="70" height="165" rx="4" fill="#D4B575" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="174" y="145" width="52" height="50" fill="#E3C98D" stroke="#1C1B1A" stroke-width="1.5"/>
      <path d="M180 145 L180 96 C180 78 220 72 220 98 L220 145 Z" fill="${n}" stroke="#1C1B1A" stroke-width="1.5"/>
    `:o==="serum"?u=`
      <rect x="188" y="88" width="24" height="36" rx="10" fill="#1C1B1A"/>
      <rect x="174" y="120" width="52" height="22" rx="2" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="148" y="142" width="104" height="210" rx="12" fill="#D9A86C" fill-opacity="0.35" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="158" y="182" width="84" height="118" fill="#F9F7F4" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="226" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${r}</text>
      <text x="200" y="248" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${a}</text>
    `:o==="compact"?u=`
      <circle cx="200" cy="228" r="102" fill="#E8E1D5" stroke="#1C1B1A" stroke-width="1.5"/>
      <circle cx="200" cy="228" r="78" fill="${n}" fill-opacity="0.88" stroke="#1C1B1A" stroke-width="1.2"/>
      <circle cx="200" cy="228" r="78" fill="none" stroke="#F9F7F4" stroke-opacity="0.35" stroke-width="4"/>
    `:o==="perfume"?u=`
      <rect x="176" y="92" width="48" height="44" rx="2" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="132" y="136" width="136" height="206" rx="10" fill="#E7D8B5" fill-opacity="0.45" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="148" y="176" width="104" height="104" fill="#F9F7F4" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="222" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#1C1B1A">${r}</text>
      <text x="200" y="244" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">EAU DE PARFUM</text>
    `:o==="jar"?u=`
      <rect x="128" y="182" width="144" height="36" rx="6" fill="#D8C39A" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="122" y="218" width="156" height="122" rx="10" fill="#F9F7F4" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="144" y="246" width="112" height="66" fill="#EFECE6" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="276" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${r}</text>
      <text x="200" y="294" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${a}</text>
    `:o==="palette"?u=`
      <rect x="96" y="152" width="208" height="162" rx="8" fill="#E8E1D5" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="116" y="172" width="48" height="52" rx="3" fill="#D7B49E" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="176" y="172" width="48" height="52" rx="3" fill="#A67458" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="236" y="172" width="48" height="52" rx="3" fill="#7D4E3D" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="116" y="238" width="48" height="52" rx="3" fill="#C5A059" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="176" y="238" width="48" height="52" rx="3" fill="#8D5852" stroke="#1C1B1A" stroke-width="1"/>
      <rect x="236" y="238" width="48" height="52" rx="3" fill="#3D2B27" stroke="#1C1B1A" stroke-width="1"/>
    `:o==="brush"?u=`
      <path d="M180 155 C170 95 230 95 220 155 Z" fill="#8D6E63" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="184" y="155" width="32" height="44" fill="#C5A059" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="189" y="199" width="22" height="158" rx="4" fill="#1C1B1A"/>
    `:u=`
      <rect x="168" y="100" width="64" height="34" rx="4" fill="#1C1B1A"/>
      <rect x="142" y="134" width="116" height="218" rx="10" fill="#F9F7F4" stroke="#1C1B1A" stroke-width="1.5"/>
      <rect x="156" y="178" width="88" height="114" fill="#EFECE6" stroke="#DED9D0" stroke-width="1"/>
      <text x="200" y="224" text-anchor="middle" font-family="Georgia, serif" font-size="12" fill="#1C1B1A">${r}</text>
      <text x="200" y="246" text-anchor="middle" font-family="sans-serif" font-size="9" fill="#6E6A63">${a}</text>
    `;let l=`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480" width="400" height="480">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#F5F2EC"/>
          <stop offset="100%" stop-color="#E7E1D6"/>
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#bg)"/>
      <rect x="52" y="346" width="296" height="22" rx="2" fill="#DED7CA" stroke="#C8C0B1" stroke-width="1"/>
      ${u}
      <text x="200" y="424" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#1C1B1A">${t.slice(0,32)}</text>
      <text x="200" y="446" text-anchor="middle" font-family="sans-serif" font-size="10" letter-spacing="2" fill="#6E6A63">${r}</text>
    </svg>
  `.trim();return`data:image/svg+xml;charset=UTF-8,${encodeURIComponent(l)}`}function de(e){let t=e.toLowerCase();return t.includes("lipstick")||t.includes("kajal")||t.includes("liner")||t.includes("mascara")?"lipstick":t.includes("serum")||t.includes("oil")||t.includes("elixir")||t.includes("toner")||t.includes("essence")?"serum":t.includes("blush")||t.includes("compact")||t.includes("highlighter")?"compact":t.includes("palette")?"palette":t.includes("perfume")||t.includes("parfum")||t.includes("toilette")||t.includes("mist")?"perfume":t.includes("cream")||t.includes("mask")||t.includes("butter")||t.includes("scrub")||t.includes("moisturizer")?"jar":t.includes("brush")||t.includes("sponge")||t.includes("tool")||t.includes("curler")?"brush":"bottle"}function L(e,t){e&&e.addEventListener("error",()=>{e.dataset.fallbackApplied!=="true"&&(e.dataset.fallbackApplied="true",e.src=H(t))},{once:!0})}var ue=[{id:"GC-MK-001",name:"Velvet Matte Atelier Lipstick",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Lipstick",price:1250,originalPrice:1490,image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",svgShape:"lipstick",description:"Cushiony, high-pigment matte lipstick infused with rosehip seed oil and squalane for six-hour non-drying comfort.",ingredients:"Caprylic Triglyceride, Rosa Canina Seed Oil, Candelilla Wax, Tocopherol, Mineral Pigments.",variants:[{name:"Rosewood Dusk",hex:"#9E4B4B"},{name:"Terracotta Silk",hex:"#B45D47"},{name:"Velvet Crimson",hex:"#8A2431"},{name:"Bare Cashmere",hex:"#BA8576"}],stock:28,tags:["bestseller","trending"],popularity:98,rating:4.8,reviews:[{author:"Ananya R.",rating:5,date:"12 Nov 2026",comment:"Rosewood Dusk sits effortlessly without settling into lip lines."},{author:"Meera K.",rating:5,date:"28 Oct 2026",comment:"The brushed gold case feels substantial and the pigment is one-swipe opaque."}]},{id:"GC-MK-002",name:"Silk Stay Liquid Lipstick",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Liquid Lipstick",price:980,originalPrice:1150,svgShape:"lipstick",description:"Weightless whip-mousse liquid lip colour that dries down to a soft-focus suede finish without cracking.",ingredients:"Isododecane, Dimethicone, Shea Butter Esters, Vitamin E, Iron Oxides.",variants:[{name:"Spiced Fig",hex:"#7D3C45"},{name:"Warm Chai",hex:"#A36655"},{name:"Garnet Muse",hex:"#7A1F2B"}],stock:34,tags:["trending"],popularity:89,rating:4.6,reviews:[{author:"Divya S.",rating:5,date:"03 Nov 2026",comment:"Lasted through dinner cleanly in Spiced Fig."}]},{id:"GC-MK-003",name:"Luminous Skin Veil Foundation",brand:"Verve Botanics",category:"Makeup",subcategory:"Foundation",price:2150,originalPrice:2450,svgShape:"serum",description:"Buildable medium-coverage serum foundation with niacinamide and centella that melts seamlessly into warm and neutral undertones.",ingredients:"Aqua, Niacinamide, Centella Asiatica Extract, Titanium Dioxide, Squalane.",variants:[{name:"110 Ivory Warm",hex:"#E8CFB8"},{name:"220 Sand Golden",hex:"#D4AF8A"},{name:"310 Honey Olive",hex:"#B98D64"},{name:"410 Espresso Rich",hex:"#7F5337"}],stock:22,tags:["bestseller","new"],popularity:94,rating:4.7,reviews:[{author:"Priya N.",rating:5,date:"18 Nov 2026",comment:"220 Sand Golden is a true olive-golden match with zero grey cast."}]},{id:"GC-MK-004",name:"Radiant Lift Creaseless Concealer",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Concealer",price:1120,originalPrice:null,svgShape:"lipstick",description:"Serum-infused under-eye concealer with caffeine and hyaluronic spheres for natural brightening coverage.",ingredients:"Water, Caffeine, Sodium Hyaluronate, Glycerin, Silica.",variants:[{name:"Light Peach 02",hex:"#E5BF9E"},{name:"Medium Neutral 04",hex:"#C79B74"},{name:"Deep Amber 06",hex:"#946240"}],stock:19,tags:["new"],popularity:82,rating:4.5,reviews:[]},{id:"GC-MK-005",name:"Lengthening Botanical Lash Mascara",brand:"Verve Botanics",category:"Makeup",subcategory:"Mascara",price:890,originalPrice:1050,svgShape:"lipstick",description:"Smudge-resistant tubing mascara enriched with castor peptide complex for feathered, lifted lashes.",ingredients:"Aqua, Ricinus Communis Seed Oil, Carnauba Wax, Panthenol, Iron Black.",variants:[{name:"Obsidian Black",hex:"#1C1B1A"},{name:"Espresso Brown",hex:"#4A332B"}],stock:41,tags:["bestseller"],popularity:91,rating:4.7,reviews:[]},{id:"GC-MK-006",name:"Precision Silk Liquid Eyeliner",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Eyeliner",price:750,originalPrice:null,svgShape:"lipstick",description:"Ultra-fine 0.1mm calligraphy brush tip delivering waterproof satin-black definition in one stroke.",ingredients:"Aqua, Styrene Copolymer, Carbon Black, Aloe Barbadensis Leaf Juice.",variants:[{name:"Calligraphy Black",hex:"#171716"},{name:"Bronze Umber",hex:"#5A4132"}],stock:30,tags:["trending"],popularity:85,rating:4.6,reviews:[]},{id:"GC-MK-007",name:"Kohl Velvet Almond Kajal",brand:"Aurora Apothecary",category:"Makeup",subcategory:"Kajal",price:540,originalPrice:650,svgShape:"lipstick",description:"Ophthalmologist-tested intense kohl kajal formulated with sweet almond oil and camphor for sensitive waterlines.",ingredients:"Sweet Almond Oil, Beeswax, Candelilla Cera, Vitamin E, Carbon Pigment.",variants:[{name:"Deepest Kohl",hex:"#151515"},{name:"Slate Indigo",hex:"#2F3D4C"}],stock:45,tags:["bestseller"],popularity:92,rating:4.8,reviews:[{author:"Sneha M.",rating:5,date:"09 Nov 2026",comment:"Stays put on humid Mumbai mornings without stinging."}]},{id:"GC-MK-008",name:"Baked Mineral Silk Blush",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Blush",price:1380,originalPrice:1650,image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",svgShape:"compact",description:"Slow-baked mineral powder blush that imparts a sheer, sunlit flush with zero chalky fallout.",ingredients:"Mica, Simmondsia Chinensis Seed Oil, Squalane, Magnesium Stearate, Carmine-Free Pigments.",variants:[{name:"Rose Terracotta",hex:"#C67B70"},{name:"Petal Flush",hex:"#D98C94"},{name:"Apricot Glow",hex:"#D88D6D"}],stock:17,tags:["bestseller","trending"],popularity:95,rating:4.9,reviews:[{author:"Kavya T.",rating:5,date:"15 Nov 2026",comment:"Rose Terracotta looks like skin from within."}]},{id:"GC-MK-009",name:"Champagne Dew Luminizing Highlighter",brand:"Verve Botanics",category:"Makeup",subcategory:"Highlighter",price:1290,originalPrice:null,svgShape:"compact",description:"Micro-milled pearl balm-powder hybrid creating a glass-skin sheen without visible glitter particles.",ingredients:"Synthetic Fluorphlogopite, Caprylic Triglyceride, Jojoba Esters, Tocopherol.",variants:[{name:"Champagne Gold",hex:"#DFC394"},{name:"Rose Quartz",hex:"#DFB6B0"}],stock:25,tags:["new"],popularity:81,rating:4.6,reviews:[]},{id:"GC-MK-010",name:"Atelier 6-Shade Sculpt Eyeshadow Palette",brand:"Aura Cosmetics",category:"Makeup",subcategory:"Eyeshadow Palette",price:2290,originalPrice:2650,svgShape:"palette",description:"Curated warm neutral mattes and satin bronze shimmers designed for effortless day-to-evening eye looks.",ingredients:"Talc-Free Mica, Silica, Squalane, Boron Nitride, Mineral Iron Oxides.",variants:[{name:"Warm Travertine Edit",hex:"#9A6E56"}],stock:14,tags:["trending","new"],popularity:88,rating:4.8,reviews:[]},{id:"GC-MK-011",name:"Cashmere Veil Pressed Compact Powder",brand:"Verve Botanics",category:"Makeup",subcategory:"Compact Powder",price:1180,originalPrice:1350,svgShape:"compact",description:"Weightless rice-starch blurring compact that controls shine while preserving natural skin luminosity.",ingredients:"Oryza Sativa Starch, Silica, Zinc Stearate, Green Tea Extract.",variants:[{name:"Translucent Ivory",hex:"#EFE0CE"},{name:"Warm Almond",hex:"#D3B08E"}],stock:31,tags:[],popularity:79,rating:4.5,reviews:[]},{id:"GC-MK-012",name:"Satin Grip Hydrating Primer",brand:"Botanica Labs",category:"Makeup",subcategory:"Primer",price:1320,originalPrice:null,svgShape:"bottle",description:"Silicone-free hyaluronic and polyglutamic gripping primer that smooths pores and anchors makeup for 12 hours.",ingredients:"Aqua, Polyglutamic Acid, Glycerin, Hyaluronic Acid, Panthenol.",variants:[{name:"30 ml Dew Finish",hex:"#E6DDD0"}],stock:23,tags:["new"],popularity:84,rating:4.7,reviews:[]},{id:"GC-SK-013",name:"Botanical Amino Gentle Face Wash",brand:"Botanica Labs",category:"Skincare",subcategory:"Face Wash",price:680,originalPrice:790,svgShape:"bottle",description:"pH-balanced oat amino acid gel wash that lifts daily grime and SPF without stripping the moisture barrier.",ingredients:"Aqua, Sodium Cocoyl Glutamate, Avena Sativa Kernel Extract, Panthenol, Betaine.",variants:[{name:"150 ml Pump",hex:"#D8CFC2"}],stock:48,tags:["bestseller"],popularity:93,rating:4.8,reviews:[]},{id:"GC-SK-014",name:"Chamomile Velvet Milk Cleanser",brand:"Aurora Apothecary",category:"Skincare",subcategory:"Cleanser",price:820,originalPrice:null,svgShape:"bottle",description:"Soothing non-foaming cleansing milk enriched with Roman chamomile and ceramide NP for dry or reactive skin.",ingredients:"Aqua, Anthemis Nobilis Flower Water, Ceramide NP, Squalane, Glycerin.",variants:[{name:"120 ml Glass Bottle",hex:"#ECE5DA"}],stock:27,tags:[],popularity:77,rating:4.6,reviews:[]},{id:"GC-SK-015",name:"15% Vitamin C + Kakadu Plum Serum",brand:"Botanica Labs",category:"Skincare",subcategory:"Serum",price:1650,originalPrice:1950,image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",svgShape:"serum",description:"Stabilized L-ascorbic acid, ferulic acid, and Australian kakadu plum to visibly brighten dark spots and boost radiance.",ingredients:"Aqua, 3-O-Ethyl Ascorbic Acid, Terminalia Ferdinandiana Fruit Extract, Ferulic Acid, Tocopherol.",variants:[{name:"30 ml Amber Dropper",hex:"#D9933B"}],stock:36,tags:["bestseller","trending"],popularity:99,rating:4.9,reviews:[{author:"Rhea V.",rating:5,date:"14 Nov 2026",comment:"Zero oxidation after two months and noticeable glow around week three."}]},{id:"GC-SK-016",name:"Ceramide Barrier Daily Moisturizer",brand:"Botanica Labs",category:"Skincare",subcategory:"Moisturizer",price:1190,originalPrice:1390,svgShape:"jar",description:"5-ceramide cloud cream with madecassoside that calms redness and locks in 48-hour hydration.",ingredients:"Aqua, Ceramide EOP, Ceramide NP, Madecassoside, Shea Butter, Cholesterol.",variants:[{name:"50 g Ceramic Jar",hex:"#EAE4DA"}],stock:32,tags:["bestseller"],popularity:90,rating:4.8,reviews:[]},{id:"GC-SK-017",name:"Invisible Silk Fluid Sunscreen SPF 50",brand:"Verve Botanics",category:"Skincare",subcategory:"Sunscreen",price:950,originalPrice:1100,svgShape:"bottle",description:"PA++++ broad-spectrum photostable fluid with zero white cast and a breathable natural-skin finish.",ingredients:"Aqua, Tinosorb S, Uvinul A Plus, Centella Asiatica, Ectoin, Glycerin.",variants:[{name:"50 ml Travel Fluid",hex:"#F3EAD7"}],stock:52,tags:["bestseller","trending"],popularity:97,rating:4.9,reviews:[{author:"Neha P.",rating:5,date:"20 Nov 2026",comment:"No pilling under foundation and truly invisible on medium-deep skin."}]},{id:"GC-SK-018",name:"Kannauj Rose & Niacinamide Essence Toner",brand:"Botanica Labs",category:"Skincare",subcategory:"Toner",price:890,originalPrice:null,image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",svgShape:"serum",description:"Alcohol-free botanical essence toner pairing steam-distilled rose hydrosol with 4% niacinamide.",ingredients:"Rosa Damascena Flower Water, Niacinamide, Aloe Vera Juice, Panthenol.",variants:[{name:"100 ml Frosted Mist",hex:"#DFC79F"}],stock:26,tags:["new"],popularity:83,rating:4.7,reviews:[]},{id:"GC-SK-019",name:"Kaolin & Uji Matcha Detox Face Mask",brand:"Aurora Apothecary",category:"Skincare",subcategory:"Face Mask",price:1080,originalPrice:1280,svgShape:"jar",description:"Whipped French kaolin and antioxidant matcha mask that refines pores without cracking or parching.",ingredients:"Kaolin, Camellia Sinensis Leaf Powder, Bentonite, Squalane, Aloe Vera.",variants:[{name:"75 g Clay Jar",hex:"#88947A"}],stock:15,tags:[],popularity:76,rating:4.5,reviews:[]},{id:"GC-SK-020",name:"Peptide Awakening Eye Cream",brand:"Botanica Labs",category:"Skincare",subcategory:"Eye Cream",price:1350,originalPrice:null,svgShape:"jar",description:"Cooling tri-peptide and green coffee bean eye cream targeting puffiness and fine dehydration lines.",ingredients:"Aqua, Palmitoyl Tripeptide-1, Coffea Arabica Seed Extract, Niacinamide, Shea Butter.",variants:[{name:"15 ml Ceramic Pot",hex:"#E4DDD2"}],stock:20,tags:["new"],popularity:80,rating:4.6,reviews:[]},{id:"GC-SK-021",name:"Sandalwood & Rosehip Restorative Night Cream",brand:"Botanica Labs",category:"Skincare",subcategory:"Night Cream",price:1780,originalPrice:2100,image:"/src/assets/images/collection_skincare_serum_1797609848117.jpg",svgShape:"jar",description:"Rich overnight recovery balm with Mysore sandalwood oil, cold-pressed rosehip, and bakuchiol.",ingredients:"Aqua, Rosa Rubiginosa Seed Oil, Bakuchiol, Santalum Album Oil, Ceramide NP.",variants:[{name:"50 g Ceramic Jar",hex:"#DFD6C7"}],stock:18,tags:["trending","new"],popularity:87,rating:4.8,reviews:[]},{id:"GC-SK-022",name:"Gentle 5% PHA Micro-Exfoliator",brand:"Botanica Labs",category:"Skincare",subcategory:"Exfoliator",price:940,originalPrice:1120,svgShape:"serum",description:"Sensitive-skin friendly gluconolactone resurfacing fluid that smooths rough texture overnight.",ingredients:"Aqua, Gluconolactone, Propanediol, Centella Asiatica, Panthenol.",variants:[{name:"50 ml Dropper",hex:"#E5DEC9"}],stock:0,tags:[],popularity:74,rating:4.6,reviews:[]},{id:"GC-HR-023",name:"Rosemary & Cedarwood Botanical Shampoo",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Shampoo",price:990,originalPrice:1190,image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",svgShape:"bottle",description:"Sulfate-free scalp-balancing shampoo steeped with rosemary leaf hydrosol and Himalayan cedarwood.",ingredients:"Aqua, Coco-Glucoside, Rosmarinus Officinalis Oil, Cedrus Deodara Wood Oil, Hydrolyzed Wheat Protein.",variants:[{name:"350 ml Amber Bottle",hex:"#8A572A"}],stock:34,tags:["bestseller"],popularity:91,rating:4.7,reviews:[]},{id:"GC-HR-024",name:"Silk Protein & Hibiscus Repair Conditioner",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Conditioner",price:1020,originalPrice:null,svgShape:"bottle",description:"Silicone-free slip-rich conditioner that detangles instantly and seals split ends.",ingredients:"Aqua, Cetearyl Alcohol, Hibiscus Sabdariffa Extract, Hydrolyzed Silk, Argan Oil.",variants:[{name:"350 ml Amber Bottle",hex:"#E7DDD0"}],stock:29,tags:[],popularity:78,rating:4.6,reviews:[]},{id:"GC-HR-025",name:"Cold-Pressed Bhringraj & Black Sesame Hair Oil",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Hair Oil",price:1150,originalPrice:1350,svgShape:"serum",description:"Traditional slow-infused pre-wash scalp elixir formulated to nourish follicles and restore natural lustre.",ingredients:"Sesamum Indicum Seed Oil, Eclipta Alba Extract, Cocos Nucifera Oil, Rosemary Oil.",variants:[{name:"100 ml Glass Bottle",hex:"#9E7334"}],stock:40,tags:["bestseller","trending"],popularity:89,rating:4.8,reviews:[]},{id:"GC-HR-026",name:"Moroccan Argan & Jojoba Hair Serum",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Hair Serum",price:1290,originalPrice:1490,image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",svgShape:"serum",description:"Featherweight leave-in shine serum that tames frizz and shields strands up to 220\xB0C heat.",ingredients:"Argania Spinosa Kernel Oil, Simmondsia Chinensis Oil, Hemisqualane, Vitamin E.",variants:[{name:"100 ml Frosted Pump",hex:"#DFC697"}],stock:24,tags:["trending"],popularity:86,rating:4.8,reviews:[]},{id:"GC-HR-027",name:"Shea Butter & Avocado Deep Hair Mask",brand:"Aurora Apothecary",category:"Haircare",subcategory:"Hair Mask",price:1340,originalPrice:1580,image:"/src/assets/images/collection_haircare_ritual_1797609848296.jpg",svgShape:"jar",description:"Intensive weekly conditioning mask with unrefined shea and cold-pressed avocado oil for dry curls and coils.",ingredients:"Aqua, Butyrospermum Parkii Butter, Persea Gratissima Oil, Panthenol, Keratin Amino Acids.",variants:[{name:"200 g Stoneware Jar",hex:"#DDD6CA"}],stock:21,tags:["new"],popularity:82,rating:4.7,reviews:[]},{id:"GC-HR-028",name:"Sea Salt & Aloe Texture Styling Mist",brand:"Verve Botanics",category:"Haircare",subcategory:"Styling Products",price:790,originalPrice:null,svgShape:"bottle",description:"Alcohol-free botanical wave spray adding airy volume and touchable hold without crunch.",ingredients:"Aqua, Maris Sal, Aloe Barbadensis Juice, Glycerin, White Tea Extract.",variants:[{name:"150 ml Fine Mist",hex:"#E3DED3"}],stock:27,tags:[],popularity:73,rating:4.4,reviews:[]},{id:"GC-FR-029",name:"Aurae Amber & White Iris Eau de Parfum",brand:"Maison Aurae",category:"Fragrance",subcategory:"Eau de Parfum",price:4250,originalPrice:4800,image:"/src/assets/images/collection_fragrance_parfum_1797609849046.jpg",svgShape:"perfume",description:"Warm Florentine iris, golden ambergris accord, and velvety sandalwood macerated for 12 weeks.",ingredients:"Alcohol Denat., Parfum (Fragrance), Aqua, Linalool, Limonene, Coumarin.",variants:[{name:"50 ml Flacon",hex:"#D9BC7E"},{name:"100 ml Signature Flacon",hex:"#C5A059"}],stock:16,tags:["bestseller","trending"],popularity:96,rating:4.9,reviews:[{author:"Tara S.",rating:5,date:"19 Nov 2026",comment:"Intimate, warm, and lingers gracefully on cashmere scarves for days."}]},{id:"GC-FR-030",name:"Eclipse Vetiver & Bergamot Perfume",brand:"Maison Aurae",category:"Fragrance",subcategory:"Perfume",price:3890,originalPrice:4400,image:"/src/assets/images/hero_glowcart_editorial_1797609846415.jpg",svgShape:"perfume",description:"Sunlit Calabrian bergamot layered over smoky Haitian vetiver and dry cedarwood.",ingredients:"Alcohol Denat., Parfum, Aqua, Citral, Geraniol, Vetiveria Zizanoides Root Oil.",variants:[{name:"50 ml Travertine Cap",hex:"#D6C28F"}],stock:12,tags:["new"],popularity:88,rating:4.8,reviews:[]},{id:"GC-FR-031",name:"Neroli Morning Eau de Toilette",brand:"Maison Aurae",category:"Fragrance",subcategory:"Eau de Toilette",price:2650,originalPrice:null,svgShape:"perfume",description:"Crisp orange blossom, crushed petitgrain leaf, and clean linen musk crafted for daytime wear.",ingredients:"Alcohol Denat., Parfum, Aqua, Citrus Aurantium Amara Flower Oil.",variants:[{name:"75 ml Clear Flacon",hex:"#EAE0C8"}],stock:22,tags:[],popularity:79,rating:4.6,reviews:[]},{id:"GC-FR-032",name:"Warm Vanilla & White Musk Body Mist & Deo",brand:"Maison Aurae",category:"Fragrance",subcategory:"Body Mist",price:1120,originalPrice:1350,svgShape:"perfume",description:"Layerable botanical body mist paired with a gentle aluminum-free magnesium deodorant.",ingredients:"Aqua, Aloe Hydrosol, Natural Fragrance Blend, Magnesium Hydroxide, Glycerin.",variants:[{name:"150 ml Mist + 50 ml Roll-On",hex:"#DFC7A5"}],stock:35,tags:["trending"],popularity:84,rating:4.5,reviews:[]},{id:"GC-BB-033",name:"Oat Milk & Wild Honey Body Wash",brand:"Aurora Apothecary",category:"Bath & Body",subcategory:"Body Wash",price:780,originalPrice:890,svgShape:"bottle",description:"Creamy soap-free shower gel infused with colloidal oat milk and forest honey.",ingredients:"Aqua, Sodium Lauroyl Sarcosinate, Avena Sativa Flour, Mel (Honey), Glycerin.",variants:[{name:"300 ml Bottle",hex:"#E4D4BA"}],stock:38,tags:[],popularity:80,rating:4.7,reviews:[]},{id:"GC-BB-034",name:"Whipped Shea & Saffron Body Butter",brand:"Aurora Apothecary",category:"Bath & Body",subcategory:"Body Butter",price:1240,originalPrice:1450,svgShape:"jar",description:"Velvety whipped body butter and silk lotion blend enriched with Kashmiri saffron and sweet almond.",ingredients:"Butyrospermum Parkii Butter, Prunus Amygdalus Oil, Crocus Sativus Extract, Tocopherol.",variants:[{name:"200 g Body Butter Jar",hex:"#E7CFA1"}],stock:25,tags:["bestseller"],popularity:87,rating:4.8,reviews:[]},{id:"GC-BB-035",name:"Roasted Espresso Body Scrub & Hand Cream Set",brand:"Solstice Atelier",category:"Bath & Body",subcategory:"Body Scrub",price:1180,originalPrice:1400,svgShape:"jar",description:"Finely ground Arabica coffee & raw cane polish paired with a 15% shea restorative hand cream.",ingredients:"Sucrose, Coffea Arabica Seed Powder, Cocos Nucifera Oil, Shea Butter.",variants:[{name:"200 g Scrub + 50 ml Cream",hex:"#7A5944"}],stock:19,tags:["new"],popularity:75,rating:4.6,reviews:[]},{id:"GC-BB-036",name:"Silk Almond & Neroli Body Lotion",brand:"Aurora Apothecary",category:"Bath & Body",subcategory:"Body Lotion",price:920,originalPrice:1080,svgShape:"bottle",description:"Fast-absorbing daily body lotion formulated with sweet almond milk, neroli water, and ceramide lipids.",ingredients:"Aqua, Prunus Amygdalus Dulcis Oil, Citrus Aurantium Flower Water, Ceramide NP, Glycerin.",variants:[{name:"250 ml Pump Bottle",hex:"#EDE4D3"}],stock:30,tags:["new"],popularity:81,rating:4.7,reviews:[]},{id:"GC-TL-036",name:"Artisan 6-Piece Vegan Brush Collection",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Makeup Brushes",price:2490,originalPrice:2950,image:"/src/assets/images/collection_makeup_atelier_1797609848838.jpg",svgShape:"brush",description:"Hand-sculpted ultra-soft Taklon bristle brushes with weighted brushed-champagne ferrules and linen roll.",ingredients:"Synthetic Taklon Bristles, Anodized Aluminum Ferrule, FSC Birch Handle.",variants:[{name:"Champagne & Birch Set",hex:"#C5A059"}],stock:14,tags:["bestseller","trending"],popularity:92,rating:4.9,reviews:[]},{id:"GC-TL-037",name:"Velvet Microfiber Beauty Sponge Duo",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Beauty Sponges",price:690,originalPrice:820,svgShape:"compact",description:"Latex-free dual-density complexion sponges that expand with water for zero-streak foundation blending.",ingredients:"Hydrophilic Polyurethane Foam (Latex-Free).",variants:[{name:"Warm Sand & Terracotta Duo",hex:"#C8A592"}],stock:44,tags:[],popularity:83,rating:4.7,reviews:[]},{id:"GC-TL-038",name:"Precision Eyelash Curler & Quartz Facial Tool",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Facial Tools",price:1450,originalPrice:1700,svgShape:"brush",description:"Ergonomic pinch-free stainless eyelash curler paired with a hand-carved rose quartz lymphatic gua sha.",ingredients:"Brushed Stainless Steel, Medical Silicone Pad, Natural Rose Quartz.",variants:[{name:"Rose Quartz + Brushed Steel",hex:"#DFB6B2"}],stock:18,tags:["new"],popularity:79,rating:4.6,reviews:[]},{id:"GC-TL-039",name:"Woven Linen Vanity Pouch & Beauty Accessories",brand:"Solstice Atelier",category:"Beauty Tools",subcategory:"Beauty Accessories",price:880,originalPrice:null,svgShape:"compact",description:"Structured raw linen travel pouch with brass zip pull and reusable organic cotton cleansing pads.",ingredients:"100% Unbleached Belgian Linen, Organic Cotton Flannel, Brushed Brass Hardware.",variants:[{name:"Warm Travertine Linen",hex:"#DDD6C9"}],stock:26,tags:[],popularity:76,rating:4.7,reviews:[]}];function X(e){return e.map(t=>{let r=H(t);return{...t,image:t.image||r,gallery:t.image?[t.image,r]:[r]}})}function _(){let e=f(g.PRODUCTS,null);if(Array.isArray(e)&&e.length>0)return X(e);let t=X(ue);return C(g.PRODUCTS,t),t}function I(e){return e&&_().find(r=>r.id===e)||null}function te(){let e=f(g.SESSION,null,!0)||f(g.SESSION,null,!1);return e&&e.customerId?e.customerId:null}function me(){window.dispatchEvent(new CustomEvent("glowcart:cart-updated"))}function ae(){let e=te();if(e)return j(e);let t=f(g.GUEST_CART,[]);return Array.isArray(t)?t:[]}function ge(e){let t=te();t?K(t,e):C(g.GUEST_CART,e),me()}function T(e,t=1,r=null){let a=I(e);if(!a)return{ok:!1,message:"Product could not be found."};if(a.stock<=0)return{ok:!1,message:"This item is currently out of stock."};let n=r||(a.variants&&a.variants[0]?a.variants[0].name:"Standard"),o=Math.max(1,parseInt(t,10)||1),u=[...ae()],l=u.findIndex(h=>h.productId===e&&h.variant===n);if(l>=0){let h=u[l].quantity+o;if(h>a.stock)return{ok:!1,message:`Only ${a.stock} unit(s) available in stock for ${a.name}.`};u[l]={...u[l],quantity:h}}else{if(o>a.stock)return{ok:!1,message:`Only ${a.stock} unit(s) available in stock for ${a.name}.`};u.push({productId:e,variant:n,quantity:o,addedAt:new Date().toISOString()})}return ge(u),{ok:!0,message:`${a.name} added to your bag.`,cart:u}}function U(){return he().reduce((e,t)=>e+(Number(t.quantity)||0),0)}function he(){let e=ae(),t=[];for(let r of e){let a=I(r.productId);if(!a)continue;let n=Math.min(Math.max(1,r.quantity),Math.max(1,a.stock));t.push({...r,quantity:n,product:a,lineTotal:a.price*n,lineOriginalTotal:(a.originalPrice||a.price)*n,inStock:a.stock>=r.quantity&&a.stock>0})}return t}function re(){let e=f(g.SESSION,null,!0)||f(g.SESSION,null,!1);return e&&e.customerId?e.customerId:null}function pe(){window.dispatchEvent(new CustomEvent("glowcart:wishlist-updated"))}function q(){let e=re();if(e)return Y(e);let t=f(g.GUEST_WISHLIST,[]);return Array.isArray(t)?t:[]}function fe(e){let t=re();t?J(t,e):C(g.GUEST_WISHLIST,e),pe()}function F(e){return q().includes(e)}function N(e){let t=I(e);if(!t)return{ok:!1,added:!1,message:"Product not found."};let r=[...q()],a=r.indexOf(e),n=!1;return a>=0?r.splice(a,1):(r.push(e),n=!0),fe(r),{ok:!0,added:n,message:n?`${t.name} saved to your wishlist.`:`${t.name} removed from your wishlist.`}}function W(){return q().filter(e=>!!I(e)).length}function ye(){let e=f(g.USERS,[]);return Array.isArray(e)?e:[]}function be(){return f(g.SESSION,null,!0)||f(g.SESSION,null,!1)}function R(){let e=be();if(!e||!e.customerId)return null;let r=ye().find(a=>a.customerId===e.customerId);return r?ve(r):null}function ve(e){if(!e)return null;let{passwordHash:t,...r}=e;return r}function we(){let e=document.getElementById("gc-toast-region");return e||(e=document.createElement("div"),e.id="gc-toast-region",e.className="toast-region",e.setAttribute("aria-live","polite"),e.setAttribute("aria-atomic","true"),document.body.appendChild(e)),e}function A(e,t="default",r=3400){let a=we(),n=document.createElement("div");n.className=`toast ${t==="error"?"toast-error":""}`,n.setAttribute("role","status");let o=document.createElement("span");o.textContent=e;let u=document.createElement("button");u.type="button",u.className="toast-close",u.setAttribute("aria-label","Dismiss notification"),u.textContent="\xD7",u.addEventListener("click",()=>n.remove()),n.appendChild(o),n.appendChild(u),a.appendChild(n),window.setTimeout(()=>{n.parentNode&&n.remove()},r)}function ne(e=""){let t=document.getElementById("site-header-mount");if(!t)return;let r=R(),a=U(),n=W(),o=r?i("account.html"):i("login.html"),u=r?r.fullName.split(" ")[0]:"Account",l=f(g.ANNOUNCEMENT_DISMISSED,!1,!0),h=[{key:"home",label:"Home",href:i("index.html")},{key:"shop",label:"Shop",href:i("products.html")},{key:"categories",label:"Categories",href:i("categories.html")},{key:"brands",label:"Brands",href:i("brands.html")},{key:"offers",label:"Offers",href:i("offers.html")}],b=l?"":`
      <div class="announcement-bar" id="gc-announcement">
        <span>Free shipping above \u20B9999 \xB7 Code <strong>GLOW15</strong> for 15% off orders \u20B91,200+ <a href="${i("offers.html")}">View Offers</a></span>
        <button type="button" class="announcement-close" id="gc-announcement-close" aria-label="Dismiss announcement">\xD7</button>
      </div>
    `;t.innerHTML=`
    ${b}
    <header class="site-header">
      <div class="container header-inner">
        <div class="header-left">
          <button type="button" class="mobile-menu-toggle" id="gc-mobile-menu-btn" aria-label="Open navigation menu" aria-expanded="false">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          </button>
          <a href="${i("index.html")}" class="brand-wordmark">AUVYRA</a>
        </div>

        <nav class="desktop-nav" aria-label="Primary navigation">
          ${h.map(p=>`<a href="${p.href}" class="nav-link ${e===p.key?"is-active":""}">${p.label}</a>`).join("")}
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

          <a href="${o}" class="icon-action" id="gc-header-account-link" aria-label="Customer account">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span class="icon-label" id="gc-header-account-label">${c(u)}</span>
          </a>

          <a href="${i("wishlist.html")}" class="icon-action" aria-label="Wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span class="icon-label">Wishlist</span>
            <span class="icon-count" id="gc-wishlist-count">${n}</span>
          </a>

          <a href="${i("cart.html")}" class="icon-action" aria-label="Shopping Bag">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            <span class="icon-label">Bag</span>
            <span class="icon-count" id="gc-cart-count">${a}</span>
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
          <a href="${o}">${r?"My Account":"Sign In / Register"}</a>
          <a href="${i("wishlist.html")}">Wishlist (${n})</a>
          <a href="${i("cart.html")}">Shopping Bag (${a})</a>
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
      <a href="${o}" class="mobile-bottom-link ${e==="account"?"is-active":""}">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
        <span>Account</span>
      </a>
    </nav>
  `;let k=new URLSearchParams(window.location.search);if(k.get("loggedOut")==="1"){A("You have signed out cleanly. Your saved profile and bag remain safe."),k.delete("loggedOut");let p=k.toString(),y=`${window.location.pathname}${p?`?${p}`:""}`;window.history.replaceState({},"",y)}let d=document.getElementById("gc-announcement-close");d&&d.addEventListener("click",()=>{C(g.ANNOUNCEMENT_DISMISSED,!0,!0);let p=document.getElementById("gc-announcement");p&&p.remove()});let m=document.getElementById("gc-mobile-drawer"),v=document.getElementById("gc-mobile-menu-btn"),w=document.getElementById("gc-drawer-close"),$=document.getElementById("gc-drawer-backdrop"),M=p=>{m&&(m.classList.toggle("is-open",p),m.setAttribute("aria-hidden",String(!p)),v&&v.setAttribute("aria-expanded",String(p)))};v&&v.addEventListener("click",()=>M(!0)),w&&w.addEventListener("click",()=>M(!1)),$&&$.addEventListener("click",()=>M(!1)),ie("gc-header-search-input","gc-search-suggestions","gc-header-search-wrap"),ie("gc-mobile-bar-search-input","gc-mobile-bar-search-suggestions","gc-mobile-bar-search-wrap");let x=p=>{p&&(p.classList.remove("is-popping"),p.offsetWidth,p.classList.add("is-popping"))},E=p=>{let y=document.getElementById("gc-cart-count"),S=document.getElementById("gc-wishlist-count"),V=document.getElementById("gc-header-account-link"),z=document.getElementById("gc-header-account-label");y&&(y.textContent=String(U()),p?.type==="glowcart:cart-updated"&&x(y)),S&&(S.textContent=String(W()),p?.type==="glowcart:wishlist-updated"&&x(S));let G=R();V&&(V.href=G?i("account.html"):i("login.html")),z&&(z.textContent=G?G.fullName.split(" ")[0]:"Account")};window.addEventListener("glowcart:cart-updated",E),window.addEventListener("glowcart:wishlist-updated",E),window.addEventListener("glowcart:auth-updated",E)}function ie(e,t,r){let a=document.getElementById(e),n=document.getElementById(t),o=document.getElementById(r);if(!a||!n||!o)return;let u=l=>{let h=l.trim().toLowerCase();if(h.length<1){n.classList.remove("is-open"),n.innerHTML="";return}let k=_().filter(m=>m.name.toLowerCase().includes(h)||m.brand.toLowerCase().includes(h)||m.category.toLowerCase().includes(h)||m.subcategory.toLowerCase().includes(h)).slice(0,6);if(k.length===0){n.innerHTML='<div class="suggestion-item"><span class="muted">No instant matches \u2014 press Enter to search catalog</span></div>',n.classList.add("is-open");return}n.innerHTML="",k.forEach(m=>{let v=document.createElement("a");v.className="suggestion-item",v.href=`${i("product-details.html")}?id=${encodeURIComponent(m.id)}`;let w=document.createElement("img");w.className="suggestion-thumb",w.src=D(m.image),w.alt=m.name,w.loading="lazy",w.referrerPolicy="no-referrer",L(w,m);let $=document.createElement("div");$.className="suggestion-meta",$.innerHTML=`
        <div class="suggestion-name">${c(m.name)}</div>
        <div class="suggestion-sub">${c(m.brand)} \xB7 ${P(m.price)}</div>
      `,v.appendChild(w),v.appendChild($),n.appendChild(v)});let d=document.createElement("a");d.className="suggestion-item",d.href=`${i("search.html")}?q=${encodeURIComponent(l.trim())}`,d.innerHTML=`<strong style="font-size:0.8125rem;">View all results for "${c(l.trim())}" \u2192</strong>`,n.appendChild(d),n.classList.add("is-open")};a.addEventListener("input",l=>u(l.target.value)),a.addEventListener("focus",l=>{l.target.value.trim()&&u(l.target.value)}),document.addEventListener("click",l=>{o.contains(l.target)||n.classList.remove("is-open")})}function se(e){let t=String(e||"").trim();return/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)}function oe(){let e=document.getElementById("site-footer-mount");if(!e)return;let r=R()?i("account.html"):i("login.html");e.innerHTML=`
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
              <li><a href="${r}">My Account</a></li>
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
  `;let a=document.getElementById("gc-footer-newsletter"),n=document.getElementById("gc-newsletter-email"),o=document.getElementById("gc-newsletter-feedback");a&&n&&a.addEventListener("submit",u=>{u.preventDefault();let l=n.value.trim().toLowerCase();if(!se(l)){o&&(o.textContent="Please enter a valid email address.");return}let h=f(g.NEWSLETTER,[]),b=Array.isArray(h)?h:[];if(b.includes(l)){o&&(o.textContent="This email is already subscribed in this browser demo."),A("Already subscribed to Atelier Notes.");return}b.push(l),C(g.NEWSLETTER,b),n.value="",o&&(o.textContent="Subscribed in local browser demo. Welcome code: GLOW15."),A("Subscribed to AUVYRA Atelier Notes.")})}function Se(e,t={}){let{showBuyNow:r=!1,badgeOverride:a=""}=t,n=document.createElement("article");n.className="product-card",n.dataset.productId=e.id;let o=`${i("product-details.html")}?id=${encodeURIComponent(e.id)}`,u=`${i("products.html")}?brand=${encodeURIComponent(e.brand)}`,l=O(e.price,e.originalPrice),h=F(e.id),b=e.stock<=0,k=Array.isArray(e.reviews)?e.reviews.length:0,d=(e.variants||[]).slice(0,4).map(y=>`<span class="swatch-dot" style="background-color:${c(y.hex||"#C5A059")}" title="${c(y.name)}"></span>`).join(""),m="",v="neutral";b?(m="Sold Out",v="muted"):a?(m=a,v=a==="SALE"?"accent":"dark"):e.tags&&e.tags.includes("bestseller")?(m="Bestseller",v="dark"):e.tags&&e.tags.includes("new")?(m="New",v="accent"):l>=15&&(m=`${l}% Off`,v="accent");let w=e.rating?e.rating.toFixed(1):"4.6",$=k>0?`(${k})`:"Verified";n.innerHTML=`
    <div class="product-card-media">
      <a href="${o}" class="product-card-media-link" aria-label="${c(e.name)}">
        <img
          src="${D(e.image)}"
          alt="${c(e.name)} by ${c(e.brand)}"
          loading="lazy"
          decoding="async"
          referrerpolicy="no-referrer"
        />
      </a>
      ${m?`<span class="product-card-badge badge-${v}">${c(m)}</span>`:""}
      <button
        type="button"
        class="product-card-wish ${h?"is-active":""}"
        aria-label="${h?"Remove from wishlist":"Add to wishlist"}"
        aria-pressed="${h}"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="${h?"currentColor":"none"}" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
        </svg>
      </button>
    </div>

    <div class="product-card-body">
      <div class="product-card-meta">
        <a href="${u}" class="product-card-brand">${c(e.brand)}</a>
        <span class="product-card-category">${c(e.subcategory||e.category)}</span>
      </div>

      <a href="${o}" class="product-card-title">${c(e.name)}</a>

      <div class="product-card-rating" aria-label="Rated ${w} out of 5">
        <span class="rating-star" aria-hidden="true">\u2605</span>
        <span class="rating-score">${w}</span>
        <span class="rating-reviews">${c($)}</span>
      </div>

      ${e.variants&&e.variants.length>0?`<div class="product-swatches" aria-label="Available variants">${d}</div>`:""}

      <div class="product-card-pricing">
        <span class="price-current">${P(e.price)}</span>
        ${e.originalPrice&&e.originalPrice>e.price?`<span class="price-original">${P(e.originalPrice)}</span>`:""}
        ${l>0?`<span class="price-discount">(${l}% off)</span>`:""}
      </div>

      <div class="product-card-actions">
        <button type="button" class="btn btn-primary btn-sm gc-add-cart-btn" ${b?"disabled":""}>
          ${b?"Out of Stock":"Add to Cart"}
        </button>
        ${r&&!b?'<button type="button" class="btn btn-subtle btn-sm gc-buy-now-btn">Buy Now</button>':`<a href="${o}" class="btn btn-subtle btn-sm product-card-view-link">View</a>`}
      </div>
    </div>
  `;let M=n.querySelector("img");L(M,e);let x=n.querySelector(".product-card-wish");x&&x.addEventListener("click",()=>{let y=N(e.id);if(y.ok){x.classList.toggle("is-active",y.added),x.setAttribute("aria-pressed",String(y.added)),x.setAttribute("aria-label",y.added?"Remove from wishlist":"Add to wishlist"),x.classList.remove("is-popping"),x.offsetWidth,x.classList.add("is-popping");let S=x.querySelector("svg");S&&S.setAttribute("fill",y.added?"currentColor":"none"),A(y.message)}});let E=n.querySelector(".gc-add-cart-btn");E&&!b&&E.addEventListener("click",()=>{let y=e.variants&&e.variants[0]?e.variants[0].name:null,S=T(e.id,1,y);A(S.message,S.ok?"default":"error"),S.ok&&(E.classList.add("is-added"),E.textContent="Added \u2713",window.setTimeout(()=>{document.body.contains(E)&&(E.classList.remove("is-added"),E.textContent="Add to Cart")},1100))});let p=n.querySelector(".gc-buy-now-btn");return p&&!b&&p.addEventListener("click",()=>{let y=e.variants&&e.variants[0]?e.variants[0].name:null,S=T(e.id,1,y);if(!S.ok){A(S.message,"error");return}window.location.href=i("checkout.html")}),n}function le(e,t,r="No products found.",a={}){if(!e)return;if(e.innerHTML="",!t||t.length===0){e.innerHTML=`
      <div class="empty-state" style="grid-column:1 / -1;">
        <h2>No matching products</h2>
        <p>${c(r)}</p>
        <a href="${i("products.html")}" class="btn btn-primary">Browse All Products</a>
      </div>
    `;return}let n=document.createDocumentFragment();t.forEach(o=>{n.appendChild(Se(o,a))}),e.appendChild(n)}ne("shop");oe();var B=document.getElementById("pdp-main-container"),ce=document.getElementById("pdp-related-grid"),Ce=Z("id"),s=I(Ce);if(s){document.title=`${s.name} \u2014 AUVYRA`;let e=s.variants&&s.variants[0]?s.variants[0].name:"Standard",t=1,r=O(s.price,s.originalPrice),a=s.stock<=0,n=F(s.id),o=s.gallery&&s.gallery.length?s.gallery:[s.image],u=Array.isArray(s.reviews)&&s.reviews.length>0?`
        <section style="margin-top:3.5rem;padding-top:2.5rem;border-top:1px solid var(--border-hairline);">
          <span class="eyebrow">Verified Sample Reviews</span>
          <h2 style="margin-bottom:1.25rem;">Customer Notes (${s.reviews.length})</h2>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1rem;">
            ${s.reviews.map(l=>`
              <article style="background:var(--bg-surface);border:1px solid var(--border-hairline);border-radius:var(--radius-sm);padding:1.25rem;">
                <div style="display:flex;justify-content:space-between;font-size:0.8125rem;margin-bottom:0.5rem;">
                  <strong>${c(l.author)}</strong>
                  <span class="muted">${c(l.date)} \xB7 ${l.rating}/5 \u2605</span>
                </div>
                <p style="margin:0;font-size:0.9rem;">${c(l.comment)}</p>
              </article>
            `).join("")}
          </div>
        </section>
      `:"";if(B){B.innerHTML=`
      <nav class="breadcrumbs" aria-label="Breadcrumb">
        <a href="${i("index.html")}">Home</a>
        <span aria-hidden="true">/</span>
        <a href="${i(`products.html?category=${encodeURIComponent(s.category)}`)}">${c(s.category)}</a>
        <span aria-hidden="true">/</span>
        <span>${c(s.name)}</span>
      </nav>

      <div class="pdp-grid">
        <div class="pdp-gallery">
          <div class="pdp-main-image">
            <img id="pdp-main-img" src="${D(o[0])}" alt="${c(s.name)}" referrerpolicy="no-referrer" />
          </div>
          <div class="pdp-thumbs" id="pdp-thumbs">
            ${o.map((d,m)=>`
              <button type="button" class="pdp-thumb ${m===0?"is-active":""}" data-src="${D(d)}" aria-label="View product angle ${m+1}">
                <img src="${D(d)}" alt="${c(s.name)} preview ${m+1}" referrerpolicy="no-referrer" />
              </button>
            `).join("")}
          </div>
        </div>

        <div class="pdp-purchase-box">
          <div>
            <a href="${i(`products.html?brand=${encodeURIComponent(s.brand)}`)}" class="eyebrow" style="text-decoration:underline;">
              ${c(s.brand)}
            </a>
            <h1 style="font-size:clamp(1.85rem,3vw,2.65rem);margin-bottom:0.5rem;">${c(s.name)}</h1>
            <div class="muted" style="font-size:0.875rem;">
              ${c(s.category)} \xB7 ${c(s.subcategory)}
              ${s.rating?` \xB7 ${s.rating.toFixed(1)} \u2605`:""}
            </div>
          </div>

          <div style="display:flex;align-items:baseline;gap:0.75rem;" class="tabular-nums">
            <span style="font-size:1.65rem;font-weight:600;">${P(s.price)}</span>
            ${s.originalPrice&&s.originalPrice>s.price?`<span class="price-original" style="font-size:1rem;">${P(s.originalPrice)}</span>`:""}
            ${r>0?`<span class="price-discount" style="font-size:0.9rem;">Save ${r}%</span>`:""}
          </div>

          <p style="margin:0;">${c(s.description)}</p>

          <div>
            <div style="font-size:0.8125rem;font-weight:600;margin-bottom:0.5rem;">
              Shade / Edition: <span id="pdp-selected-variant" class="muted" style="font-weight:500;">${c(e)}</span>
            </div>
            <div class="variant-list" id="pdp-variants">
              ${(s.variants||[]).map((d,m)=>`
                <button type="button" class="variant-btn ${m===0?"is-active":""}" data-variant="${c(d.name)}">
                  <span class="swatch-dot" style="background-color:${c(d.hex||"#C5A059")}"></span>
                  <span>${c(d.name)}</span>
                </button>
              `).join("")}
            </div>
          </div>

          <div style="display:flex;align-items:center;gap:1.25rem;flex-wrap:wrap;">
            <div class="qty-stepper" aria-label="Quantity selector">
              <button type="button" id="pdp-qty-dec" aria-label="Decrease quantity" ${a?"disabled":""}>\u2212</button>
              <span id="pdp-qty-val">1</span>
              <button type="button" id="pdp-qty-inc" aria-label="Increase quantity" ${a?"disabled":""}>+</button>
            </div>
            <span style="font-size:0.85rem;font-weight:500;color:${a?"var(--state-error)":"var(--state-success)"};">
              ${a?"Currently out of stock":`In stock (${s.stock} available)`}
            </span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:0.75rem;">
            <button type="button" id="pdp-add-cart" class="btn btn-primary" ${a?"disabled":""}>
              ${a?"Out of Stock":"Add to Cart"}
            </button>
            <button type="button" id="pdp-buy-now" class="btn btn-accent" ${a?"disabled":""}>
              Buy Now
            </button>
          </div>

          <button type="button" id="pdp-wishlist-btn" class="btn btn-secondary">
            ${n?"Saved in Wishlist":"Add to Wishlist"}
          </button>

          <div class="pdp-details-tabs">
            <div class="pdp-spec-block">
              <h3>Product Information</h3>
              <p class="muted" style="font-size:0.875rem;margin:0;">
                SKU: <span class="mono">${c(s.id)}</span> \xB7 Cruelty-free formulation \xB7 Free shipping above \u20B9999.
              </p>
            </div>
            ${s.ingredients?`
              <div class="pdp-spec-block">
                <h3>Key Ingredients</h3>
                <p class="muted" style="font-size:0.875rem;margin:0;">${c(s.ingredients)}</p>
              </div>
            `:""}
          </div>
        </div>
      </div>

      ${u}
    `;let l=document.getElementById("pdp-main-img");L(l,s),B.querySelectorAll(".pdp-thumb img").forEach(d=>L(d,s)),B.querySelectorAll(".pdp-thumb").forEach(d=>{d.addEventListener("click",()=>{B.querySelectorAll(".pdp-thumb").forEach(m=>m.classList.remove("is-active")),d.classList.add("is-active"),l&&(l.src=d.dataset.src)})});let h=document.getElementById("pdp-selected-variant");B.querySelectorAll(".variant-btn").forEach(d=>{d.addEventListener("click",()=>{B.querySelectorAll(".variant-btn").forEach(m=>m.classList.remove("is-active")),d.classList.add("is-active"),e=d.dataset.variant,h&&(h.textContent=e)})});let b=document.getElementById("pdp-qty-val");document.getElementById("pdp-qty-dec")?.addEventListener("click",()=>{t=Math.max(1,t-1),b&&(b.textContent=String(t))}),document.getElementById("pdp-qty-inc")?.addEventListener("click",()=>{t=Math.min(s.stock,t+1),b&&(b.textContent=String(t))}),document.getElementById("pdp-add-cart")?.addEventListener("click",()=>{let d=T(s.id,t,e);A(d.message,d.ok?"default":"error")}),document.getElementById("pdp-buy-now")?.addEventListener("click",()=>{let d=T(s.id,t,e);if(!d.ok){A(d.message,"error");return}window.location.href=i("checkout.html")});let k=document.getElementById("pdp-wishlist-btn");k?.addEventListener("click",()=>{let d=N(s.id);d.ok&&(k.textContent=d.added?"Saved in Wishlist":"Add to Wishlist",A(d.message))})}if(ce){let l=_().filter(h=>h.category===s.category&&h.id!==s.id).slice(0,4);le(ce,l)}}else{B&&(B.innerHTML=`
      <div class="empty-state">
        <span class="eyebrow">Catalogue Lookup</span>
        <h1>Product not found</h1>
        <p>The beauty essential you requested could not be found or may have been removed from the showcase.</p>
        <a href="${i("products.html")}" class="btn btn-primary">Back to Shopping</a>
      </div>
    `);let e=document.getElementById("pdp-related-section");e&&(e.style.display="none")}})();
