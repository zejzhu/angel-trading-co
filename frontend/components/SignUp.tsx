import React from 'react';
import { useState } from 'react';
import image1 from './image1.png';
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import { useSignUp } from '@clerk/clerk-react';
import { Link, useNavigate } from 'react-router-dom';

const SignUp: React.FC = () => {

    const [visibility, setVisibility] = useState(false);
    const [visibilityConfirm, setVisibilityConfirm] = useState(false);
    const [userName, setUserName] = useState("");
    const [userEmail, setUserEmail] = useState("");
    const [userPassword, setUserPassword] = useState("");
    const [userConfirmPassword, setUserConfirmPassword] = useState("");
    const [formSubmitted, setFormSubmitted] = useState(false);

    const { isLoaded, setActive, signUp } = useSignUp();

    const navigate = useNavigate();

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormSubmitted(true); // Set form as submitted

        if (!userName || !userEmail || !userPassword || !userConfirmPassword) {
            // Don't proceed if any field is empty
            return;
        }

        if (!isLoaded) {
            return;
        }

        try {
            const completeSignUp = await signUp.create({
                username: userName,
                firstName: userName,
                emailAddress: userEmail,
                password: userPassword,
            });

            await setActive({ session: completeSignUp.createdSessionId });
            navigate("/");  // navigate to home page on successful signup

        } catch (err: any) {
            console.error(JSON.stringify(err, null, 2));
            alert(err.errors[0].message);
        }
    };

    return (
        <div className="bg-green-150 flex justify-center items-center h-screen w-screen overflow-hidden">
            <div className="flex flex-row items-center justify-center bg-transparent h-full p-5 sm:p-10 md:p-20 overflow-hidden">
                {/* left side */}
                <div className="bg-green-350 lg:flex flex-col justify-between hidden h-full w-2/5 shadow-2xl overflow-auto">
                    <h1 className="text-3xl font-bold pl-4 pt-4"> Angel Trading Co. </h1>
                    <img src={image1} alt="img" className="object-contain h-4/5 w-full"></img>
                    <p className="text-gray-800 text-l p-4 text-center"> The premier Smiski trading platform. </p>
                </div>

                {/* right side */}
                <div className="bg-yellow-350 flex flex-col items-center py-2 w-4/5 md:w-4/5 h-3/4 sm:h-4/5 md:h-full shadow-2xl overflow-auto p-5">
                    <div className="flex justify-end w-full pt-2 pb-5 px-2 md:px-3 space-x-2 items-center">
                        <p className="text-sm"> Already have an account? </p>
                        <Link to="/login" className="flex justify-center items-center text-sm hover:scale-110 h-6 w-24 px-4 py-1 bg-green-350 text-black rounded-lg transition duration-300 ease-in-out hover:bg-green-450 outline outline-green-450 outline-3" >
                            Log in
                        </Link>
                    </div>

                    <div className="flex flex-col justify-center items-center space-y-4 mt-10 px-1 md:px-4 lg:px-8">
                        <h1 className="text-3xl font-bold"> Welcome to Angel Trading Co.! </h1>
                        <h3 className="text-lg font-bold"> Please register your account. </h3>

                        <form onSubmit={onSubmit} className='w-full flex flex-col space-y-px'>

                            <p className=""> Username </p>
                            <label className='flex flex-col'>
                                <input name="Username" type="username" value={userName} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserName(e.target.value)} className="bg-gray-200 w-full rounded-lg" />
                                <h4 className="pt-1 text-xs">
                                    {
                                        userName === "" && formSubmitted ?
                                            <p className="text-red-500"> Please enter a name. </p>
                                            :
                                            <p className="text-yellow-350"> text placeholder </p>
                                    }
                                </h4>
                            </label>

                            {/* email input field */}
                            <p className=""> Email Address </p>
                            <label className='flex flex-col'>
                                <input name="Email" type="email" value={userEmail} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUserEmail(e.target.value)} className="bg-gray-200 w-full rounded-lg" />
                                <h4 className="pt-1 text-xs">
                                    {
                                        userEmail === "" && formSubmitted ?
                                            <p className="text-red-500"> Please enter an email. </p>
                                            :
                                            <p className="text-yellow-350"> text placeholder </p>
                                    }
                                </h4>
                            </label>

                            {/* password input fields */}
                            <p className="pt-1"> Password </p>
                            <label className="flex flex-col">
                                <div className="flex flex-col">
                                    <label className="relative block">
                                        <input
                                            name="Password"
                                            type={visibility ? "text" : "password"}
                                            value={userPassword}
                                            onChange={(e) => setUserPassword(e.target.value)}
                                            className="bg-gray-200 w-full rounded-lg pl-1 pr-10"  // paddingRight to prevent text from hiding behind the icon
                                        />
                                        <div
                                            onClick={() => setVisibility(!visibility)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer"
                                        >
                                            {visibility ? <AiFillEyeInvisible /> : <AiFillEye />}
                                        </div>
                                    </label>
                                </div>

                                <h4 className="pt-1 text-xs">
                                    {
                                        userPassword === "" && formSubmitted ?
                                            <p className="text-red-500"> Please enter a password. </p>
                                            :
                                            <p className="text-yellow-350"> text placeholder </p>
                                    }
                                </h4>
                            </label>

                            {/* confirm password input field */}
                            <p className="pt-1"> Confirm Password </p>
                            <label className="flex flex-col">
                                <div className="flex flex-col">
                                    <label className="relative block">
                                        <input
                                            name="ConfirmPassword"
                                            type={visibilityConfirm ? "text" : "password"}
                                            value={userConfirmPassword}
                                            onChange={(e) => setUserConfirmPassword(e.target.value)}
                                            className="bg-gray-200 w-full rounded-lg pl-1 pr-10"  // paddingRight to prevent text from hiding behind the icon
                                        />
                                        <div
                                            onClick={() => setVisibilityConfirm(!visibilityConfirm)}
                                            className="absolute inset-y-0 right-0 flex items-center pr-3 cursor-pointer"
                                        >
                                            {visibilityConfirm ? <AiFillEyeInvisible /> : <AiFillEye />}
                                        </div>
                                    </label>
                                </div>

                                {/* if password field is non-empty, check if passwords match or not */}
                                <h4 className="text-xs mb-2 lg:mb-6">
                                    {
                                        userPassword !== "" ?
                                            (userPassword === userConfirmPassword) ?
                                                <p className="text-green-600"> Passwords match! </p> : <p className="text-red-500"> ERROR: Passwords do not match. </p>
                                            :
                                            <p className="text-yellow-350"> btn gap placeholder </p>
                                    }
                                </h4>

                            </label>



                            {/* register button */}
                            <div className="flex justify-center">
                                <input type="submit" value="Register!" className="hover:scale-110 w-32 bg-green-350 text-black py-2 px-4 rounded-lg transition duration-300 ease-in-out hover:bg-green-450 outline outline-green-450 outline-3" />
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default SignUp;
