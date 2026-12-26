import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Hero from '../components/home/Hero'
import Diferencial from '../components/layout/Diferencial';
import Services from '../components/home/Services'
import Products from '../components/home/Products'
import SobreNos from '../components/home/SobreNos'
import Localização from '../components/home/Localizacao'
import CadastroAdmin from '../page/CadastroAdmin'
import LoginAdmin from '../page/LoginAdmin'
import Login from '../page/Login'
import Cadastro from '../page/Cadastro'




function Home() {
    return (
        <>
            <Header />

            <Hero />

            <Diferencial />

            <Services />

            <Products />
            <SobreNos />
            <Localização/>
            <Footer />
           
        </>
    )
}

export default Home

