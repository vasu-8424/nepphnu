import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import heroChamber from "@/assets/hero-chamber.jpg";

const fadeIn = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } };

const serviceData = [
  {
    category: "VIBRATION",
    id: "vibration",
    image: "/Vibration.JPG",
    items: [
      { title: "Random Vibration", desc: "Simulates real-life transportation and operational vibrations across multiple frequencies simultaneously. Performed as per MIL-STD-810, IEC 60068, JSS 55555 and automotive vibration standards." },
      { title: "Sine Vibration", desc: "Applies controlled single-frequency vibration to identify resonance and structural weaknesses. Used according to MIL-STD-810, IEC 60068-2-6, JSS 55555 and aerospace testing requirements." },
      { title: "Shock (Mechanical)", desc: "Simulates sudden impacts, jerks, and handling shocks during transportation or operation. Conducted as per MIL-STD-810, IEC 60068, JSS 55555 mechanical shock standards." },
      { title: "Saw Tooth", desc: "Provides sharp rising shock pulses to simulate crash and abrupt stopping conditions. Used in defence and transportation equipment qualification testing." },
      { title: "Trapezoidal", desc: "Applies controlled long-duration shock pulses for heavy-duty equipment testing applications. Performed according to military and industrial environmental test standards." },
      { title: "Half Sine", desc: "Generates half-sine shock pulses commonly used for mechanical shock simulation. Widely used under MIL-STD-810, IEC 60068, JSS 55555 shock testing procedures." }
    ]
  },
  {
    category: "CLIMATIC CHAMBER",
    id: "climatic-chamber",
    image: "/Climatic Chamber.JPG",
    items: [
      { title: "Thermal Cycling", desc: "Repeatedly changes temperature from hot to cold to check material reliability and durability. Performed as per IEC 60068, JSS 55555 and MIL-STD-810 environmental standards." },
      { title: "Low/High Temperature", desc: "Evaluates product performance under extreme hot and cold environmental conditions. Used for defence, aerospace, automotive and electronics qualification testing." },
      { title: "Humidity", desc: "Simulates high-moisture atmospheric conditions to evaluate corrosion and insulation resistance. Conducted according to IEC 60068, JSS 55555 humidity and damp heat standards." },
      { title: "Thermal Shock", desc: "Rapid transfer between hot and cold temperatures to create sudden thermal stress conditions. Used as per MIL-STD-810, IEC and JSS 55555 thermal shock testing procedures." },
      { title: "Dry Heat", desc: "Exposes products to elevated dry temperature conditions without humidity influence. Checks thermal endurance and material stability under continuous heat exposure." },
      { title: "Cold Test", desc: "Verifies product functionality and survivability under low-temperature storage and operating conditions. Performed according to international environmental and defence testing standards." },
      { title: "Burn-In", desc: "Continuous operation at elevated temperature to identify early-life component failures. Widely used for electronics reliability and quality assurance testing." },
      { title: "Tropical Exposure", desc: "Simulates tropical climatic conditions with high temperature and humidity exposure. Used to evaluate corrosion resistance and long-term environmental durability." }
    ]
  },
  {
    category: "HOT AIR OVEN",
    id: "hot-air-oven",
    image: "/Hot air oven.JPG",
    items: [
      { title: "High Temperature", desc: "Provides controlled dry heat exposure for thermal endurance and aging evaluation. Used according to IEC, JSS 55555 and industrial heat resistance testing standards." },
      { title: "Burn-In Test", desc: "Operates products continuously at elevated temperatures to detect premature failures. Commonly used for electronics reliability and component screening applications." },
      { title: "Thermal Shock", desc: "Used with controlled transfer methods for evaluating sudden thermal stress effects. Helps identify cracking, seal failure and material deformation issues." }
    ]
  },
  {
    category: "HUMIDITY CHAMBER",
    id: "humidity-chamber",
    image: "/Humidity.JPG",
    items: [
      { title: "Humidity", desc: "Creates controlled high-humidity conditions to evaluate moisture resistance capability. Used for corrosion, leakage current and insulation reliability testing." },
      { title: "Tropical Exposure", desc: "Simulates hot and humid tropical environmental operating conditions. Checks long-term product durability in coastal and humid regions." },
      { title: "High Temperature", desc: "Evaluates product performance under elevated temperature environmental conditions. Used for heat endurance and operational reliability verification." },
      { title: "Dry Heat", desc: "Provides dry heating conditions for thermal stability and material resistance testing. Performed according to IEC, JSS 55555 environmental testing standards." },
      { title: "Damp Heat", desc: "Applies combined humidity and heat exposure for long-duration environmental testing. Used to identify corrosion and insulation degradation failures." },
      { title: "Thermal Shock", desc: "Rapidly changes environmental temperature conditions to create thermal stress effects. Checks product reliability against sudden temperature transitions." }
    ]
  },
  {
    category: "DROP TEST",
    id: "drop-test",
    image: "/Drop Test.png",
    items: [
      { title: "Drop Test", desc: "Simulates accidental drops during handling, transportation and packaging operations. Used according to ISTA, ASTM, IEC and JSS 55555 package testing standards." }
    ]
  },
  {
    category: "TROPPLING TEST",
    id: "troppling-test",
    image: "/Troppling test.png",
    items: [
      { title: "Troppling Test", desc: "Evaluates product stability against tipping or accidental external force conditions. Used for safety verification of cabinets, equipment and floor-standing systems." }
    ]
  }
];

const Services = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [hash]);

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[350px] flex items-center">
        <div className="absolute inset-0">
          <img src={heroChamber} alt="Services" className="w-full h-full object-cover" />
          <div className="absolute inset-0 gradient-overlay" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1 {...fadeIn} className="font-display font-bold text-4xl md:text-5xl text-primary-foreground">
            Our Services
          </motion.h1>
          <motion.p {...fadeIn} transition={{ delay: 0.2 }} className="text-primary-foreground/70 text-lg mt-4 max-w-xl">
            Comprehensive testing solutions to validate product performance.
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {serviceData.map((section, index) => (
          <section key={section.category} id={section.id} className={`py-16 ${index !== serviceData.length - 1 ? 'border-b border-border/50' : ''}`}>
            
            <div className={`flex flex-col md:flex-row ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''} gap-12 lg:gap-20 items-center`}>
              
              {/* Image Column */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="w-full md:w-1/3 flex flex-col items-center"
              >
                <div className="w-64 h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-8 border-accent/10 shadow-2xl mb-8 relative group">
                  <div className="absolute inset-0 bg-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 rounded-full" />
                  <img src={section.image} alt={section.category} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-display font-bold text-primary text-center tracking-tight">{section.category}</h2>
                <div className="w-16 h-1.5 bg-accent mt-5 rounded-full" />
              </motion.div>

              {/* Tests Column */}
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="w-full md:w-2/3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {section.items.map((item) => (
                    <div
                      key={item.title}
                      className="bg-card p-5 rounded-xl shadow-sm border border-border/60 hover:shadow-lg hover:border-accent/40 transition-all duration-300 relative overflow-hidden group"
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-accent transform origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-out" />
                      <h3 className="font-display font-bold text-lg text-primary mb-2 pl-3 group-hover:text-accent transition-colors">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed text-sm pl-3">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
              
            </div>
            
          </section>
        ))}
      </div>
    </div>
  );
};

export default Services;
