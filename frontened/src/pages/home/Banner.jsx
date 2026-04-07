import bannerImg from "../../assets/banner.png"

const Banner = () => {
    return (
        <div className="flex flex-col md:flex-row py-16 justify-between items-center gap-12">
            <div className="md:w-1/2 w-full">
                <h1 className="md:text-5xl text-2xl font-medium mb-7">
                    New Realease This Week
                </h1>
                <p className="md-10">
                    It's time to update your reading list with some of the latest and greatest releases. From heart-pumping thrillers to captivating memoirs.            
                </p>
                <button className="btn-primary">Subscribe</button>
            </div>
            <div className="md:w-1/2 w-full flex items-center md:justify-end">
                <img src={bannerImg} alt="BannerImg" />
            </div>
        </div>
    )
}

export default Banner