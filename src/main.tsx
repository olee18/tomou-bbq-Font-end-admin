// import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import {ChakraProvider} from "@chakra-ui/react";
import "@assets/css/main.css"
import themes from "@themes/index.ts";
import {BrowserRouter as Router} from "react-router-dom";
import {Provider} from "react-redux";
import {store} from "@stores/index.ts";

ReactDOM.createRoot(document.getElementById('root')!).render(
    <ChakraProvider theme={themes} toastOptions={{defaultOptions: {position: "top-right"}}}>
        <Router>
            <Provider store={store}>
                <App/>
            </Provider>
        </Router>
    </ChakraProvider>
)
