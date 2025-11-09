import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-section">
                    <p className="footer-text">
                        Desenvolvido por <span className="developer-name">Adryan Lima</span>
                    </p>
                </div>
                <div className="footer-section">
                    <p className="footer-copyright">© 2025 Game Zone. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

