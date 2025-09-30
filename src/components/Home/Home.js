import React from 'react'
import MyImage from "../../assets/Exam.jpg"

function Home() {
  return (
    <div className='grid items-center gap-16 lg:gap-10'>
    <div className='max-w-65 bg-transparent grid place-items-center gap-2 lg:flex lg:justify-around lg:max-w-screen lg:h-90'>
        <div className=' max-h-60 max-w-40 mt-1 lg:p-7 lg:mt-2'>
          <img src={MyImage} alt='myPhoto' className='max-h-36 max-w-36 rounded-full border-double border-black lg:max-h-80 lg:max-w-80 lg:rounder-xl'/>
        </div>
        <div className='max-h-30 max-w-screen gap-2 lg: max-h-40 lg: max-w-md'>
          <div>
            <h1 className='text-center font-semibold text-2xl font-serif'>
              Introduction
            </h1>
          </div>
          <div className='text-center font-bold text-xl font-cursive text-emerald-800'>
            <h4 className='text-justify'>
              My name is Ferdous Ahmed Fahim. 
              I completed my BA(Hon's) in English (Lit) from Pundra University of Science and Technology, Bogura. 
              Now, I am pursuing an MA degree in English (ELT) at Rajshahi University. 
              Though I am an unemployed man, I am a hard-working man and I will prove myself by getting a job in a company. 
              That's why I am seeking a job or an internship opportunity now.
            </h4>
          </div>
        </div>
        
    </div>
    <div className='max-h-30 max-w-screen mt-16 p-4 text-center gap-3'>
            <div>
              <h1 className='text-center font-semibold text-2xl font-serif lg:text-3xl'>
                Career switch
              </h1>
            </div>
            <div>
              <h4 className='text-center font-bold text-lg font-cursive text-emerald-800 lg:text-xl'>
                I am a student of Arts Faculty but I have done SSC & HSC in Science department. 
                Though I haven't scored good results in board exams I have no problem understanding the syntax of code. 
                I just need some proper guidance in coding language which is possible by engaging in a company as an intern. 
                I have learned C++ to enhance my knowledge to learn another language.  
                I have tried to learn JavaScript and its popular library React.js in depth. 
                But I think I need some guidance which I will get from a senior developer. 
                That's why I need a company for my internship where I can learn more and give my feedback to that individual company.
              </h4>
            </div>
          </div>
    </div>
  )
}

export default Home