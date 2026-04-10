import React from 'react';
import './Testimonials.css';

export default function Testimonials() {
    const testimonials = [
        { message:"Working with this developer was a game-changer for our project. Their expertise and dedication brought our vision to life in ways we never imagined.", name:"John Doe", title:"Product Manager" , company:"Product Corp"},
        { message:"I was blown away by the quality of work and attention to detail. This developer not only met our expectations but exceeded them, delivering a product that truly stands out.", name:"Sarah Ahmed", title:"Marketing Director" , company:"Tech Innovations"},
        { message:"The developer's ability to understand our needs and translate them into a functional and visually appealing product was impressive. They were responsive, communicative, and a pleasure to work with.", name:"Michael Lee", title:"CEO" , company:"Creative Solutions"},
        { message:"I highly recommend this developer for any project. Their technical skills, creativity, and professionalism make them an invaluable asset to any team.", name:"Emily Davis", title:"CTO" , company:"Future Tech"},
        { message:"This developer's work ethic and commitment to excellence are truly commendable. They consistently delivered high-quality work on time, making the entire development process smooth and efficient.", name:"David Wilson", title:"Lead Developer" , company:"Innovatech"},
        { message:"I am extremely satisfied with the results of our collaboration. This developer's ability to solve complex problems and deliver innovative solutions was instrumental in the success of our project.", name:"Jessica Brown", title:"Project Manager" , company:"NextGen Solutions"},
    ];

    return (
        <section className="testimonials">
            <h2>Testimonials</h2>

            <div className='testimonial-grid'>
                {testimonials.map((testimonial, index) => (
                    <div             
                        key={index}
                        className="testimonial-card"
                    >
                        <p className="message">"{testimonial.message}"</p>
                        <h4>{testimonial.name}</h4>
                        <span>{testimonial.title} . {testimonial.company}</span>
                    </div>
                ))}
            </div>

        </section>
     );
    }
