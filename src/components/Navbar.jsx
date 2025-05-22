
import { NavLink, useLocation, useNavigate } from 'react-router';
import logo from '../assets/logo.png'
import { AuthContext } from '../Provider/AuthProvider';
import { use } from 'react';
import { toast } from 'react-toastify';

const Navbar = () => {
    const { user, logout } = use(AuthContext);
    const navigate = useNavigate();
    const location = useLocation()

    const handleNavigate = () => {
        navigate('/addPlants')
    }

    const handleLogout = () => {
        logout()
            .then(() => {
                // setSuccess(null)
                navigate('/')
                toast.success('You logged out')
            })
            .catch(error => {
                console.log(error)
            })
    }

    const links = [
        <li><NavLink className="text-bold" to='/'>Home</NavLink></li>,
        <li><NavLink className="text-bold" to='/allPlants'>All Plants</NavLink></li>,
        <li>
            {user && (

            
                    <button
                        onClick={handleNavigate}
                        className={` ${location.pathname === '/addPlants' ? 'bg-blue-400 text-white' : ''}`}
                    >
                        Add Plants
                    </button>
                    

                

            )}
        </li>,
        <li>
            {
                user&&(
                    <button
                        onClick={()=>navigate('/myPlants')}
                        className={` ${location.pathname === '/myPlants' ? 'bg-blue-400 text-white' : ''}`}
                    >
                        My Plants
                    </button>
                )
            }
        </li>
    ]
    return (
        <div className="navbar bg-gradient-to-r from-green-600 via-green-400 to-teal-400  px-2 md:px-10 lg:px-20">
            <div className="navbar-start">
                <div className="dropdown">
                    <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                    </div>
                    <ul
                        tabIndex={0}
                        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                        {links}
                    </ul>
                </div>
                <div className='flex  items-center gap-2'>
                    <img className='w-14 h-14 rounded-full bg-teal-50 ' src={logo} alt="Logo" />
                    <button onClick={() => navigate('/')} className="">
                        <h1 className="text-3xl font-bold md:font-extrabold tracking-wide text-[#66e3e3e5]">
                            Gee<span className="text-white">NH</span>
                            <span className="text-[#6be3b7f2]">eaven</span>
                        </h1>
                    </button>
                </div>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 space-x-3">
                    {links}
                </ul>
            </div>
            <div className="navbar-end space-x-2 relative">

                <div className=''>
                    {
                        user ? <div className='text-black font-semibold'>{user.email}</div> : ''
                    }
                </div>
                {user && (
                    <img
                        className="w-16 h-16 object-cover rounded-full"
                        src={user.photoURL}
                        alt=''
                        title={user.displayName}
                    />
                )}

                {
                    user ? <button onClick={handleLogout} className="btn rounded-full btn-primary text-white">Logout</button> : <><button onClick={() => navigate('/auth/login')} className="btn rounded-full btn-primary text-white">Login</button> <button onClick={() => navigate('/auth/register')} className="btn rounded-full btn-primary text-white">Register</button></>
                }

                {/* <button onClick={() => navigate('/auth/login')} className="btn rounded-full btn-primary text-white">Login</button>  */}
                {/* <button onClick={handleLogout} className="btn rounded-full btn-primary text-white">Register</button> */}
            </div>
        </div>
    );
};

export default Navbar;