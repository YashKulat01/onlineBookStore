import HomeBanner from '../../Components/Home/HomeBanner/HomeBanner'
import HomeCard from '../../Components/Home/HomeCardCont/HomeCardCont'
import './Home.css'

export default function Home() {
    return (
        <main className="home-page">
            <HomeBanner />
            <HomeCard />
        </main>
    )
}
