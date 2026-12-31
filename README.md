# Millionário Academy

Aplicativo desktop de estudos criado por **Mr Loran3k**. Reúne 695 cursos, 216.616 aulas e 21.687 videoaulas com player offline, além de biblioteca de documentos, tutoriais interativos e um tutor opcional conectado à sua própria chave de IA.

Cursos, aulas, videoaulas, provas, exercícios e biblioteca ficam dentro do próprio aplicativo e funcionam sem internet. A rede só é usada pelo tutor, quando você decide configurar um provedor.

![Dashboard do Millionário Academy](docs/screenshots/01-dashboard.png)

## O que tem dentro

- **695 cursos** e **216.616 aulas**, incluindo 72 matérias de Harvard (30 próprias e 42 do catálogo), cursos técnicos, profissionais, FBI e investigação, segurança, Termux/Android, OSINT, Medicina, Direito, Idiomas e muito mais.
- **21.687 videoaulas** com player offline: slides, capítulos, linha do tempo, velocidade, legendas, transcrição, narração por voz e tela cheia. Todos os cursos têm pelo menos uma videoaula.
- **Matemática 100% pura:** 29 cursos de Matemática sem código ou programação, com aulas expositivas, laboratórios de papel e lápis e videoaulas.
- **Biblioteca:** documentos oficiais comentados (Constituição, LGPD, LAI, normas ISO/NIST, RFCs, materiais do FBI, SUS e outros), tutoriais práticos com mockups interativos e explicador de código linha a linha.
- **Estilo de aula de professor:** cada aula tem objetivos de aprendizagem, nota do professor, quadro, exemplos trabalhados, síntese e checklist de domínio.
- **Progresso salvo no computador:** XP, níveis, sequência de estudos, aulas concluídas, exercícios, provas e anotações.
- **Tutor opcional com IA:** conecte sua própria chave (OpenAI, Groq, OpenRouter, Google Gemini, Ollama local ou qualquer endpoint compatível). Sem chave, o aplicativo funciona normalmente.

| Cursos | Videoaula |
| --- | --- |
| ![Cursos de Harvard](docs/screenshots/02-cursos-harvard.png) | ![Player de videoaula](docs/screenshots/04-videoaula.png) |
| **Detalhe do curso (CS50x)** | **Matemática pura (Math 55a)** |
| ![Detalhe do CS50x](docs/screenshots/03-curso-cs50x.png) | ![Detalhe do Math 55a](docs/screenshots/05-matematica-harvard.png) |

## Baixar e instalar

Os arquivos prontos ficam na página de [Releases](https://github.com/DevLoran3K/millionario-academy/releases/latest).

### Windows

1. Baixe `MillionarioAcademy-1.0.0.exe`.
2. Execute o arquivo. É portátil: não precisa instalar nem de privilégios de administrador.
3. Se o Windows SmartScreen avisar que o aplicativo não é reconhecido (o executável não tem assinatura digital paga), clique em **Mais informações** e depois em **Executar assim mesmo**.

Requisitos: Windows 10 ou 11, 64 bits.

### Linux

Baixe o **AppImage** (funciona em qualquer distribuição, sem instalar) ou o **.deb** (Debian/Ubuntu).

**AppImage:**

```bash
chmod +x MillionarioAcademy-1.0.0.AppImage
./MillionarioAcademy-1.0.0.AppImage
```

- No Ubuntu 22.04 ou mais recente, se aparecer erro de FUSE, instale `libfuse2` (`libfuse2t64` no Ubuntu 24.04) ou execute com `./MillionarioAcademy-1.0.0.AppImage --appimage-extract-and-run`.
- Se o sistema bloquear o sandbox do Chromium, execute com `--no-sandbox`.

**Debian/Ubuntu (.deb):**

```bash
sudo apt install ./MillionarioAcademy-1.0.0.deb
```

Depois, abra **Millionário Academy** pelo menu de aplicativos.

## Tutor com IA (opcional)

Abra **Tutor IA** na barra lateral, escolha o provedor, informe o modelo e a chave (ou aponte para o Ollama local) e clique em testar. A chave fica guardada apenas no seu computador, na pasta de dados do aplicativo, e não é enviada para nenhum lugar além do provedor escolhido. Também é possível usar as variáveis de ambiente `OPENAI_API_KEY`, `GROQ_API_KEY`, `OPENROUTER_API_KEY`, `GEMINI_API_KEY` ou `MILL_AI_KEY`.

## Rodando do código

Requisitos: Node.js 20 ou superior e Git.

```bash
git clone https://github.com/DevLoran3K/millionario-academy.git
cd millionario-academy
npm ci
npm start
```

Testes e builds:

```bash
npm test             # testes de integridade dos dados e da lógica
npm run dist:win     # gera dist/MillionarioAcademy-1.0.0.exe (no Windows)
npm run dist:linux   # gera dist/MillionarioAcademy-1.0.0.AppImage e .deb (no Linux)
```

O workflow em `.github/workflows/build.yml` roda os testes e gera os pacotes de Windows e Linux a cada push ou tag `v*`. Quando uma tag `v*` é enviada, os arquivos gerados são anexados automaticamente à release.

## Estrutura do projeto

```
main.js                 processo principal do Electron: janela, persistência e proxy do tutor
preload.js              ponte segura entre o processo principal e a interface
renderer/               interface do aplicativo (HTML, CSS e JavaScript)
  js/data-*.js          dados dos cursos, aulas, exercícios, provas, documentos e tutoriais
scripts/                geradores dos dados do catálogo, de Harvard e da universidade
tests/                  testes de integridade e de lógica
build/                  ícones do aplicativo
docs/screenshots/       capturas de tela usadas neste README
.github/workflows/      testes e builds automáticos para Windows e Linux
```

## Licença

MIT. Veja [LICENSE](LICENSE).

Criado por Mr Loran3k.
