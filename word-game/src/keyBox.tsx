
export function KeyBox({ name }: { name: string }) {
    return(
        <button className=" flex h-16 w-16 bg-gray-400 rounded-xl text-xl justify-center items-center text-center text-white font-bold hover:bg-gray-600 hover:scale-110 transition duration-300 ease-in-out cursor-pointer">
            {name}
        </button>
    );
}

export default KeyBox;