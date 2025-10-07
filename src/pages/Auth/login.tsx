import {Field, Input, Label} from '@headlessui/react'
import clsx from 'clsx'
import Button from "../../components/Shared/Button.tsx"
import {useContext} from "react";
import {LoginContext} from "../../context/LoginContext.tsx";

function LoginPage() {

    const {handleLogin} = useContext(LoginContext)

    return (
        <div className="grid grid-cols-12">
            <div className="col-span-5 bg-gray-400 h-screen">
                <img
                    src="https://static-app.bb-os.com/fe-common/assets/imgs/login-ship-v2.png?x-oss-process=image/resize,w_1200,m_lfit/quality,q_75/format,webp"
                    alt=""/>
            </div>

            <div className="col-span-7 flex justify-center items-center flex-col">


                <Field>
                    <Label className="text-sm/6 font-medium text-black">Email</Label>
                    <Input
                        className={clsx(
                            'mt-2 block w-full rounded-lg border-none bg-black/5 px-3 py-1.5 text-sm/6 text-black',
                            'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/25'
                        )}
                    />
                </Field>

                <Field className="mt-4">
                    <Label className="text-sm/6 font-medium text-black">Password</Label>
                    <Input
                        className={clsx(
                            'mt-2 block w-full rounded-lg border-none bg-black/5 px-3 py-1.5 text-sm/6 text-black',
                            'focus:not-data-focus:outline-none data-focus:outline-2 data-focus:-outline-offset-2 data-focus:outline-black/25'
                        )}
                    />
                </Field>

                <Button onClick={() => handleLogin(true)} className="mt-4" variant="primary">Login</Button>
            </div>
        </div>
    )
}

export default LoginPage