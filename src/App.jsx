import React from 'react';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import {Home, About, Projects, Contact} from './pages';
import Navbar from './components/Navbar';

const App = () => {
	return (
	<div>
		<main className="bg-slate-300/20">
			<Router>
				<Navbar />
				<Routes>
					<Route path="/" element={<Home />} />
					<Route path="/about" element={<about />} />
					<Route path="/projects" element={<projects />} />
					<Route path="/contact" element={<contact />} />
				</Routes>
			</Router>
		</main>
	</div>
	)
}

export default App