import "./footer.css";
function Footer() {
    const year = new Date().getFullYear();
    
    return (<footer className="footer">© {year} Bestiario Ies Francisco de los Rios</footer>);
}

export default Footer;