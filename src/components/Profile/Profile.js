import React from 'react'
import { Link } from 'react-router-dom'

function Profile() {
  const infos = [
    { id: "name", label: "Name: Ferdous Fahim" },
    { id: "email", label: "Email:fahim99132@gmail.com" },
    { id: "phone", label: "Phone Number: 01610385692" },
    { id: "address", label: "Address: Dhaka" },
    { id: "birthday", label: "Birthday: Bogura" },
    { id: "gender", label: "Gender: Male" },
  ];

  const skills = [
    {
      id: "languages",
      label:
        "Languages: HTML, CSS (Tailwind and Raw CSS with Responsive Design), JavaScript",
    },
    {
      id: "libraries",
      label: "Libraries: React-js, React Router",
    },
    {
      id: "buildTools",
      label: "Build Tools: Webpack, Create React App",
    },
    {
      id: "versionControl",
      label: "Version Control: GitHub",
    },
    {
      id: "others",
      label: "Others: Basic of Node.js, Styled Component",
    },
  ];
  
  return (
    <>
    <div className='flex justify-center'>
      <div className='flex bg-gray-700 font-bold rounded-md'>
        <ul className='flex justify-center gap-4 m-4 p-2 text-pink-400'>
          <li className=' m-2 rounded-2xl  hover:text-yellow-500'>
            <Link to="https://www.facebook.com/?_rdc=2&_rdr#">Facebook</Link>
          </li>
          <li className=' m-2 rounded-2xl hover:text-yellow-500'>
            <Link to="https://github.com/ferd-0us">GitHub</Link>
          </li>
          <li className=' m-2 rounded-2xl hover:text-yellow-500'>
            <Link to="https://www.linkedin.com/in/ferdous-fahim-263659262/">Linkedin</Link>
          </li>
        </ul>
      </div>
    </div>
        <div className='mt-5 flex justify-evenly'>
          <div className='max-h-min max-w-min grid items-center'>
            <div className='text-pink-400 border-y-4 border-pink-400 p-4 rounded-md'>
              <h1 className='text-xl flex justify-center font-extrabold mb-2'>Information</h1>
              <ul className='space-y-3'>
                {infos.map((info) => (
                  <li
                    id={info.id}
                    key={info.id}
                    className='px-3 py-1 bg-gray-800 rounded hover:bg-pink-500 hover:text-white transition-colors'
                  >
                    {info.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className='max-h-min max-w-min grid items-center'>
            <div className='text-pink-400 border-y-4 border-pink-400 p-4 rounded-md'>
              <h1 className='text-xl flex justify-center font-extrabold mb-2'>Proficiency</h1>
              <ul className='space-y-3'>
                {skills.map((skill) => (
                  <li
                    id={skill.id}
                    key={skill.id}
                    className='px-3 py-1 bg-gray-800 rounded hover:bg-pink-500 hover:text-white transition-colors'
                  >
                    {skill.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className='max-h-min max-w-min grid items-center'>
            <div className='text-pink-400 border-y-4 border-pink-400 p-4 rounded-md'>
              <h1 className='text-xl flex justify-center font-extrabold mb-2'>Information</h1>
              <ul className='space-y-3'>
                {infos.map((info) => (
                  <li
                    id={info.id}
                    key={info.id}
                    className='px-3 py-1 bg-gray-800 rounded hover:bg-pink-500 hover:text-white transition-colors'
                  >
                    {info.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
    </>
  )
}

export default Profile