# 🎵 Audio Player - Guia de Instalação e Uso Rápido

## ⚡ Início Rápido

### 1. Instalar Dependências
```bash
npm install
```

### 2. Iniciar Servidor de Desenvolvimento
```bash
npm run dev
```

### 3. Abrir no Navegador
```
http://localhost:3000
```

---

## 📋 O que Você Vai Encontrar

### Player de Áudio Completo com:

✅ **Controles de Reprodução**
- Play/Pause
- Próxima/Anterior música
- Avançar/Retroceder 10 segundos

✅ **Controles Avançados**
- Volume ajustável (0-100%)
- Barra de progresso clicável
- Modo Aleatório (Shuffle)
- Modo Repetição (Nenhuma / Tudo / Uma vez)

✅ **Interface Moderna**
- Visualizador de áudio animado
- Destaque visual da música tocada
- Playlist interativa
- Design gradiente roxo-azul

✅ **Responsividade**
- Funciona em desktop e mobile
- Touchscreen friendly
- Layouts adaptáveis

---

## 🎮 Como Usar

### Tocar Música
1. Clique no botão ▶️ (Play) no centro
2. A música começará a reproduzir

### Navegar
- **➜ (Próxima)**: Vai para próxima música
- **⟨ (Anterior)**: Volta para música anterior
- **⏩ (Avançar)**: Pula 10 segundos
- **⏪ (Retroceder)**: Volta 10 segundos

### Controlar Volume
- Use a barra **Volume** na seção cinza
- Ajuste de 0% a 100%

### Modos Especiais

#### Aleatório (ALEATÓRIO)
- Clique para ativar (fica verde)
- Próximas músicas serão aleatórias
- Clique novamente para desativar

#### Repetição (REPETIR)
- **REPETIR** (cinza): Sem repetição
- **TUDO** (azul): Repete toda playlist
- **UMA VEZ** (azul): Repete apenas uma

### Selecionar da Playlist
- Clique em qualquer música na lista
- A seleção muda instantaneamente

---

## 🏗️ Estrutura do Projeto

```
audioapp-2026.1/
├── app/
│   ├── page.tsx              # 🎵 Componente principal
│   ├── layout.tsx            # Layout da página
│   └── globals.css           # Estilos globais
├── public/
│   ├── audio1.mp3            # Arquivo de áudio
│   └── [outros assets]
├── package.json              # Dependências
├── next.config.ts            # Config Next.js
├── tsconfig.json             # Config TypeScript
├── tailwind.config.mjs        # Config Tailwind
├── eslint.config.mjs         # Config ESLint
├── FEATURES.md               # 📚 Guia completo
├── CHANGELOG.md              # 📝 Histórico
└── README.md                 # Este arquivo
```

---

## 🛠️ Tecnologias Utilizadas

- **Next.js 16** - Framework React moderno
- **React 19** - Biblioteca UI
- **TypeScript** - Tipagem forte
- **Tailwind CSS** - Estilização utilitária
- **Lucide React** - Ícones SVG

---

## 📱 Funcionalidades Implementadas

### De Sala de Aula ✅

- [x] Manipular volume
- [x] Manipular tempo do áudio
- [x] Avançar retroceder áudios
- [x] Avançar retroceder tempo de áudio
- [x] Play/Pause
- [x] Destacar a música tocada
- [x] Visualizador de áudio
- [x] Modo aleatório
- [x] Modo repetição

### Extra (Bônus) 🎁

- [x] Playlist interativa
- [x] Design responsivo
- [x] Animações visuais
- [x] Indicadores de status
- [x] Interface intuitiva
- [x] TypeScript
- [x] Documentação completa

---

## 🎬 Estados do Player

### Visual da Música Tocada
```
┌─────────────────────────────────────┐
│ 🎵 Música X - Artista Y             │
│ Gradiente roxo-azul                  │
│ Borda esquerda dourada               │
│ Ícone ⚡ pulsante à direita          │
│ Escala aumentada                     │
└─────────────────────────────────────┘
```

### Estados dos Botões

**ALEATÓRIO**:
- Cinza: Desativado
- Verde: Ativado ✓

**REPETIR**:
- Cinza: Sem repetição
- Azul: Repetindo (TUDO ou UMA VEZ)

**Play/Pause**:
- ▶️: Parado
- ⏸️: Tocando

---

## 🚀 Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev        # Inicia servidor dev (porta 3000)

# Produção
npm run build      # Compila aplicação
npm start          # Executa build compilado

# Qualidade de Código
npm run lint       # Verifica com ESLint
```

---

## ⚙️ Requisitos do Sistema

- Node.js 18+ 
- npm 9+ ou yarn/pnpm
- 50MB de espaço em disco
- Navegador moderno (Chrome, Firefox, Safari, Edge)

---

## 🎨 Customização

### Adicionar Mais Músicas
Edite `app/page.tsx` e adicione ao array `tracks`:

```typescript
const [tracks] = useState<Track[]>([
  { 
    id: 5, 
    title: "Sua Música", 
    artist: "Seu Artista", 
    url: "/sua-musica.mp3" 
  },
  // ...
]);
```

### Mudar Cores
Edite as classes Tailwind em `app/page.tsx`:
- `from-purple-600 to-blue-600` - Cores principais
- `bg-gray-900` - Fundo escuro
- `text-white` - Texto

---

## 📖 Documentação Completa

Para informações detalhadas sobre cada funcionalidade, consulte:
- **[FEATURES.md](./FEATURES.md)** - Guia completo de funcionalidades
- **[CHANGELOG.md](./CHANGELOG.md)** - Histórico de versões

---

## 🐛 Troubleshooting

### Áudio não toca
- Verifique se `audio1.mp3` existe em `/public`
- Certifique-se de que o navegador permite reprodução de áudio
- Verifique o console para mensagens de erro

### Player não aparece
- Limpe o cache do navegador
- Reinicie o servidor dev
- Verifique a console do navegador

### Estilos não carregam
```bash
npm run dev -- --no-cache
```

---

## 💡 Dicas de Uso

1. **Modo Aleatório + Repetição**: Combine para uma experiência dinâmica
2. **Barra de Progresso**: Clique e arraste para navegação rápida
3. **Volume**: Ajuste para diferente ambientes
4. **Playlist**: Clique nas faixas para seleção instantânea

---

## 📞 Suporte

Caso encontre problemas:
1. Verifique a console do navegador (F12)
2. Limpe cache e cookies
3. Reinicie o servidor dev
4. Verifique os requisitos do sistema

---

## 📄 Licença

Projeto educacional - Uso livre para fins de aprendizado

---

**Desenvolvido com ❤️ para fins educacionais**

Versão: 2.0 | Data: 2026-05-25
