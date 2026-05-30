# 🎵 Audio Player - Guia de Funcionalidades

Uma aplicação completa de reprodução de áudio desenvolvida em **Next.js** com **React** e estilizada com **Tailwind CSS**.

## ✨ Funcionalidades Implementadas

### 🎧 Controles Básicos

#### Play/Pause
- **Botão Central**: Clique no botão grande no meio dos controles para iniciar ou pausar a reprodução
- **Visual**: O ícone muda entre ▶️ (play) e ⏸️ (pause)
- **Status**: Indicador na parte inferior mostra se está "Tocando..." ou "Pausado"

#### Avançar/Retroceder Música
- **Próxima Música** (➜): Clique o botão com seta para direita para ir para a próxima música da playlist
- **Música Anterior** (⟨): Clique o botão com seta para esquerda para voltar para a música anterior
- **Modo Aleatório (ALEATÓRIO)**: Quando ativado (verde), as próximas músicas são selecionadas aleatoriamente

#### Avançar/Retroceder Tempo
- **Avançar 10 segundos** (⏩): Clique no ícone de relógio rotacionado para avançar 10 segundos na música
- **Retroceder 10 segundos** (⏪): Clique no ícone de relógio normal para retroceder 10 segundos na música

### 🎚️ Controles de Tempo

#### Barra de Progresso
- **Visualização**: Mostra o tempo atual e duração total no formato MM:SS
- **Interatividade**: Clique em qualquer ponto da barra para "pular" para aquele tempo na música
- **Arrastar**: Você pode arrastar o controle deslizante para navegar pela música em tempo real

### 🔊 Controle de Volume

- **Barra de Volume**: Use o controle deslizante para ajustar o volume de 0% a 100%
- **Visualização**: O percentual atual é exibido ao lado do controle
- **Ícone**: O ícone de alto-falante mostra que você está ajustando o volume

### 🔄 Modos de Repetição (REPETIR)

Clique no botão **REPETIR** para alternar entre os três modos:

1. **REPETIR** (cinza): Nenhuma repetição - playlist toca uma vez
2. **TUDO** (azul): Repete toda a playlist quando termina
3. **UMA VEZ** (azul com ícone 1): Repete apenas a música atual indefinidamente

### 🎲 Modo Aleatório (ALEATÓRIO)

- **Desativado** (cinza): As músicas tocam em ordem sequencial
- **Ativado** (verde): As próximas músicas são selecionadas aleatoriamente da playlist

### 📊 Visualizador de Áudio

- **Barras Animadas**: Doze barras na parte superior da caixa de música que animam em tempo real
- **Sincronização**: As barras pulsam de acordo com o áudio reproduzindo
- **Visual**: Apresenta uma experiência visual moderna e envolvente

### 📋 Playlist Interativa

#### Visualização
- Mostra todas as 4 músicas disponíveis
- Cada música exibe: **Número da faixa**, **Título**, **Artista**
- Contador mostra "Playlist (4)" indicando o número total de faixas

#### Destaque da Música Tocada
- **Música em Reprodução**:
  - Fundo com gradiente roxo-azul
  - Borda esquerda amarela/dourada
  - Escala aumentada (110%)
  - Ícone de reprodução pulsante (▶️) ou pausa (⏸️)
  - Raio animado (⚡) no lado direito

- **Músicas Inativas**: 
  - Fundo cinza escuro
  - Número da faixa exibido
  - Sem destaque especial

#### Interatividade
- Clique em qualquer música para selecioná-la e começar a reproduzir
- A mudança é instantânea com o tempo reiniciado em 0:00

### 🎨 Design e Interface

#### Tema
- **Cores**: Gradiente roxo-azul-índigo como fundo
- **Card Principal**: Cinza escuro com bordas roxa semi-transparente
- **Ícones**: Lucide React icons modernos e intuitivos

#### Responsividade
- **Largura Máxima**: O player se adapta bem em diferentes tamanhos de tela
- **Padding**: Espaçamento generoso para melhor usabilidade
- **Efeitos**: Transições suaves em todos os botões (hover, active)

## 🚀 Como Usar

### Iniciar a Aplicação
```bash
npm install
npm run dev
```

A aplicação abrirá em `http://localhost:3000`

### Exemplo de Fluxo de Uso

1. **Começar a Tocar**:
   - Clique no botão **Play** (▶️) no centro
   - A música será reproduzida

2. **Navegar Pela Música**:
   - Use **±10 segundos** para pular rapidamente
   - Clique na **barra de progresso** para ir a um tempo específico
   - Use **Próxima/Anterior** para mudar de música

3. **Ajustar Volume**:
   - Use o controle de **Volume** para aumentar/diminuir
   - Ajuste para conforto auditivo

4. **Modo Aleatório**:
   - Clique **ALEATÓRIO** para ativar (fica verde)
   - As próximas músicas serão selecionadas aleatoriamente

5. **Modo de Repetição**:
   - Clique **REPETIR** para escolher entre:
     - Sem repetição
     - Repetir tudo
     - Repetir uma música

## 📁 Estrutura do Projeto

```
audioapp-2026.1/
├── app/
│   ├── page.tsx          # Componente principal do player
│   ├── layout.tsx        # Layout raiz
│   └── globals.css       # Estilos globais
├── public/
│   └── audio1.mp3        # Arquivo de áudio
├── package.json          # Dependências
├── next.config.ts        # Configuração Next.js
├── tsconfig.json         # Configuração TypeScript
└── tailwind.config.mjs   # Configuração Tailwind CSS
```

## 🛠️ Tecnologias Utilizadas

- **Next.js 16.2.4**: Framework React
- **React 19.2.4**: Biblioteca JavaScript
- **TypeScript 5**: Tipagem forte
- **Tailwind CSS 4**: Estilização
- **Lucide React**: Ícones SVG modernos

## 💾 Dependências Principais

```json
{
  "dependencies": {
    "next": "^16.2.4",
    "react": "^19.2.4",
    "react-dom": "^19.2.4",
    "lucide-react": "^latest"
  }
}
```

## 🎯 Funcionalidades Desenvolvidas em Sala

✅ Manipular volume
✅ Manipular tempo do áudio
✅ Avançar retroceder áudios (próxima/anterior)
✅ Avançar retroceder tempo de áudio (±10 segundos)
✅ Play/Pause
✅ Destacar a música tocada (visual com gradiente e borda)
✅ Visualizador de áudio (barras animadas)
✅ Modo aleatório (shuffle)
✅ Modo repetição (loop)
✅ Playlist interativa

## 🔄 Estados Gerenciados

O componente gerencia os seguintes estados:

- `currentTrackIndex`: Índice da música atual
- `isPlaying`: Se está tocando ou pausado
- `currentTime`: Tempo atual da música em segundos
- `duration`: Duração total da música em segundos
- `volume`: Volume de 0 a 1
- `isLoading`: Se está carregando a música
- `isShuffle`: Modo aleatório ativado ou não
- `repeatMode`: Modo de repetição (none, all, one)
- `visualizerBars`: Array com alturas das barras do visualizador

## 📝 Notas

- O player carrega automaticamente o arquivo `audio1.mp3` da pasta `public`
- Você pode adicionar mais músicas alterando o array `tracks` no `page.tsx`
- Os ícones são renderizados do Lucide React em tempo real
- O visualizador anima continuamente durante a reprodução

## 🎬 Próximas Melhorias Possíveis

- Adicionar suporte a múltiplos formatos de áudio
- Integração com API de streaming de música
- Tema escuro/claro personalizável
- Barra de busca na playlist
- Drag-and-drop para reorganizar playlist
- Salvamento de preferências de usuário
- Share em redes sociais

---

**Aplicação desenvolvida para fins educacionais** 🎓
