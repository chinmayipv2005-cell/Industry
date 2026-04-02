import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import "./ProductPortfolio.css";

/* ===== IMPORT IMAGES ===== */
import productBanner from "../assets/productbannerimg.png";
import baseGrid from "../assets/productimg1.png";
import stackablegrids from "../assets/productimg2.png";
import chargingfixtures from "../assets/productimg3.png";
import baskets from "../assets/productimg4.png";
import meshes from "../assets/productimg5.png";
import fixpit from "../assets/productimg6.png";
import furnacefur from "../assets/productimg7.png";
import furnacerailsandrolls from "../assets/productimg8.png";
import pusherheads from "../assets/productimg9.png";
import jobpedestals from "../assets/productimg10.png";
import beams from "../assets/productimg11.png";
import shaker from "../assets/productimg12.png";
import mixingblades from "../assets/productimg13.png";
import furnacerolls from "../assets/productimg14.png";
import radienttubes from "../assets/productimg15.png";
import recuperators from "../assets/productimg16.png";
import riderbars from "../assets/productimg17.png";
import separators from "../assets/productimg18.png";
import galvanising from "../assets/productimg19.png";
import spares from "../assets/productimg20.png";
import cement from "../assets/productimg21.png";
import castbelts from "../assets/productimg22.png";

//* ===== DATA ===== */
const categories = {
      
    
  "Heat Treatment Fixtures": [
    { name: "Base Grids",
         image: baseGrid, 
         description: "Base Grids are used in all kind of furnaces. Mostly the charge material is either located on sub Assembly Fixtures of directly to the Grid. These Base Grids or Charge Grids are made up of Heat Resistant steel and can withstand a temperature upto 1200 Degree C, These products are used in Hardening Furnaces, Annealing furnaces, Carburising Furnaces Etc" },
    
         { name: "Stackable Grids",
         image: stackablegrids, 
         description: "These type of Grids are used for Bulk production with easy loading unloading and carrying feature. The purpose is to give each component its space for uniform and high quality heat treatment. Sajjan has got a team of 8 people in Design which gives customised solution and work in detail with the requirement of its customers" },
    
         { name: "Charging Fixtures",
         image: chargingfixtures,
          description: "Charging Fixtures are a complete set of fixtures required for heat treatment of components in Vacuum furnace, Sealed Quench Furnace or Continuous Gas carburising Furnace. These fixtures include Base Grids, Top Grids, Intermediate Grids, Pillars, Bridging Arms, cross beams, Loading Rods, spacers and locking links. These are often available in ready condition that means many times the customer has to make zero investment on Tooling, Modelling or development. Please ask for the Standard sizes to our sales team." },
    
          { name: "Baskets",
         image: baskets, 
         description: "We make High Quality Baskets for Heat Treatment Industry, These are often available in standard sizes which helps our to save time and money on development and lead time. These last for a long period and trouble free, For inside of the basket there are many possibilities such as wire meshes / Perforated sheets or cast segments which ensure sufficient circulations of Air and Liquids." },
    
         
         { name: "Meshes", 
            image: meshes,
         description: "These are used either for layers or for preventing the small components getting out of the basket. These are often available in ready condition and can be supplied in short notice in Heat resistant materials. We can also supply perforated sheets and cast segments for this application." },
    
         { name: "Pit Furnace Fixtures",
         image: fixpit, 
         description: "Our Company Specialize in Fixtures for Pit Type Furnace / GCF. These comes in standard design options and customised designs too, Our design office has got good experience in designing fixtures to suit customer requirements. There are various sizes available from 600 MM diameter to 2200 MM Diameter with charge carrying capacity upto 12000 Kg in one batch. Our customer includes jobbing heat treaters and industry leaders as well." },
    
         { name: "Furnace Furniture",
         image: furnacefur, 
         description: "Our Company Specialize in Fixtures for Pit Type Furnace / GCF. These comes in standard design options and customised designs too, Our design office has got good experience in designing fixtures to suit customer requirements. There are various sizes available from 600 MM diameter to 2200 MM Diameter with charge carrying capacity upto 12000 Kg in one batch. Our customer includes jobbing heat treaters and industry leaders as well." 
        },
    
        { name: "Furnace Rails & Rollers",
         image: furnacerailsandrolls,
          description: "Roller Rail and Rollers are the life line of Hardening and Tempering Furnace, It is very important that these are manufactured using best technique to ensure the perfect alignment and maximum life. Since these are grouted inside the furnace it is very important to have only the best quality. These are mostly made in Heat Resistant Alloys with working temperature from 700 degree C to 1150 Degree C."
         },
    
         { name: "Pusher Heads & Chain Guides",
         image: pusherheads,
          description: "We manufacture Chain guide and Pusher Head Assemblies for many furnace manufacturers. These are often available in standard sizes. All the manufacturing from Development to machining is done in house by our qualified and experienced engineering team."
         },
    
         { name: "Job Pedestals", 
        image: jobpedestals,
         description: "We specialize in manufacturing of high quality Furnace Job Pedestals and Piers for Job resting in furnaces. These piers are helpful in increasing the life of refractory life. These type of parts normally last very long and trouble free."
         },
    
         { name: "Walking Beam Spares",
         image: beams,
          description: "Sajjan has experience of 2 decades in manufacturing spares such as Walking Beam, Fixed Beam, Water cooled Rollers, Charge and Discharge rolls for Walking Beam Furnace. Our experience makes us deliver best quality components at reasonable prices with faster and shorter lead times. We know very well the critical application and have expertise in manufacturing these parts."
     },
    
     { name: "Shaker Hearth Plates",
         image: shaker,
          description: "We make shaker Hearth Plates for size width 8 inches to 18 inches and length upto 122 inches. There ar made in Heat Resistant Cast grades like HK, HT and HU. These undergo continuous operations and are supplied in ready sizes. That means most of the furnace manufacturer use Sajjan Moulds for quick delivery to their customers and the benefit to the customer us Zero Development charge and fast turn around for the deliveries. Please ask for the standard sizes and our engineering would be happy to give you proposal"
         },
  ],
"cast Link Belts":[
      { name: "cast Link Belts",
         image: castbelts , 
         description: "Cast Link belts are often used for Fastener industry and Hand tool industry as well besides Automobile industry. These are often designed for heat treatment capacity starting from 300 kg upto 1500 kg an hour, These are available in standard designs and supplied in ready to fit conditions along with Centrifugal Cast Drive Rolls and deflection rollers." },
      ],
  "Rollers & Radiant Tubes": [
    { name: "Furnace Rolls", 
        image: furnacerolls,
         description: "Sajjan produces high quality furnace rolls for Cast Conveyor Belt furnaces, Reheating furnaces, Tube mills, Plate Reheating furnaces etc. These are often available in wide variety of standard sizes and grades to choose. We offer shorter lead times, Excellent Quality with zero customer complaint and competitive prices which will make us your one stop solution for all your requirements"
         },
    { name: "Radiant Tube Assemblies",
         image: radienttubes,
          description: "Sajjan Manufactures high quality Radiant Heater tubes for all types of Furnaces. These are available in types such as W type radiant Tubes, U type radiant tubes etc. Most of the time these go for stringent testing such as pressure testing, Dye Penetrant test, Ultrasonic and X-ray testing procedures. Our Welders are qualified and follow established PQR and WPS."
         },
    { name: "Recuperator Tubes",
         image: recuperators,
          description: "AT SAJJAN, We specialise in manufacturing of Cast Recuperator Assemblies, At the moment We are manufacturing these Assemblies for many Furnace manufacturers for their requirement across the world. These Recuperators are required to qualify very stringent testing conditions. We can offer solution for low and medium volume requirements as well. In case the sizes are un standard or require custom designs, we would be happy to develop these on your designs with IPR protection."
         },
    { name: "Rider Bars",
         image: riderbars,
          description: "We make Rider Bars and skid buttons for critical applications, Most of the parts are made in High Cobalt grades to ensure long life under tough operating conditions. These alloys have excellent mechanical properties at elevated temperature. Sajjan is the prime source for Rider bars and Skid riders for many Steel Plants across world." 
        },
  ],
  "Food Machinery Parts": [
    { name: "Mixing Blades",
         image: mixingblades,
          description: "SAJJAN has more than 2 decades of experience in making mixing blades, Gear Cases, Gear Case Base, PD Pump parts, Rotors, Impellers used for food processing machinery to carry viscous and non-viscous material. We have more than 200 different types of parts in line which are supplied in ready to fit conditions using ultra-modern vertical and Horizontal machining centres equipped with CNC Coordinate Measuring machines and White light scanner for reverse engineering.SAJJAN makes critical parts for food machinery. These parts are manufactured as per ASTM/DIN Standards as per OEMs drawings. We undertake reverse engineering, Casting simulation and manufacturing using latest Horizontal & Vertical machining Centres from DMG Mori and MAZAK. We are able to achieve the toughest tolerances to exceed the industry standards. We have more than 15 years’ experience in the same field manufacturing parts for Pumps, Filling machine, PD Pumps, Control Valves, Dough Mixer and Mixing blades for food industry."
         },
  ],
  "Separators & Decanters": [
    { name: "Separators", 
        image: separators,
         description: "SAJJAN has got expertise in world class quality manufacturing Cylinders, Cones, Hubs and Bowl Shells meant for separators and decanter Centrifuge. Some of our customers include world’s biggest names in the field of separators. We can make tubes upto 1000 mm outer dia and max weight of 1200 kg single piece."
         },
  ],
  "Galvanizing Line Spares": [
    { name: "Galvanizing Components",
         image: galvanising,
          description: "SAJJAN produces wide variety of parts and assemblies made by Centrifugal and Static Casting Process which are used in the Steel and Stainless Steel Mills and also Furnace Manufacturers. Products such as Radiant Tubes, Continuous annealing line Rolls, Galvanizing Line Rolls, Sink Rolls, Stabilizer Rolls, Sink roll Arms, Canalloy Bushes, Bushes in Cobalt alloy, Hardening Furnace Rolls, Skid Rider bars, Walking Beams , Discharge rollers and Furnace Roll Ends are regularly produced in Heat Resistant and Corrosion Resistant grades such as 1.4849, 2.4849,1.4848 etc.Stabliser RollsCanalloy BushesSink RollsCobalt Alloy SleevesSink Roll ArmsAir Injection TubesFeed TubesCoal Throw PipesThermowellsSwirlersRadiant TubesCentrifugal cast tube with high wall thicknessHardening Furnace rolls for platesRadiant Tube Assemblies with bellowscast Bends with bewelled endsCharge and discharge rollersFlue gas dampers" 
        },
  ],
  "Petrochemical Industry": [
    { name: "Industrial Spares",
         image: spares,
          description: " We make critical spares for Petrochemical Industry Furnace in Heat Resistant Cast grades for various customers. These parts include Tube Supports, Tube Sheets, Cast Bends, Centrifugal Cast Tubes, Tube Hangers and spares." 
        },
  ],
  "Cement Industry": [
    { name: "Cement Plant Components", 
        image: cement,
         description: "Sajjan has a vast experience in catering to the requirements of Cement Industry. As we all know that cement industry requires best quality products with long life to ensure trouble free huge productions without breakdowns. Our manufactured products fall best under there stringent requirements. We make sure that the products manufactured by us qualify stringent quality check at all stage before supplying to customer. Once these are erected and put in functioning these are never down during peak productions.Cooler Grate PlatesDrag Chain LinksKiln Outlets SectorImmersion Tubes for Pre HeaterDipping Tube AssembliesMaterialsWith the use of latest technology, Sajjan specialize in the production of different alloys that ensure better longevity than normal alloys. SAJJAN has developed more than 120 different grades and material compositions for the Industry. The company follows most of the DIN, ASTM, IS, BS and AFNOR standards. The main alloys Sajjan focuses on are Corrosion Resistant Alloy and Heat Resistant Alloy though they also use High-Temperature Alloy, Wear Resistant alloy, and Super Alloy in their castings.Corrosion Resistant Heat Resistant"
         },
  ],
};

const ProductPortfolio = () => {
  const location = useLocation();

  const [activeTab, setActiveTab] = useState("Heat Treatment Fixtures");
  const [activeProduct, setActiveProduct] = useState(null);

  // ✅ API STATE INSIDE COMPONENT
  const [apiProducts, setApiProducts] = useState([]);

  // ✅ FETCH API
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("API PRODUCTS:", data);
        setApiProducts(data);
      })
      .catch((err) => console.log(err));
  }, []);

  // ✅ MERGE DATA
  const updatedCategories = { ...categories };

// Loop through API products
apiProducts.forEach((p) => {
  const category = p.category || "Heat Treatment Fixtures"; // fallback

  if (!updatedCategories[category]) {
    updatedCategories[category] = [];
  }

  updatedCategories[category].push({
    name: p.name,
    image: p.img,
    description: p.desc,
  });
});
  return (
    <>
      {/* ===== TOP BANNER ===== */}
      <section className="product-banner">
        <img src={productBanner} alt="product banner" />
        <div className="banner-overlay">
          <h1>Products</h1>
        </div>
      </section>

      {/* ===== PRODUCT SECTION ===== */}
      <section className="portfolio" id="product-section">
        <h2 className="section-title">Our Products</h2>

        {/* CATEGORY TABS */}
        <div className="tabs">
          {Object.keys(updatedCategories).map((category) => (
            <button
              key={category}
              className={activeTab === category ? "active" : ""}
              onClick={() => {
                setActiveTab(category);
                setActiveProduct(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        {/* PRODUCT GRID */}
        <div className="product-grid">
          {updatedCategories[activeTab]?.map((product, index) => (
            <div key={index} className="product-card">
              <div
                className="product-title"
                onClick={() =>
                  setActiveProduct(activeProduct === index ? null : index)
                }
              >
                <h3>{product.name}</h3>
                <span>{activeProduct === index ? "−" : "+"}</span>
              </div>

              {activeProduct === index && (
                <div className="product-details">
                  <div className="product-text">
                    <p>{product.description}</p>
                  </div>

                  <div className="product-image-wrapper">
                    <img src={product.image} alt={product.name} />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default ProductPortfolio;