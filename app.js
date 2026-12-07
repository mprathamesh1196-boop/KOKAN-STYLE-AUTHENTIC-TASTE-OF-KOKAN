const products=[
{id:1,name:"आंबा आणि फळे",cat:"Fruits",price:900,unit:"डझन",tag:"SEASONAL FAVOURITE",desc:"हापूस आंबा, पायरी, फणस आणि कोकम.",img:"assets/konkan-mango.jpg"},
{id:2,name:"काजू",cat:"Dry Fruits",price:350,unit:"२५० ग्रॅम",tag:"POPULAR",desc:"कोकणातील निवडक दर्जेदार काजू.",img:"assets/cashew-plain-premium.png"},
{id:3,name:"कोकम सरबत",cat:"Kokum Sarbat",price:190,unit:"५०० मिली",tag:"KOKUM SHERBET",desc:"कोकमापासून तयार केलेले पारंपरिक आंबट-गोड सरबत.",img:"assets/sherbet-kokum.png"},
{id:4,name:"मालवणी मसाला",cat:"Spices",spiceOnly:true,price:180,unit:"१०० ग्रॅम",tag:"MALVANI MASALA",desc:"कोकणातील पारंपरिक मालवणी मसाला.",img:"assets/spice-malvani.png"},
{id:5,name:"नारळ तेल",homeName:"तेल",cat:"Coconut Oil",price:260,unit:"५०० मिली",tag:"EVERYDAY ESSENTIAL",desc:"कोकणातील खोबरेल तेल.",img:"assets/oil-coconut-kokan-swodh.png"},
{id:6,name:"हस्तकला आणि इतर वस्तू",cat:"Handicrafts",price:550,unit:"१ नग",tag:"HANDMADE",desc:"गावठी वस्तू, लाकडी वस्तू आणि स्थानिक कला.",img:"assets/konkan-handicrafts.jpg"},
{id:7,name:"रतांबे",cat:"Fruits",fruitOnly:true,price:160,unit:"१ किलो",tag:"KONKAN FRUIT",desc:"कोकणातील ताजे रतांबे.",img:"assets/fruit-ratambe.png"},
{id:8,name:"जांभ",cat:"Fruits",fruitOnly:true,price:150,unit:"१ किलो",tag:"SEASONAL FRUIT",desc:"गोड, रसाळ कोकणातील जांभ.",img:"assets/fruit-jambh.png"},
{id:9,name:"जांभूळ",cat:"Fruits",fruitOnly:true,price:180,unit:"१ किलो",tag:"SEASONAL FRUIT",desc:"ताजी रानजांभळे.",img:"assets/fruit-jambhul.png"},
{id:10,name:"फणसाचे गरे",cat:"Fruits",fruitOnly:true,price:140,unit:"५०० ग्रॅम",tag:"KONKAN SPECIAL",desc:"पिकलेल्या फणसाचे गोड गरे.",img:"assets/fruit-phanas-gare.png"},
{id:11,name:"तोरन",cat:"Fruits",fruitOnly:true,price:120,unit:"१ किलो",tag:"LOCAL FRUIT",desc:"कोकणातील स्थानिक तोरण फळ.",img:"assets/fruit-toran.png"},
{id:12,name:"काजू",cat:"Fruits",fruitOnly:true,price:400,unit:"२५० ग्रॅम",tag:"KONKAN CASHEW",desc:"कोकणातील ताजे काजू.",img:"assets/fruit-kaju.png"},
{id:13,name:"करवंद",cat:"Fruits",fruitOnly:true,price:120,unit:"५०० ग्रॅम",tag:"KONKAN FRUIT",desc:"कोकणातील आंबट-गोड करवंद.",img:"assets/fruit-karvand.png"},
{id:14,name:"नारळ",cat:"Fruits",fruitOnly:true,price:60,unit:"१ नग",tag:"KONKAN FRUIT",desc:"कोकणातील ताजा नारळ.",img:"assets/fruit-coconut.png"},
{id:15,name:"फळवडी",cat:"Konkan Sweets",price:250,unit:"२५० ग्रॅम",tag:"TRADITIONAL SWEET",desc:"कोकणातील फळांपासून पारंपरिक पद्धतीने बनवलेली फळवडी.",img:"assets/fruit-wadi.png"},
{id:16,name:"आंबा वडी",cat:"Konkan Sweets",sweetsOnly:true,price:250,unit:"२५० ग्रॅम",tag:"MANGO VADI",desc:"आंब्याच्या गरापासून बनवलेली गोड वडी.",img:"assets/wadi-mango.jpg"},
{id:17,name:"कोकम वडी",cat:"Konkan Sweets",sweetsOnly:true,price:250,unit:"२५० ग्रॅम",tag:"KOKUM VADI",desc:"कोकणातील कोकमापासून बनवलेली आंबट-गोड वडी.",img:"assets/wadi-kokum.jpg"},
{id:18,name:"फणस वडी",cat:"Konkan Sweets",sweetsOnly:true,price:250,unit:"२५० ग्रॅम",tag:"JACKFRUIT VADI",desc:"पिकलेल्या फणसापासून बनवलेली गोड वडी.",img:"assets/wadi-jackfruit.jpg"},
{id:19,name:"पेरू वडी",cat:"Konkan Sweets",sweetsOnly:true,price:250,unit:"२५० ग्रॅम",tag:"GUAVA VADI",desc:"पेरूच्या फळापासून बनवलेली स्वादिष्ट वडी.",img:"assets/wadi-guava.jpg"},
{id:20,name:"अननस वडी",cat:"Konkan Sweets",sweetsOnly:true,price:250,unit:"२५० ग्रॅम",tag:"PINEAPPLE VADI",desc:"अननसापासून बनवलेली गोड वडी.",img:"assets/wadi-pineapple.jpg"},
{id:21,name:"जांभूळ वडी",cat:"Konkan Sweets",sweetsOnly:true,price:250,unit:"२५० ग्रॅम",tag:"JAMUN VADI",desc:"जांभळापासून बनवलेली गोड वडी.",img:"assets/wadi-jamun.jpg"},
{id:22,name:"हापूस आंबा सरबत",cat:"Kokum Sarbat",sherbetOnly:true,price:190,unit:"५०० मिली",tag:"HAPUS MANGO SHERBET",desc:"हापूस आंब्याच्या गोड गरापासून तयार केलेले सरबत.",img:"assets/sherbet-hapus-mango.png"},
{id:23,name:"कैरी पन्हे",cat:"Kokum Sarbat",sherbetOnly:true,price:190,unit:"५०० मिली",tag:"KAIRI PANHE",desc:"कोकणातील कैरीपासून बनवलेले थंडगार पन्हे.",img:"assets/sherbet-kairi-panha.png"},
{id:24,name:"फणस सरबत",cat:"Kokum Sarbat",sherbetOnly:true,price:190,unit:"५०० मिली",tag:"JACKFRUIT SHERBET",desc:"पिकलेल्या फणसाच्या गरापासून बनवलेले सरबत.",img:"assets/sherbet-jackfruit.png"},
{id:25,name:"पेरू सरबत",cat:"Kokum Sarbat",sherbetOnly:true,price:190,unit:"५०० मिली",tag:"GUAVA SHERBET",desc:"ताज्या पेरूपासून बनवलेले गोडसर सरबत.",img:"assets/sherbet-guava.png"},
{id:26,name:"जांभूळ सरबत",cat:"Kokum Sarbat",sherbetOnly:true,price:190,unit:"५०० मिली",tag:"JAMUN SHERBET",desc:"जांभळाच्या रसापासून बनवलेले आंबट-गोड सरबत.",img:"assets/sherbet-jamun.png"},
{id:27,name:"नारळ सरबत",cat:"Kokum Sarbat",sherbetOnly:true,price:190,unit:"५०० मिली",tag:"COCONUT SHERBET",desc:"नारळाच्या ताज्या चवीचे थंडगार सरबत.",img:"assets/sherbet-coconut.png"},
{id:28,name:"शेजवान काजू",cat:"Dry Fruits",dryFruitOnly:true,price:350,unit:"२५० ग्रॅम",tag:"SHEZWAN KAJU",desc:"तिखट आणि चविष्ट शेजवान मसाल्यातील काजू.",img:"assets/cashew-schezwan.png"},
{id:29,name:"मसाला काजू",cat:"Dry Fruits",dryFruitOnly:true,price:350,unit:"२५० ग्रॅम",tag:"MASALA KAJU",desc:"कोकणी मसाल्यात मुरवलेले कुरकुरीत काजू.",img:"assets/cashew-masala.png"},
{id:30,name:"भाजलेले काजू",cat:"Dry Fruits",dryFruitOnly:true,price:350,unit:"२५० ग्रॅम",tag:"ROASTED CASHEWS",desc:"हलके भाजलेल्या काजूचा खमंग स्वाद.",img:"assets/cashew-roasted.png"},
{id:31,name:"कोकण मसाले",cat:"Spices",homeOnly:true,price:180,unit:"१०० ग्रॅम",tag:"KOKAN MASALE",desc:"कोकणातील अस्सल मसाल्यांचा संग्रह.",img:"assets/spice-goda-photo.png"},
{id:32,name:"हळद पावडर",cat:"Spices",spiceOnly:true,price:180,unit:"१०० ग्रॅम",tag:"HALAD POWDER",desc:"शुद्ध हळदीपासून तयार केलेली हळद पावडर.",img:"assets/spice-halad.png"},
{id:33,name:"लाल तिखट",cat:"Spices",spiceOnly:true,price:180,unit:"१०० ग्रॅम",tag:"LAL TIKHAT",desc:"तिखटपणा आणि रंगासाठी लाल मिरची पावडर.",img:"assets/spice-lal-tikhat.png"},
{id:34,name:"धणे पावडर",cat:"Spices",spiceOnly:true,price:180,unit:"१०० ग्रॅम",tag:"DHONE POWDER",desc:"ताज्या धण्यापासून तयार केलेली धणे पावडर.",img:"assets/spice-dhane.png"},
{id:35,name:"जिरे पावडर",cat:"Spices",spiceOnly:true,price:180,unit:"१०० ग्रॅम",tag:"JEERE POWDER",desc:"सुगंधी भाजलेल्या जिऱ्याची पावडर.",img:"assets/spice-jeere.png"},
{id:36,name:"काळी मिरी पावडर",cat:"Spices",spiceOnly:true,price:180,unit:"१०० ग्रॅम",tag:"KALI MIRI POWDER",desc:"काळ्या मिरीपासून तयार केलेली तिखट पावडर.",img:"assets/spice-kali-miri.png"},
{id:37,name:"सुकं मच्छी",cat:"Seafood",homeOnly:true,price:300,unit:"२५० ग्रॅम",tag:"KONKAN SEAFOOD",desc:"कोकणातील वाळवलेल्या माशांचा अस्सल स्वाद.",img:"assets/dried-seafood-sukam-machhi.png"},
{id:38,name:"बोंबील सुकं",cat:"Seafood",seafoodOnly:true,price:300,unit:"२५० ग्रॅम",tag:"BOMBIL SUKHA",desc:"कोकणातील पारंपरिक पद्धतीने वाळवलेले बोंबील.",img:"assets/dried-bombil.png"},
{id:39,name:"बांगडा सुकं",cat:"Seafood",seafoodOnly:true,price:300,unit:"२५० ग्रॅम",tag:"BANGDA SUKHA",desc:"कोकणातील पारंपरिक पद्धतीने वाळवलेला बांगडा.",img:"assets/dried-bangda.png"},
{id:40,name:"सुक्की कोळंबी",cat:"Seafood",seafoodOnly:true,price:300,unit:"२५० ग्रॅम",tag:"SUKKI KOLAMBI",desc:"लहान वाळवलेल्या कोळंबीचा खमंग स्वाद.",img:"assets/dried-sukki-kolambi.png"},
{id:41,name:"कोळंबी सुकं",cat:"Seafood",seafoodOnly:true,price:300,unit:"२५० ग्रॅम",tag:"KOLAMBI SUKHA",desc:"कोकणातील वाळवलेली कोळंबी.",img:"assets/dried-kolambi.png"},
{id:42,name:"पापलेट सुकं",cat:"Seafood",seafoodOnly:true,price:300,unit:"२५० ग्रॅम",tag:"PAPLET SUKHA",desc:"कोकणातील वाळवलेले पापलेट.",img:"assets/dried-paplet.png"},
{id:43,name:"सुरमई सुकं",cat:"Seafood",seafoodOnly:true,price:300,unit:"२५० ग्रॅम",tag:"SURMAI SUKHA",desc:"कोकणातील वाळवलेली सुरमई.",img:"assets/dried-surmai.png"},
{id:44,name:"तीळ तेल",cat:"Coconut Oil",coconutOilOnly:true,price:260,unit:"५०० मिली",tag:"SESAME OIL",desc:"कोकण स्वोधचे तिळापासून तयार केलेले तेल.",img:"assets/oil-sesame.png"},
{id:45,name:"खोबरेल तेल",cat:"Coconut Oil",coconutOilOnly:true,price:260,unit:"५०० मिली",tag:"COCONUT OIL",desc:"कोकण स्वोधचे नारळापासून तयार केलेले खोबरेल तेल.",img:"assets/oil-coconut-kokan-swodh.png"},
{id:46,name:"शेंगदाणा तेल",cat:"Coconut Oil",coconutOilOnly:true,price:260,unit:"५०० मिली",tag:"PEANUT OIL",desc:"कोकण स्वोधचे शेंगदाण्यापासून तयार केलेले तेल.",img:"assets/oil-peanut.png"}
];
let cart={},activeCollectionId=null;
const $=id=>document.getElementById(id);
const promoSlider=$("homePromoSlider");
const konkanHeroSlide=document.createElement("div");
konkanHeroSlide.className="promo-slide";
konkanHeroSlide.setAttribute("role","group");
konkanHeroSlide.setAttribute("aria-roledescription","slide");
const konkanHeroImage=document.createElement("img");
konkanHeroImage.src="assets/home-konkan-products.png";
konkanHeroImage.alt="Konkan beach with mangoes, Malvani fish pickle, Kokan masala, kokum syrup and cashews";
konkanHeroSlide.appendChild(konkanHeroImage);
promoSlider.insertBefore(konkanHeroSlide,promoSlider.firstElementChild);
const promoSlides=Array.from(promoSlider.querySelectorAll(".promo-slide"));
promoSlides.forEach((slide,index)=>slide.setAttribute("aria-label",`${index+1} of ${promoSlides.length}`));
document.querySelector(".hero-image").appendChild(promoSlider);
$("promoPrev").remove();
$("promoNext").remove();
promoSlider.classList.add("is-open");
let promoIndex=0,promoTimer;
function showPromoSlide(index){promoIndex=(index+promoSlides.length)%promoSlides.length;promoSlides.forEach((slide,i)=>{slide.hidden=i!==promoIndex;});}
const fruitVadiBuyButton=document.createElement("button");
fruitVadiBuyButton.className="promo-buy-link";
fruitVadiBuyButton.type="button";
fruitVadiBuyButton.setAttribute("aria-label","आताच खरेदी करा — फळवडी उत्पादने");
fruitVadiBuyButton.addEventListener("click",()=>openCollection(15));
promoSlides[2].appendChild(fruitVadiBuyButton);
function stopPromoAutoplay(){window.clearInterval(promoTimer);}
function startPromoAutoplay(){stopPromoAutoplay();if(promoSlider.classList.contains("is-open")&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches)promoTimer=window.setInterval(()=>showPromoSlide(promoIndex+1),3000);}
promoSlider.addEventListener("mouseenter",stopPromoAutoplay);
promoSlider.addEventListener("mouseleave",startPromoAutoplay);
promoSlider.addEventListener("focusin",stopPromoAutoplay);
promoSlider.addEventListener("focusout",event=>{if(!promoSlider.contains(event.relatedTarget))startPromoAutoplay();});
showPromoSlide(0);startPromoAutoplay();
function groupProducts(product){return [product,...products.filter(item=>item.cat===product.cat&&item.id!==product.id)];}
function render(){let query=$("search").value.trim().toLowerCase(),sort=$("sort").value;if(activeCollectionId===null){let list=products.filter(p=>!p.fruitOnly&&!p.sweetsOnly&&!p.sherbetOnly&&!p.dryFruitOnly&&!p.spiceOnly&&!p.seafoodOnly&&!p.coconutOilOnly).filter(p=>groupProducts(p).some(item=>`${item.name} ${item.cat} ${item.desc}`.toLowerCase().includes(query)));if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);$("productGrid").innerHTML=list.map(p=>`<article class="product-card"><button class="product-image product-image-open" type="button" data-product-group="${p.id}" aria-label="View all ${p.cat} products"><img src="${p.img}" alt="${p.name}" loading="lazy"><span class="tag">${p.tag}</span></button><div class="product-info"><span class="product-cat">${p.cat} · ${p.unit}</span><h3>${p.homeName||p.name}</h3><p>${p.desc}</p></div></article>`).join("");$("noResults").hidden=list.length>0;return;}let collection=products.find(p=>p.id===activeCollectionId);let items=groupProducts(collection).filter(item=>`${item.name} ${item.cat} ${item.desc}`.toLowerCase().includes(query));if(sort==="low")items.sort((a,b)=>a.price-b.price);if(sort==="high")items.sort((a,b)=>b.price-a.price);$("collectionProducts").innerHTML=items.map(item=>`<article class="product-card"><div class="product-image collection-product-image"><img src="${item.img}" alt="${item.name}" loading="lazy"><span class="tag">${item.tag}</span></div><div class="product-info"><span class="product-cat">${item.cat} · ${item.unit}</span><h3>${item.name}</h3><p>${item.desc}</p><div class="collection-product-foot"><span class="price">₹${item.price}</span><button class="add" type="button" onclick="add(${item.id})">ADD +</button></div></div></article>`).join("");$("collectionNoResults").hidden=items.length>0;}
function openCollection(id){let product=products.find(item=>item.id===id);if(!product)return;activeCollectionId=id;$("collectionKicker").textContent=`COLLECTION · ${product.cat.toUpperCase()}`;$("collectionTitle").textContent=`आमची ${product.homeName||product.name} कलेक्शन`;$("collectionDescription").textContent=product.desc;$("collectionView").hidden=false;$("products").classList.add("collection-open");render();$("products").scrollIntoView({behavior:"smooth"});}
function closeCollection(scrollToProducts=true){$("collectionView").hidden=true;$("products").classList.remove("collection-open");activeCollectionId=null;render();if(scrollToProducts)$("products").scrollIntoView({behavior:"smooth"});}
$("productGrid").addEventListener("click",event=>{let button=event.target.closest("[data-product-group]");if(button)openCollection(Number(button.dataset.productGroup));});
$("collectionBack").onclick=()=>closeCollection();
document.querySelectorAll('#nav a[href="#home"],.logo[href="#"]').forEach(link=>link.addEventListener("click",()=>{if(activeCollectionId!==null)closeCollection(false);}));
function add(id){cart[id]=(cart[id]||0)+1;updateCart();toast("Added to your shopping bag");}
function qty(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];updateCart();}
function updateCart(){let entries=Object.entries(cart),count=entries.reduce((n,[,q])=>n+q,0),total=0;$("cartCount").textContent=count;$("cartItems").innerHTML=entries.length?entries.map(([id,q])=>{let p=products.find(x=>x.id==id);total+=p.price*q;return `<div class="cart-row"><div><b>${p.name}</b><small>₹${p.price} · ${p.unit}</small></div><div class="qty"><button onclick="qty(${id},-1)">−</button><b>${q}</b><button onclick="qty(${id},1)">+</button></div></div>`}).join(""):'<p class="empty-cart">Your bag is empty. Explore Kokan products!</p>';$("subtotal").textContent="₹"+total;}
function toast(msg){$("toast").textContent=msg;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),1800);}
$("search").addEventListener("input",render);$("sort").addEventListener("change",render);
const drawer=$("drawer"),overlay=$("overlay");function openCart(){drawer.classList.add("open");overlay.classList.add("open")}function closeCart(){drawer.classList.remove("open");overlay.classList.remove("open")}
$("cartBtn").onclick=openCart;$("closeDrawer").onclick=closeCart;overlay.onclick=closeCart;
$("checkout").onclick=()=>toast("Connect payment and order backend to enable checkout.");
$("hamburger").onclick=()=>$("nav").classList.toggle("open");document.querySelectorAll("#nav a").forEach(a=>a.onclick=()=>$("nav").classList.remove("open"));
$("searchFocus").onclick=()=>$("search").focus();
const modal=$("modal");function showModal(seller){$("modalKicker").textContent=seller?"SELL WITH KOKAN STYLE":"CUSTOMER ACCOUNT";$("modalTitle").textContent=seller?"Become a Kokan Style seller":"Customer sign-in";$("modalText").textContent=seller?"Tell us a little about your business. This demo captures interest locally; connect a backend for real seller onboarding.":"Customer account registration can be connected to your authentication system."; $("sellerType").style.display=seller?"block":"none";modal.classList.add("open");}
$("sellerBtn").onclick=()=>showModal(true);$("accountBtn").onclick=()=>showModal(false);$("modalClose").onclick=()=>modal.classList.remove("open");modal.onclick=e=>{if(e.target===modal)modal.classList.remove("open")};
$("modalForm").onsubmit=e=>{e.preventDefault();$("modalMsg").textContent="Thank you! Your demo submission was received in this page. Connect a backend to save applications.";e.target.reset();};
$("newsletter").onsubmit=e=>{e.preventDefault();$("newsMsg").textContent="Thank you for subscribing! (Demo only — connect an email service to store subscribers.)";e.target.reset();};
render();