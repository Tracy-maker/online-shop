import { Link } from "react-router-dom";
import { FiPlus, FiGrid, FiPackage, FiMessageCircle, FiBarChart2, FiArrowUpRight } from "react-icons/fi";
const features = [
  { title:"Add Product", label:"01 / Collection", description:"Create a product with images, pricing, sizes and stock. Use AI to draft its description.", icon:FiPlus, tone:"lavender", link:"/addproduct" },
  { title:"Product List", label:"02 / Catalogue", description:"Review your collections and manage the existing product catalogue.", icon:FiGrid, tone:"sage", link:"/listproduct" },
  { title:"Order Management", label:"03 / Fulfilment", description:"View order details and manage the existing order workflow.", icon:FiPackage, tone:"peach", link:"/ordermanagement" },
  { title:"Customer Feedback", label:"04 / Care", description:"Review feedback, search customer enquiries and follow up on pending issues.", icon:FiMessageCircle, tone:"neutral", link:"/customerfeedback" },
  { title:"AI Business Analyst", label:"05 / Intelligence", description:"Ask about recorded sales and inventory using the AI analysis assistant.", icon:FiBarChart2, tone:"lavender", link:"/ai-business" },
];
export default function Admin() {
  return <section className="rb-page"><header className="rb-page-heading"><p className="rb-eyebrow">Rimberio Studio · Management</p><h1>Manage your collection</h1><p>Everything you need to run your fashion store, in one place.</p></header>
    <div className="rb-feature-grid">{features.map(({title,label,description,icon:Icon,tone,link}) => <Link className={`rb-feature-card rb-tone-${tone}`} to={link} key={link}><div className="rb-feature-top"><span className="rb-eyebrow">{label}</span><FiArrowUpRight aria-hidden="true" size={20}/></div><Icon size={32} aria-hidden="true"/><h2>{title}</h2><p>{description}</p><span className="rb-feature-cta">Explore →</span></Link>)}</div>
  </section>;
}
