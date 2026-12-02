import logo from '../../assets/image.png';
import { Menu } from 'lucide-react';

export const Header = () => {
    return(
        <header className=" bg-slate-900 h-16 z-50 overflow-hidden flex">
            <h1>
                <img src={logo} alt="" />
            </h1>
        </header>
    )
}