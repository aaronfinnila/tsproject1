const Button = ({ text }: { text: string }) => {

    return (
        <div>
            <button className="bg-blue-500 text-white px-4 py-2 rounded">{text}</button>
        </div>
    )
}

export default Button