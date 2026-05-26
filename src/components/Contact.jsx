
import {baseUrl, periodMonth} from "../utils/constants.js";
import {useEffect, useState} from "react";

const Contact = () => {
    const [planets, setPlanets] = useState(() => {
        const planets = JSON.parse(localStorage.getItem('planets'));
        if (planets && ((Date.now() - planets.time) < periodMonth)) {
            return planets.payload;
        } else {
            return ['wait...']
        }
    });

    useEffect(() => {
        const getPlanets = async () => {
            const res = await fetch(`${baseUrl}/v1/planets`);
            const data = await res.json();
            const planets = data.map(item => item.name);
            setPlanets(planets);
            localStorage.setItem('planets', JSON.stringify({
                payload: planets,
                time: Date.now()
            }));
        }

        if (planets.length === 1){
            getPlanets().then(() => console.log('Planets were loaded'));
        }
        return () => console.log('Contact component unmounted');
    }, [])

    return (
        <form
            className="bg-gray-100 p-5 rounded"
            onSubmit={e => e.preventDefault()}
        >
            <label className="w-full text-red-700/50">
                First Name

                <input
                    type="text"
                    name="firstname"
                    placeholder="Your name.."
                    className="w-full p-3 border border-gray-300 rounded box-border mt-1.5 mb-4"
                />
            </label>

            <label className="w-full text-red-700/50">
                Last Name

                <input
                    type="text"
                    name="lastname"
                    placeholder="Your last name.."
                    className="w-full p-3 border border-gray-300 rounded box-border mt-1.5 mb-4"
                />
            </label>

            <label className="w-full text-red-700/50">
                Planet

                <select
                    name="planet"
                    className="w-full p-3 border border-gray-300 rounded box-border mt-1.5 mb-4"
                >
                    {planets.map(item => (
                        <option value={item} key={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </label>

            <label className="w-full text-red-700/50">
                Subject

                <textarea
                    name="subject"
                    placeholder="Write something.."
                    className="w-full p-3 border border-gray-300 rounded box-border mt-1.5 mb-4 resize-y h-[200px]"
                />
            </label>

            <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded cursor-pointer"
            >
                Submit
            </button>
        </form>
    )
}

export default Contact;