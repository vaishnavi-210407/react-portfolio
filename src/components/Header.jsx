import logo from "../assets/images/vc-removebg-preview.png"

function Header() {
    return(
        <header className="sticky-top">
        <section className="bg-black">
            <nav className="navbar navbar-expand-lg p-0 bg-black justify-content-center align-content-center d-flex">
                <div className="container top-header p-2 d-flex justify-content-between align-items-center text-white">
                    <div>
                        <a className="navbar-brand text-white fw-bold" href="#">
                            <img src={logo} alt="logo" width="50px" />
                        </a>
                    </div>
                    <div className="collapse navbar-collapse justify-content-center align-items-center"
                        id="navbarSupportedContent">
                        <ul className="navbar-nav mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link" href="#">Home <i className="ri-arrow-drop-down-line text-black"></i></a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="./about.html">About <i
                                        className="ri-arrow-drop-down-line text-black"></i></a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="./project.html">Project <i
                                        className="ri-arrow-drop-down-line"></i></a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link" href="./contact.html">Contact <i
                                        className="ri-arrow-drop-down-line text-black"></i></a>
                            </li>
                        </ul>
                    </div>
                    <div className="apps d-none fs-5 text-white apps d-md-flex">
                        <ul className="rounded-circle social-platforms list-unstyled m-0 d-flex gap-3">
                            <li className="rounded-circle d-flex align-items-center justify-content-center flex-column"><i
                                    className="ri-instagram-line"></i></li>
                            <li className="rounded-circle d-flex align-items-center justify-content-center flex-column"><i
                                    className="ri-twitter-fill"></i></li>
                            <li className="rounded-circle d-flex align-items-center justify-content-center flex-column"><i
                                    className="ri-linkedin-fill"></i></li>
                            <li className="rounded-circle d-flex align-items-center justify-content-center flex-column"><i
                                    className="ri-facebook-fill"></i></li>
                        </ul>
                    </div>
                    <div
                        className="social-platform d-flex align-items-center justify-content-center rounded-circle text-white ms-3 fs-5">
                        <i className="ri-menu-3-line d-flex align-items-center justify-content-center"></i>
                    </div>
                </div>
            </nav>
        </section>
    </header>
    );
}

export default Header;