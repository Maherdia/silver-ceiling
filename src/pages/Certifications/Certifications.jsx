import "./Certifications.css";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";
import PageHeader from "../../components/PageHeader/PageHeader";
import certificates from "../../data/certificates";

function Certifications() {
  return <><Navbar /><PageHeader title="CERTIFICATIONS" subtitle="QUALITY & COMPLIANCE" />
    <section className="certifications-page"><div className="container">{certificates.length === 0 ? <div className="empty-state"><h2>Add your certifications</h2><p>Edit src/data/certificates.js and place certificate files in src/assets/certificates.</p></div> : <div className="certifications-grid">{certificates.map((certificate) => <article key={certificate.id}><img src={certificate.image} alt={certificate.name} /><h3>{certificate.name}</h3></article>)}</div>}</div></section><Footer /></>;
}
export default Certifications;
