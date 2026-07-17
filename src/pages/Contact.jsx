import React from 'react'
import { toast } from 'react-toastify';

function Contact() {

 const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "a7136b52-81f0-4478-92c2-daaa1a0a6217");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      // add for for notification of sumision
      toast.success("Message Submit Successfully")
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message)
      setResult("");
    }
  };

  return (
    <div className='p-20'>

      <h1 className='text-2xl sm:text-4xl font-bold mb-2 text-center'>
        Contact <span className='underline underline-offset-4 decoration-1 font-light'>with us</span>
      </h1>

      <p className='text-center text-gray-500 mb-12 max-w-xl mx-auto'>
        Ready to make a move? Let's Build Your Future Together
      </p>

      {/* form */}
      <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>

        <div className='flex flex-wrap'>

          {/* Name */}
          <div className='w-full md:w-1/2 text-left'>
            Your Name
            <input
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
              type="text"
              name='Name'
              placeholder='Your Name'
              required
            />
          </div>

          {/* Email */}
          <div className='w-full md:w-1/2 text-left md:pl-4'>
            Your Email
            <input
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2'
              type="email"
              name='Email'
              placeholder='Your Email'
              required
            />
          </div>

          {/* Message */}
          <div className='w-full text-left mt-6'>
            Message
            <textarea
              className='w-full border border-gray-300 rounded py-3 px-4 mt-2 h-40 resize-none'
              name='Message'
              placeholder='Message'
              required
            ></textarea>
          </div>

        </div>

        {/* Button */}
        <button
          type='submit'
         className='cursor-pointer mr-10 bg-blue-600 text-white hover:bg-blue-400 active:bg-blue-800 hover:text-white transition px-8 py-2 rounded'
        >
          {result ? result :"Send Message"}
        </button>

 

      </form>

    </div>
  )
}

export default Contact