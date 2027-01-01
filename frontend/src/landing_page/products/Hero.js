import React from 'react';

function Hero() {
    return(
        <div className="container py-4 py-lg-5 mb-4 mb-lg-5 px-3">
            <div className="row text-center">
                <h1 className="mt-4 mt-lg-5 fs-3 mb-2" style = {{color: "#424242", fontSize: "1.75rem"}}>Finora Products</h1>
                <p className="text-muted fs-5 mb-3 mt-2" style = {{fontWeight: "400"}}>Sleek, modern, and intuitive trading platforms</p>
                <p>Check out our <span className="text-muted">investments offering</span></p>
            </div>
        </div>
    );
}

export default Hero;