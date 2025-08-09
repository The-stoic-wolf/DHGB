import logo from './logo.svg';
import './App.css';

function App() {
  return (
   <>
     <div className="h-[800px] w-full bg-gradient-to-r from-pink-600 to-pink-300 flex items-center justify-center ">
      <div className='h-[600px] w-[26%] bg-white rounded-[6px] flex flex-col items-center '>
        <p className='text-black font-bold text-[30px] mt-[30px] '> SIGN UP </p>
        <input className='h-[45px] border-black border-[1px] rounded-[5px] w-[90%] mt-[20px] ps-[5px] ' placeholder='Email address' />
        <input className='h-[45px] border-black border-[1px] rounded-[5px] w-[90%] mt-[20px] ps-[5px] ' placeholder='Password' />
        <p className='text-pink-600 font-semibold mr-[50%] mt-[15px] '> FORGET PASSWORD ?</p>
        <button className='mt-[20px] bg-gradient-to-r from-pink-600 to-pink-300 text-white text-[15px] h-[40px] w-[85%] font-bold rounded-[5px] '>Sign In</button>
        <p className='text-[15px] text-black font-semibold mt-[20px] '>Not a member? <span className='text-[15px] text-pink-600 '>SIGN UP NOW</span></p>
      </div>
     </div>

   </>
    );
}

export default App;
