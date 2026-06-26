import movies from "../assets/images/prime-video/movies.png";
import home from "../assets/images/prime-video/home.png";
import webPage from "../assets/images/soch/web-page.png";
import netflix from "../assets/images/netflix/netflix.png";

function Projects() {
    return(
        <section className="latest-project-sec">
            <div className="container text-center pb-5">
                <div className="row">
                    <h2 className="latest-project m-0 animate__animated animate__bounceIn">LATEST-PROJECT</h2>
                    <div className="row mb-5">
                        <div
                            className="col-md-6 card shadow-xl bg-black rounded-2xl project-picture rounded-4 animate__animated animate__fadeInLeft">
                            <h1 className="fs-2 text-white fw-bold text-start mb-5">Website for a Full-Stack Developer
                            </h1>
                            <a href={netflix} data-fancybox="gallery">
                                <img src={netflix} alt="image" width="100%"
                                    className="project-img rounded-3 mb-5 object-cover" />
                            </a>
                        </div>
                        <div
                            className="col-md-6 card shadow-xl bg-black rounded-2xl project-picture rounded-4 animate__animated animate__fadeInRight">
                            <h1 className="fs-2 text-white fw-bold text-start mb-5">Website for an Ethnic Fashion Brand
                            </h1>
                            <a href={webPage} data-fancybox="gallery">
                                <img src={webPage} alt="image" width="100%"
                                    className="project-img rounded-3 object-cover" />
                            </a>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div
                        className="col-md-6 card shadow-xl bg-black rounded-2xl project-picture rounded-4 animate__animated animate__fadeInLeft">
                        <h1 className="fs-2 text-white fw-bold text-start mb-5">Website for a Digital Cinema
                            Platform</h1>
                        <a href={home} data-fancybox="gallery">
                            <img src={home} alt="image" width="100%"
                                className="project-img rounded-3 object-cover" />
                        </a>
                    </div>
                    <div
                        className="col-md-6 card shadow-xl bg-black rounded-2xl project-picture rounded-4 animate__animated animate__fadeInRight">
                        <h1 className="fs-2 text-white fw-bold text-start mb-5">Website for a Streaming Service</h1>
                        <a href={movies} data-fancybox="gallery">
                            <img src={movies} alt="image" width="100%"
                                className="project-img rounded-3 object-cover" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Projects;