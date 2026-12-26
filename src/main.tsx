import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Path from './pages/Path';
import Lesson from './pages/Lesson';
import Account from './pages/Account';
import './styles.css';
createRoot(document.getElementById('root')!).render(
  <BrowserRouter><Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/>
    <Route path="path" element={<Path/>}/>
    <Route path="lesson/:id" element={<Lesson/>}/>
    <Route path="account" element={<Account/>}/>
    <Route path="*" element={<Home/>}/>
  </Route></Routes></BrowserRouter>);
