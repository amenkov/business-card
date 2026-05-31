import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faEnvelope } from '@fortawesome/free-solid-svg-icons'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons'

function Info() {
    return (
        <main>
            <img className="photo" src="src/assets/photo.png" alt="" />
            <h1>Laura Smith</h1>
            <p>Frontend Developer</p>
            <span>laurasmith.website</span>
            <div className="buttons-section">
                <a className='mail-btn' href="#"><span><FontAwesomeIcon icon={faEnvelope} /></span>Email</a>
                <a className='linkedin-btn' href="#"><span><FontAwesomeIcon icon={faLinkedin} /></span>LinkedIn</a>
            </div>
        </main>
    )
}

export default Info