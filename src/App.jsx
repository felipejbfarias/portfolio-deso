import './App.css'

function App() {
  return (
    <>
      <header>
        <h2></h2>

        <nav>
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#portfolio">Portfólio</a>
        </nav>
      </header>

      <main>

        <section id="inicio">
          <h1>Olá, eu sou Felipe José Batista Farias</h1>

          <h2>Estudante de Sistemas de Informação</h2>

          <p>
            Sou estudante do Centro de Informática da UFPE e tenho interesse
            em desenvolvimento de software, desenvolvimento iOS e inteligência artificial.
          </p>

          <h3>Contato</h3>

          <p>
            GitHub: <a href="https://github.com/felipejbfarias" target="_blank">
              felipejbfarias
            </a>
          </p>

          <p>
            LinkedIn: <a href="https://www.linkedin.com/in/felipejbfarias/" target="_blank">
              felipejbfarias
            </a>
          </p>

          <p>
            Email: <a href="mailto:fjbf@cin.ufpe.br">
              fjbf@cin.ufpe.br
            </a>
          </p>
        </section>


        <section id="sobre">
          <h2>Sobre mim</h2>

          <p>
            Atualmente curso Sistemas de Informação no CIn-UFPE, participo
            da Apple Developer Academym além de cursar a disciplina Desenvolvimento de Software no CIN, 2026.2.
          </p>

          <p>
            Tenho interesse em desenvolvimento de software, programação mobile, mercado de ações e gerenciamente de negócios.
          
          </p>

          <h3>Habilidades</h3>

          <p>
            Tenho contato com Python, Swift, SwiftUI e Figma. Estou tendo o primeiro contato com JavaScript, HTML e CSS.
          </p>

          <h3>Objetivos profissionais</h3>

          <p>
            Quero continuar desenvolvendo minhas habilidades em programação e
            gestão de negócios.
          </p>
        </section>


        <section id="portfolio">
          <h2>Portfólio</h2>

          <h3>Caramelo: A Saga do Bolo de Rolo Dourado</h3>

          <img
            src={`${import.meta.env.BASE_URL}caramelo.png`}
            alt="Tela inicial do jogo Caramelo"
            className="imagem-projeto"
          />

          <p>
            Jogo desenvolvido durante a disciplina de Introdução à Programação.
            O projeto conta a história de um cachorro caramelo em uma aventura
            inspirada em elementos da cultura pernambucana.
          </p>

          <p>
            O objetivo do projeto foi aplicar os conhecimentos de programação
            aprendidos durante a disciplina na criação de um jogo.
          </p>

          <p>
            <strong>Tecnologias:</strong> Python e Pygame.
          </p>


          <hr />


          <h3>OportuCin</h3>

          <img
            src={`${import.meta.env.BASE_URL}oportucin.png`}
            alt="Protótipo do OportuCin"
            className="imagem-celular"
          />

          <p>
            Protótipo desenvolvido no Figma durante a disciplina de Construção
            de Artefatos Digitais, cursada em 2025.1.
          </p>

          <p>
            O projeto surgiu a partir da dificuldade dos estudantes em encontrar
            informações sobre oportunidades acadêmicas e extracurriculares, como
            bolsas, estágios, intercâmbios, eventos e cursos.
          </p>

          <p>
            O objetivo do OportuCin foi criar uma interface que centralizasse
            essas oportunidades em um único lugar e facilitasse o acesso dos
            estudantes às informações.
          </p>

          <p>
            <strong>Tecnologia:</strong> Figma.
          </p>


          <hr />


          <h3>IWannaMakeIt</h3>

          <img
            src={`${import.meta.env.BASE_URL}iwannamakeit.png`}
            alt="Interface do aplicativo IWannaMakeIt"
            className="imagem-celular"
          />

          <p>
            Aplicativo desenvolvido durante minha participação na Apple Developer
            Academy.
          </p>

          <p>
            O IWannaMakeIt foi criado para ajudar pessoas no processo de aprender
            novos hobbies. O aplicativo utiliza blocos de notas
            para auxiliar o usuário durante sua jornada.
          </p>

          <p>
            Além disso, utiliza conceitos do Challenge Based Learning (CBL) para ajudar o
            processo de aprendizado.
          </p>

          <p>
            <strong>Tecnologias:</strong> Swift e SwiftUI.
          </p>

        </section>

      </main>
    </>
  )
}

export default App