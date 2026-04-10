import React from 'react';
import './About.css';


function About() {
    return (
    <div className='About'>
        <h2 style = {{color:"yellow"}}>I'M a self taught developer skilled in javascript, <br/> React and backend technologies like Express and <br/>Mysql. I enjoy building apps that make live easier </h2>
        <ul>
            <li>Frontend: React,Javascript,HTML,CSS</li>
            <li>Backend: Node.js, Express.js, Mysql</li>
            <li>Tools: Git, APIs, Authentication</li>
        </ul>
    </div>
    );
}

export default About;