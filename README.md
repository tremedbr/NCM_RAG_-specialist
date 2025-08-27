# NCM Specialist App

Uma aplicação web moderna para classificação inteligente de produtos usando código NCM (Nomenclatura Comum do Mercosul) através de integração com IA via webhook N8N.

## 🚀 Sobre o Projeto

O NCM Specialist é uma ferramenta que permite aos usuários inserir o nome de um produto e receber automaticamente:
- **Código NCM** correspondente
- **Descrição** detalhada da classificação
- **Score de confiança** da IA (0-100%)

A aplicação se integra com um fluxo automatizado do N8N que processa a consulta usando inteligência artificial para fornecer classificações precisas.

## 🛠️ Tecnologias Utilizadas

- **React 18** - Framework frontend
- **TypeScript** - Tipagem estática
- **Vite** - Build tool moderna e rápida
- **Axios** - Cliente HTTP para comunicação com APIs
- **CSS3** - Estilização com design moderno e responsivo

## 📋 Funcionalidades

- ✅ Interface de busca intuitiva e responsiva
- ✅ Integração em tempo real com webhook N8N
- ✅ Exibição de resultados com score de confiança visual
- ✅ Tratamento de erros robusto
- ✅ Loading states para melhor UX
- ✅ Design mobile-first
- ✅ Feedback visual para diferentes níveis de confiança

## 🔧 Instalação e Configuração

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn

### Passos para instalação

1. **Clone o repositório**
```bash
git clone https://github.com/tremedbr/NCM_RAG_-specialist.git
cd NCM_RAG_-specialist
```

2. **Instale as dependências**
```bash
npm install
```

3. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

4. **Acesse a aplicação**
Abra o navegador e vá para `http://localhost:3000`

## 🌐 Integração com N8N

### Webhook Endpoint
```
https://webhook.n8n.tremed.com.br/webhook/NCM_Specialist
```

### Formato da Requisição
```json
{
  "product": "nome do produto"
}
```

### Formato da Resposta Esperada
```json
{
  "ncm": "12345678",
  "description": "Descrição da classificação NCM",
  "score": 85
}
```

## 📱 Interface do Usuário

### Tela Principal
- **Header**: Título e descrição da aplicação
- **Barra de Pesquisa**: Campo para inserir o nome do produto
- **Área de Resultados**: Exibe os resultados da classificação ou estados de loading/erro
- **Footer**: Informações da empresa

### Estados da Aplicação

1. **Estado Inicial**: Apenas a barra de pesquisa visível
2. **Loading**: Spinner e mensagem "Consultando NCM..."
3. **Resultado**: Card com NCM, descrição e score de confiança
4. **Erro**: Mensagem de erro com opção para tentar novamente

### Indicadores de Confiança

- 🟢 **80-100%**: Alta confiança (verde)
- 🟡 **60-79%**: Média confiança (laranja)
- 🔴 **0-59%**: Baixa confiança (vermelho)

## 🏗️ Estrutura do Projeto

```
src/
├── components/          # Componentes React
│   ├── SearchBar.tsx   # Barra de pesquisa
│   ├── ResultCard.tsx  # Card de resultado
│   └── LoadingSpinner.tsx # Indicador de carregamento
├── services/           # Serviços e APIs
│   └── webhookService.ts # Integração com webhook
├── types/              # Definições TypeScript
│   └── index.ts        # Interfaces e tipos
├── App.tsx             # Componente principal
├── App.css             # Estilos principais
└── main.tsx            # Ponto de entrada
```

## 🎨 Design e UX

### Paleta de Cores
- **Primária**: Gradiente azul-roxo (#667eea → #764ba2)
- **Sucesso**: Verde (#2ecc71)
- **Aviso**: Laranja (#ff9800)
- **Erro**: Vermelho (#e74c3c)
- **Neutro**: Cinza (#2c3e50)

### Características do Design
- **Glassmorphism**: Efeitos de blur e transparência
- **Responsivo**: Adapta-se a diferentes tamanhos de tela
- **Acessível**: Contrastes adequados e navegação por teclado
- **Moderno**: Animações suaves e microinterações

## 📋 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza o build de produção
- `npm run lint` - Executa verificação de código

## 🚀 Deploy

### Preparação para Produção

1. **Build da aplicação**
```bash
npm run build
```

2. **Os arquivos serão gerados na pasta `dist/`**

### Opções de Deploy

- **Vercel**: Deploy automático via Git
- **Netlify**: Arraste e solte a pasta `dist`
- **GitHub Pages**: Configure o workflow de deploy
- **Servidor próprio**: Serve os arquivos estáticos

## 🔍 Tratamento de Erros

A aplicação possui tratamento robusto para diferentes cenários:

- **Erro de rede**: Conexão indisponível
- **Timeout**: Requisição demorada (30s)
- **Erro do servidor**: Problemas no N8N/webhook
- **Dados inválidos**: Resposta malformada
- **Campo vazio**: Validação no frontend

## 🧪 Testes

Para implementar testes, adicione as dependências:

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest
```

## 📈 Melhorias Futuras

- [ ] Cache de resultados para evitar consultas repetidas
- [ ] Histórico de pesquisas do usuário
- [ ] Exportação de resultados (PDF/Excel)
- [ ] Busca em lote para múltiplos produtos
- [ ] Integração com API da Receita Federal
- [ ] Dashboard de estatísticas de uso

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para detalhes.

## 📞 Suporte

Para dúvidas ou suporte:
- **Email**: [suporte@tremed.com.br](mailto:suporte@tremed.com.br)
- **Issues**: Use as [Issues do GitHub](https://github.com/tremedbr/NCM_RAG_-specialist/issues)

## 🏢 Sobre a Tremed

Desenvolvido pela [Tremed](https://tremed.com.br) - Soluções tecnológicas inovadoras para o setor de saúde e classificação fiscal.

---

**NCM Specialist** - Classificação inteligente de produtos com IA 🤖
