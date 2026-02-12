import { BrowserRouter, Routes, Route } from "react-router-dom";
import { JobProvider } from "./context/JobContext";
import Home from "./pages/Home";

function App() {
    return (
        <JobProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                </Routes>
            </BrowserRouter>
        </JobProvider>
    );
}

export default App;
