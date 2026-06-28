💱 Currency Convert

Aplicativo mobile desenvolvido em React Native com Expo, capaz de realizar conversões entre diferentes moedas em tempo real utilizando uma API de câmbio.

✨ Funcionalidades
✅ Conversão de moedas em tempo real
✅ Consumo de API de câmbio
✅ Seleção da moeda de origem
✅ Seleção da moeda de destino
✅ Exibição da taxa de câmbio
✅ Histórico das conversões
✅ Atualização de uma conversão (Update)
✅ Exclusão de conversões (Delete)
✅ Persistência de dados com AsyncStorage
✅ Interface moderna e responsiva

🛠 Tecnologias utilizadas
React Native
Expo
JavaScript (ES6+)
AsyncStorage
Expo Vector Icons
Fetch API
ExchangeRate API

📂 Estrutura do projeto
src
│
├── components
│   ├── Button
│   ├── HistoryCard
│   ├── Input
│   └── ResultCard
│
├── constants
│   └── currencies.js
│
├── services
│   └── api.js
│
├── storage
│   └── history.js
│
├── styles
│   └── colors.js
│
└── utils
    └── convertCurrency.js

📚 CRUD implementado
CREATE

Cria uma nova conversão e salva no histórico.

READ

Carrega o histórico salvo no AsyncStorage.

UPDATE

Atualiza uma conversão existente utilizando a cotação mais recente da API.

DELETE

Exclui uma conversão após confirmação do usuário.

🚀 Como executar o projeto
Clone o repositório
git clone URL_DO_REPOSITORIO
Entre na pasta
cd currencyconverter-app
Instale as dependências
npm install
Execute o projeto
npx expo start

Depois basta escanear o QR Code com o aplicativo Expo Go.

🎯 Objetivo

Este projeto foi desenvolvido como atividade acadêmica com o objetivo de praticar:

Desenvolvimento Mobile
React Native
Componentização
Consumo de APIs REST
Hooks
CRUD
Persistência de dados
Boas práticas de programação

👨‍💻 Desenvolvedor

Rodrigo Santos Silva de Brito

Estudante de Análise e Desenvolvimento de Sistemas.

📄 Licença

Projeto desenvolvido para fins acadêmicos.