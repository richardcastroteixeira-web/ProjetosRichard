function Footer(){
    return(
        <footer>
          <nav className='menuFooter'>
            <li><a href='home'>Home</a></li>
            <li><a href='projetos'>Projetos</a></li>
            <li><a href='servicos'>Servicos</a></li>
            <li><a href='contato'>Contato</a></li>
          </nav>
          <div className='direitos'>
            desenvolvido por: Richard
          </div>
          <div className='redesSociais'>linkedin.png
            <div>linkedin.png
              <img src={imgInsta} className='instagram.png'/></div>
            <div>
              <img src={imgFacebook} className='png-transparent-facebook-messenger-logo-icon-facebook-facebook-logo-blue-text-trademark-thumbnail.png'/></div>
            <div><img src={imgLinkedin} className='linkedin.png'/></div>
          </div>
        </footer>

    )
}
export default Footer;