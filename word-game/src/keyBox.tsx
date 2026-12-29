
export function KeyBox({ name }: { name: string }) {
    return(
        <div className=" flex h-16 w-16 bg-gray-400 rounded-xl text-xl justify-center items-center text-center text-white font-bold">
            {name}
        </div>
    );
}

export default KeyBox;