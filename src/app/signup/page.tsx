import SignupForm from "./SignupForm"



const page = () => {

    return (
        <div className=' flex items-center justify-center h-screen bg-linear-to-br from-purple-800/50 via-slate-950 to-slate-950'>
            <div className=' max-w-lg w-[90%] mx-auto bg-gray-900 p-5 md:p-10 rounded-2xl'>
                <div>
                    <h1>Welcome to Aria</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Rem, cum!</p>
                </div>
                <SignupForm/>
            </div>


        </div>
    )
}

export default page