import React from 'react';
import './Contact.css';
function Contact() {
    return (
        <div className='Contact'>
            <form>
            <input type="text" placeholder='Your Name' />
            <input type="text" placeholder='Email Address' />
            <textarea placeholder='Your Message'></textarea>
            <button>Send Message</button>
            </form>
        </div>
    );
}

export default Contact;