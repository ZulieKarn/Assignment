

// import React, { useEffect } from 'react'
// import { Input } from 'antd';
// import { Form } from 'antd';
// import { Button } from 'antd';
// import { useForm } from 'antd/es/form/Form';
// import { Card } from 'antd';
// import { useNavigate } from 'react-router-dom';
// const ProfilePage = () => {
//     const navigate = useNavigate()
//     const [form] = useForm()
//     const email = localStorage.getItem('email');
//     const password = localStorage.getItem('password');
//     console.log("kfdjg", email, password)
//     useEffect(() => {
//         if (email && password) {
//             form.setFieldsValue({
//                 email: email,
//                 password: password
//             })
//         }


//     }, [email, password])
//     const handleSubmit = () => {

//         form.validateFields().then((values) => {
//             console.log("djfhjk", values)

//             // if (values?.email == "admin@example.com" && values?.password == "password123") {
//             //     localStorage.setItem("email", values.email);
//             //     localStorage.setItem("password", values.password);
//             // }

//             const email = localStorage.getItem('email');
//             const password = localStorage.getItem('password');
//             console.log("djfghfk", email, password)
//             if (email && password) {
//                 navigate('/dashboard');
//             }

//         })
//     }


//     return (
//         <div>
//             <div className='w-[500px] m-auto'>
//                 <Card title="Login Form">
//                     <div>
//                         <Form form={form} onFinish={handleSubmit}>
//                             <Form.Item name="email" label="Email" layout='vertical'
//                                 rules={[
//                                     { required: true, message: "Please enter your email" },
//                                     { type: "email", message: "Please enter a valid email address" },
//                                 ]}
//                             >
//                                 <Input placeholder='Enter the Email' />
//                             </Form.Item>
//                             <Form.Item name="password" label="Passwrod" layout='vertical'
//                                 rules={[{ required: true, message: "Please enter your password" }]}
//                             >
//                                 <Input placeholder='Enter the Password' />
//                             </Form.Item>
//                             <div className='flex justify-center'>
//                                 <Button htmlType='submit' type="primary">Cahnge the Details</Button>
//                             </div>

//                         </Form>
//                     </div>
//                 </Card>
//             </div>



//         </div>
//     )
// }

// export default ProfilePage

import React, { useEffect } from 'react'
import { Input, Form, Button, Card } from 'antd'
import { useForm } from 'antd/es/form/Form'
import { useNavigate } from 'react-router-dom'

const ProfilePage = () => {
  const navigate = useNavigate()
  const [form] = useForm()
  const email = localStorage.getItem('email')
  const password = localStorage.getItem('password')

  useEffect(() => {
    if (email && password) {
      form.setFieldsValue({
        email: email,
        password: password,
      })
    }
  }, [email, password])

  const handleSubmit = () => {
    form.validateFields().then((values) => {
      console.log('Form values:', values)
      const storedEmail = localStorage.getItem('email')
      const storedPassword = localStorage.getItem('password')
      if (storedEmail && storedPassword) {
        navigate('/dashboard')
      }
    })
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50 px-4">
      <div className="w-full sm:w-[400px] md:w-[500px] lg:w-[600px]">
        <Card title="Profile Details" className="shadow-lg">
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
            <Form.Item
              name="email"
              label="Email"
              rules={[
                { required: true, message: 'Please enter your email' },
                { type: 'email', message: 'Please enter a valid email address' },
              ]}
            >
              <Input placeholder="Enter your email" />
            </Form.Item>

            <Form.Item
              name="password"
              label="Password"
              rules={[{ required: true, message: 'Please enter your password' }]}
            >
              <Input.Password placeholder="Enter your password" />
            </Form.Item>

            <div className="flex justify-center mt-4">
              <Button htmlType="submit" type="primary">
                Change Details
              </Button>
            </div>
          </Form>
        </Card>
      </div>
    </div>
  )
}

export default ProfilePage


