import logo from "../assets/images/vc-removebg-preview.png"

function Footer() {
    return(
        <section className="last-sec">
            <div className="container pb-5 pt-5 ps-5">
                <div className="row text-white">
                    <div className="col-lg-4 col-md-6 text-white">
                        <div className="get-ready">
                            <div>
                                <img src={logo} alt="image" width="50px"/>
                            </div>
                            <p className="fs-1 mb-md-0 mb-sm-4 mt-md-0 mt-sm-4">
                                <span className="fw-bolder fs-1 ">Get Ready</span> To Create Great
                            </p>
                            <div>
                                <input type="email" placeholder="Email Adress"
                                    className="email-form bg-transparent border-0 border-bottom text-white fw-bold mb-md-0 mb-sm-4"/>
                                <span><i className="ri-mail-line"></i></span>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="quik-link">
                            <h2 className="fs-3 fw-bold">Quick Link</h2>
                            <ul className="list-unstyled mt-lg-5 mt-sm-4">
                                <li className="mb-2 fw-medium">
                                    <a href="">About Me</a>
                                </li>
                                <li className="mb-2 fw-medium">
                                    <a href="">Service</a>
                                </li>
                                <li className="mb-2 fw-medium">
                                    <a href="">Contact Us</a>
                                </li>
                                <li className="mb-2 fw-medium">
                                    <a href="">Blog Post</a>
                                </li>
                                <li className="mb-2 fw-medium">
                                    <a href="">Pricing</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <div className="col-lg-4 col-md-6">
                        <div className="contact">
                            <h2 className="fs-3 fw-bold mb-lg-4 mb-sm-0 mt-lg-0 mt-sm-4">Contact</h2>
                            <ul className="list-unstyled mt-lg-5 mt-sm-4">
                                <li className="mb-3 mb-2 fw-medium d-flex align-items-center">
                                    <div className="mail d-flex align-items-center justify-content-center me-3 fs-5">
                                        <i className="ri-mail-fill"></i>
                                    </div>
                                    <a href="">vchaudhari210407</a>
                                </li>
                                <li className="mb-3 mb-2 fw-medium d-flex align-items-center">
                                    <div className="map me-3 fs-5 d-flex align-items-center justify-content-center">
                                        <i className="ri-map-pin-2-fill"></i>
                                    </div>
                                    <a href="">1002/Suman Tapi, Surat</a>
                                </li>
                                <li className="mb-3 mb-2 fw-medium d-flex align-items-center">
                                    <div className="phone me-3 fs-5 d-flex align-items-center justify-content-center">
                                        <i className="ri-phone-fill"></i>
                                    </div>
                                    <a href="javascript: void(0);">9712006508</a>
                                </li>
                            </ul>
                        </div>
                        <div className="d-flex gap-3 fs-5 text-white apps">
                            <ul className="rounded-circle social-platforms list-unstyled m-0 d-flex gap-3">
                                <li className="rounded-circle d-flex align-items-center justify-content-center flex-column">
                                    <i className="ri-instagram-line"></i>
                                </li>
                                <li className="rounded-circle d-flex align-items-center justify-content-center flex-column">
                                    <i className="ri-twitter-fill"></i>
                                </li>
                                <li className="rounded-circle d-flex align-items-center justify-content-center flex-column">
                                    <i className="ri-linkedin-fill"></i>
                                </li>
                                <li className="rounded-circle d-flex align-items-center justify-content-center flex-column">
                                    <i className="ri-facebook-fill"></i>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Footer;