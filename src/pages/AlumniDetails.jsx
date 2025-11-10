import { useLoaderData } from "react-router-dom";

const AlumniDetails = () => {
  const data = useLoaderData();

  const { name, batch, company, position, phone, fb, photo, description,email } = data;

  return (
    <div className="max-w-6xl mx-auto my-12 px-4 py-8 ">
      {/* Card container */}
      <div className="bg-gradient-to-r from-blue-200 to-rose-200 shadow-xl rounded-2xl overflow-hidden p-6 ">
        {/* Top section with photo + info */}
        <div className="flex flex-col lg:flex-row">
          {/* Image Section */}
          <div className="lg:w-1/3 w-full">
            <img
              src={photo}
              alt={name}
              className="w-full h-80 lg:h-full object-cover rounded-t-3xl rounded-bl-3xl border-r-12 border-b-12 border-b-blue-700 border-r-purple-800"
            />
          </div>

          {/* Info Section */}
          <div className="lg:w-2/3 w-full p-6 flex flex-col justify-center text-center lg:text-left">
            <h2 className="text-2xl md:text-4xl font-bold text-gray-800">
              {name}
            </h2>
            <p className="text-sm md:text-lg text-gray-600 mt-2 italic">
              Batch: {batch}
            </p>
            <p className="mt-2 text-gray-700 text-sm md:text-base">
              <span className="font-semibold">Company:</span> {company}
            </p>
            <p className="mt-1 text-gray-700 text-sm md:text-base">
              <span className="font-semibold">Position:</span> {position}
            </p>
            <p className="mt-1 text-gray-700 text-sm md:text-base">
              <span className="font-semibold">Phone:</span>{" "}
              <a
                href={`tel:${phone}`}
                className="text-blue-600 hover:underline"
              >
                {phone}
              </a>
            </p>
            <p className="mt-1 text-gray-700 text-sm md:text-base">
              <span className="font-semibold">Facebook:</span>{" "}
              <a
                href={fb}
                target="_blank"
                rel="noreferrer"
                className="text-blue-600 hover:underline"
              >
                Visit Profile
              </a>
            </p>
            <p>
              email: {email}
            </p>
          </div>
        </div>

        {/* Description Section */}
        <div className="p-6 border-t text-center lg:text-left">
          <h3 className="text-xl md:text-2xl font-semibold mb-3 text-gray-800">
            About {name.split(" ")[0]}
          </h3>
          <p className="text-gray-700 leading-relaxed text-sm md:text-base">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AlumniDetails;
