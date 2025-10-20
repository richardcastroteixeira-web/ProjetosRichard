function Header(){
    return(
        <header className='top'>
        <figure>
          <img src={imgLogo}></img>


        </figure>
        <nav>
          <ul>
            <li><a href='home'>Home</a></li>
            <li><a href='projetos'>Projetos</a></li>
            <li><a href='servicos'>Servicos</a></li>
            <li><a href='contato'>Contato</a></li>




          </ul>
        </nav>


      </header>
    )
}
export default Header