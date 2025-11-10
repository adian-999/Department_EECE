
import { motion } from "framer-motion";

const Teachers = () => {
  const teachers = [
  {
    name: "Dr. Sheikh Rashel Al Ahmed",
    title: "Professor",
    department: "Department of Electrical, Electronic and Communication Engineering",
    institution: "Pabna University of Science and Technology",
    city: "Pabna, Bangladesh",
    contact: {
      personalPhone: "+8801742191314",
      officePhone: "+8802588844903",
      officeEmail: "rashel@pust.ac.bd",
      personalEmail: "skrashel.ru@gmail.com"
    },
    totalPublications: 65,
    photoUrl: "https://www.pust.ac.bd/includes/images/teachers/Photo_Rashel.JPG"
  },
  {
    name: "Md. Saiful Islam",
    title: "Professor",
    qualification: "B.Sc(Hons.) and M.Sc in APEE (RU)",
    department: "Department of Electrical, Electronic and Communication Engineering",
    institution: "Pabna University of Science and Technology",
    city: "Pabna, Bangladesh",
    contact: {
      personalPhone1: "+8801710459092",
      personalPhone2: "+8801913704192",
      officeEmail: "msislam0701@pust.ac.bd",
      personalEmail: "msislam0701@gmail.com"
    },
    totalPublications: 0,
    photoUrl: "https://www.pust.ac.bd/includes/images/teachers/PUST_100062_up.jpg"
  },
  {
    name: "Dr. Md. Najmul Hossain",
    title: "Professor",
    qualification: "Ph.D. (Saitama University, Japan)",
    department: "Department of Electrical, Electronic and Communication Engineering",
    institution: "Pabna University of Science and Technology",
    city: "Pabna, Bangladesh",
    contact: {
      personalPhone1: "+8801733264993",
      personalPhone2: "+8801711574410",
      officePhone: "+8802588845662",
      officeEmail: "najmul_eece@pust.ac.bd",
      personalEmail: "najmul.ru@gmail.com"
    },
    totalPublications: 43,
    photoUrl: "https://www.pust.ac.bd/includes/images/teachers/Dr.%20MNH%20Photo.jpg"
  },
  {
    name: "Dr. Md. Rashedul Islam",
    title: "Associate Professor",
    qualification: "B.Sc. and M.Sc. (RU), Ph.D. (Universiti Kebangsaan Malaysia / The National University of Malaysia)",
    department: "Department of Electrical, Electronic and Communication Engineering",
    institution: "Pabna University of Science and Technology",
    city: "Pabna, Bangladesh",
    contact: {
      personalPhone: "+8801301800401",
      officeEmail: "rashed.85@pust.ac.bd",
      personalEmail: "rashed.ru11@gmail.com"
    },
    totalPublications: 29,
    photoUrl: "https://www.pust.ac.bd/includes/images/teachers/DSC_044.JPG"
  },
  {
    name: "Liton Chandra Paul",
    title: "Assistant Professor",
    qualification: "B.Sc. in Electronics and Telecommunication Engineering (1st Class 1st, University Gold Medalist), M.Sc. in Electrical and Electronic Engineering, RUET",
    department: "Department of Electrical, Electronic and Communication Engineering",
    institution: "Pabna University of Science and Technology",
    city: "Pabna, Bangladesh",
    contact: {
      personalPhone: "+8801737242554",
      officeEmail: "litonpaulete@pust.ac.bd",
      personalEmail: "litonpaulete@gmail.com"
    },
    totalPublications: 152,
    photoUrl: "https://www.pust.ac.bd/includes/images/teachers/Liton%20Chandra%20Paul.jpg"
  },
  {
    name: "Md. Fatin Ishraque",
    title: "Assistant Professor",
    qualification: "M.Sc., B.Sc. in Electrical & Electronic Engineering, Rajshahi University of Engineering & Technology (RUET)",
    department: "Department of Electrical, Electronic and Communication Engineering",
    institution: "Pabna University of Science and Technology",
    city: "Pabna, Bangladesh",
    contact: {
      personalPhone: "+8801712501856",
      officeEmail: "fatin@pust.ac.bd",
      personalEmail: "fatineeeruet@gmail.com"
    },
    totalPublications: 55,
    photoUrl: "https://www.pust.ac.bd/includes/images/teachers/Fatin%20Photo_.JPG"
  },
  {
    name: "Md. Imran Hossain",
    title: "Assistant Professor",
    qualification: "M.Sc. Engg. in CSE (PUST) and B.Sc. Engg. in ETE (PUST)",
    department: "Department of Electrical, Electronic and Communication Engineering",
    institution: "Pabna University of Science and Technology",
    city: "Pabna, Bangladesh",
    contact: {
      personalPhone: "+8801726804759",
      officeEmail: "imran@pust.ac.bd",
      personalEmail: "imranete.pust@gmail.com"
    },
    totalPublications: 9,
    photoUrl: "https://www.pust.ac.bd/includes/images/teachers/PUST_100202.jpg"
  },
  {
    name: "Kumary Sumi Rani Shaha",
    title: "Lecturer",
    qualification: "M.Sc. and B.Sc. in Electrical & Electronic Engineering (EEE), Rajshahi University of Engineering & Technology (RUET)",
    department: "Department of Electrical, Electronic and Communication Engineering",
    institution: "Pabna University of Science and Technology",
    city: "Pabna, Bangladesh",
    contact: {
      personalPhone1: "+8801701050389",
      personalPhone2: "+8801970060389",
      officeEmail: "ksumishaha@pust.ac.bd",
      personalEmail: "sumi.ss.bd@gmail.com"
    },
    totalPublications: 20,
    photoUrl: "https://www.pust.ac.bd/includes/images/teachers/sumi1%20(3).jpg"
  },
  {
    name: "Most. Marzia Khatun",
    title: "Lecturer",
    qualification: "B.Sc. Engg. in EECE (PUST), M.Sc. Engg. (ongoing) in EEE (RUET)",
    department: "Department of Electrical, Electronic and Communication Engineering",
    institution: "Pabna University of Science and Technology",
    city: "Pabna, Bangladesh",
    contact: {
      personalPhone: "+8801753907504",
      officeEmail: "marzia.eece@pust.ac.bd",
      personalEmail: "mmarzia.pust@gmail.com"
    },
    totalPublications: 9,
    photoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9uIZ5PTcDHF1xgcacdCDleCnqGQkg21Ey9w&s"
  }

];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 md:px-12 ">
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-12">
        Honourable Teachers of - EECE Department
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 ">
        {teachers.map((teacher, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-gradient-to-bl from-indigo-300  rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:scale-105 transition-transform duration-300"
          >
            <img
              src={teacher.photoUrl}
              alt={teacher.name}
              className="w-full h-96 object-cover"
            />
            <div className="p-6">
              <h2 className="text-xl font-bold text-blue-700">{teacher.name}</h2>
              <p className="text-gray-700 font-semibold">{teacher.title}</p>
              {teacher.qualification && (
                <p className="text-gray-500 text-sm mt-1">{teacher.qualification}</p>
              )}
              <p className="text-gray-600 mt-2">{teacher.department}</p>
              <p className="text-gray-600">{teacher.institution}</p>
              <p className="text-gray-600">{teacher.city}</p>

              <div className="mt-4 space-y-1">
                {teacher.contact.personalPhone && (
                  <p className="text-gray-700">
                    📱 Personal: {teacher.contact.personalPhone || teacher.contact.personalPhone1}
                    {teacher.contact.personalPhone2 ? `, ${teacher.contact.personalPhone2}` : ""}
                  </p>
                )}
                {teacher.contact.officePhone && (
                  <p className="text-gray-700">🏢 Office: {teacher.contact.officePhone}</p>
                )}
                {teacher.contact.officeEmail && (
                  <p className="text-gray-700">✉️ Office Email: {teacher.contact.officeEmail}</p>
                )}
                {teacher.contact.personalEmail && (
                  <p className="text-gray-700">✉️ Personal Email: {teacher.contact.personalEmail}</p>
                )}
              </div>

              <p className="mt-4 font-semibold text-gray-800">
                Total Publications: {teacher.totalPublications}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Teachers;

