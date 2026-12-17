import React from 'react'

import Frontpage from './components/Frontpage.jsx'

const App = () => {

const user = [
  {
    name: "Masuma (B+)",
    roll: 260601,
    zilla: "Rajshahi",
    phone: "01515239742",
    address: "Munsurabadh Prokolpo -1"
  },
  {
    name: "Sathi (A+)",
    roll: 260602,
    zilla: "Pabna",
    phone: "01849885392",
    address: "Pabna"
  },
  {
    name: "Joy paul (B+)",
    roll: 260603,
    zilla: "Pabna",
    phone: "01924407745"
  },
  {
    name: "Sajid (AB+)",
    roll: 260604,
    zilla: "Kushtia",
    phone: "01330632608"
  },
  {
    name: "Arfi (O+)",
    roll: 260605,
    zilla: "Rajshahi",
    phone: "01310842128"
  },
  {
    name: "Sabbir (O+)",
    roll: 260606,
    zilla: "Bogura",
    phone: "01822456571"
  },
  {
    name: "Prosenjit (B+)",
    roll: 260607,
    zilla: "Khulna",
    phone: "01885433185"
  },
  {
    name: "Anondo (O+)",
    roll: 260608,
    zilla: "Gaibandha",
    phone: "01720875268"
  },
  {
    name: "Hamidur (A+)",
    roll: 260609,
    zilla: "Chapainawabganj",
    phone: "01862766761"
  },
  {
    name: "Atik (O+)",
    roll: 260610,
    zilla: "Thakurgaon",
    phone: "01762736192"
  },
  {
    name: "Annika (O+)",
    roll: 260611,
    zilla: "Dinajpur",
    phone: "01841427352",
    address: "Farida Tower"
  },
  {
    name: "Fariha (A+)",
    roll: 260612,
    zilla: "Rajshahi",
    phone: "01778109497",
    address: "Moslem Mension"
  },
  {
    name: "Khali (O+)",
    roll: 260613,
    zilla: "Pabna",
    phone: "01772147142"
  },
  {
    name: "Jhuma (A+)",
    roll: 260614,
    zilla: "Habiganj",
    phone: "01995276935",
    address: "Degree Bottola"
  },
  {
    name: "Jabir (B+)",
    roll: 260615,
    zilla: "Tangail",
    phone: "01307212567"
  },
  {
    name: "Nafiz (B+)",
    roll: 260616,
    zilla: "Natore",
    phone: "01310282893"
  },
  {
    name: "Rabiul (A+)",
    roll: 260617,
    zilla: "Naogaon",
    phone: "01522101681"
  },
  {
    name: "Tasniah (A+)",
    roll: 260618,
    zilla: "Rajshahi",
    phone: "01982562213",
    address: "Rahim Tower (near of Edward College), Radhanagar"
  },
  {
    name: "Ahotesham (O+)",
    roll: 260619,
    zilla: "Netrokona",
    phone: "01729136348"
  },
  {
    name: "Rezaul (B+)",
    roll: 260620,
    zilla: "Pabna",
    phone: "01894208405"
  },
  {
    name: "Zisun (A+)",
    roll: 260621,
    zilla: "Brahmanbaria",
    phone: "01614534092"
  },
  {
    name: "Safikul (B+)",
    roll: 260622,
    zilla: "Pabna",
    phone: "01792548052"
  },
  {
    name: "Mamun (A+)",
    roll: 260623,
    zilla: "Rajshahi",
    phone: "01712572557"
  },
  {
    name: "Shahin (B+)",
    roll: 260624,
    zilla: "Chapainawabganj",
    phone: "01302858579"
  },
  {
    name: "Durjoy (B+)",
    roll: 260625,
    zilla: "Natore",
    phone: "01701983198"
  },
  {
    name: "Akhi (A+)",
    roll: 260626,
    zilla: "Sirajganj",
    phone: "01628888324",
    address: "Farida Tower"
  },
  {
    name: "Abrar (O+)",
    roll: 260627,
    zilla: "Chattogram",
    phone: "01600195595"
  },
  {
    name: "Likhon (A+)",
    roll: 260628,
    zilla: "Sirajganj",
    phone: "01300236224"
  },
  {
    name: "Ashiful (O+)",
    roll: 260629,
    zilla: "Pabna",
    phone: "01309537684"
  },
  {
    name: "Mahabul (B+)",
    roll: 260630,
    zilla: "Nilphamari",
    phone: "01521729757"
  },
  {
    name: "Mitul (B-)",
    roll: 260631,
    zilla: "Pabna",
    phone: "01797616440"
  },
  {
    name: "Swakkhor (O+)",
    roll: 260632,
    zilla: "Barishal",
    phone: "01758859057"
  },
  {
    name: "Ahsan Habib (O+)",
    roll: 260633,
    zilla: "Khulna",
    phone: "01893638546"
  },
  {
    name: "Azharul (B+)",
    roll: 260634,
    zilla: "Chattogram",
    phone: "01810661086"
  },
  {
    name: "Badhon (B+)",
    roll: 260635,
    zilla: "Kushtia",
    phone: "01817853938"
  },
  {
    name: "Nadim (AB+)",
    roll: 260636,
    zilla: "Dhaka",
    phone: "01782824760"
  },
  {
    name: "Jubayer (B+)",
    roll: 260637,
    zilla: "Sirajganj",
    phone: "01953074014"
  },
  {
    name: "Jihad (O+)",
    roll: 260638,
    zilla: "Gaibandha",
    phone: "01318196161"
  },
  {
    name: "Asha (O+)",
    roll: 260639,
    zilla: "Kushtia",
    phone: "01974636042",
    address: "Farida Tower"
  },
  {
    name: "Abir (O+)",
    roll: 260640,
    zilla: "Mymensingh",
    phone: "01979322162"
  }
];

  return (
    <div className='min-h-screen w-full flex flex-col'> 

      <Frontpage user = {user}/>

    </div>
  )
}

export default App
