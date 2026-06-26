import poster from "../assets/images/main-image.png"

function Hero() {
    return(
        <section className="mid-sec" id="hero">
            <div className="container text-white pt-5">
                <h1 className="title-main text-center fs-1 ms-5 me-5 fw-bold animate__animated animate__lightSpeedInLeft">
                    Hi, I am Vaishnavi
                    Chaudhari <br /> a Full-Stack
                    Developer
                </h1>
                <div className="row">
                    <div className="col-md-3 order-md-1 order-2">
                        <div className="review">
                            <div className="row flex-md-column">
                                <div className="col-4">
                                    <div className="mb-5">
                                        <h2 className="numbers fw-bold">10+</h2>
                                        <p className="desc fw-bold">Mini projects</p>
                                    </div>
                                </div>
                                <div className="col-4">
                                    <div className="mb-5">
                                        <h2 className="numbers fw-bold">3+</h2>
                                        <p className="desc fw-bold">Responsive websites</p>
                                    </div>
                                </div>
                                <div className="col-4">
                                    <div className="mb-5">
                                        <h2 className="numbers fw-bold">100+ hrs</h2>
                                        <p className="desc fw-bold">Spent learning & practicing</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 order-md-2 order-1">
                        <div>
                            <img src = {poster} alt="poster" width="100%" />
                        </div>
                    </div>
                    <div className="col-md-3 order-3">
                        <div className="review text-md-end text-start">
                            <div className="animate__animated animate__fadeInUp">
                                <h2 className="fw-bold fs-2 mb-3">Biography :</h2>
                                <p className="paras fw-bold">I'm a full-stack developer based <br/> in Surat.I'm very
                                    passionate <br/> about the work I do.</p>
                            </div>
                            <div className="animate__animated animate__fadeInUp">
                                <h2 className="fw-bold fs-2 mt-5 mb-3">Contact :</h2>
                                <p className="paras fw-bold">99/ Ganesh nagar,Pandesara,Surat</p>
                                <p className="paras fw-bold">vchaudhari210407.com</p>
                                <p className="paras fw-bold">9712006508</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;