import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTwitter, faFacebook, faInstagram, faGitkraken } from "@fortawesome/free-brands-svg-icons"

function Footer() {
    return (
        <div className="footer">
            <FontAwesomeIcon icon={faTwitter} />
            <FontAwesomeIcon icon={faFacebook} />
            <FontAwesomeIcon icon={faInstagram} />
            <FontAwesomeIcon icon={faGitkraken} />
        </div>
    )
}

export default Footer