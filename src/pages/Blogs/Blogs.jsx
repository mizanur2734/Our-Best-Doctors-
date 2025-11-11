import React from "react";
import { CiCalendarDate } from "react-icons/ci";
const Blogs = () => {
  return (
    <div>
      <h1 className="text-center text-4xl mb-4">Blog</h1>
      <div className="space-y-4">
        <div className="shadow-sm p-6 bg-white rounded-2xl">
          <h3 className="text-2xl text-black mt-1">
            1. What is useState and how does it work in React?
          </h3>
          <hr className="text-[#0f0f0f89] mt-2" />
          <h4 className="mt-2 text-xl text-blue-400">Answer:</h4>
          <p className="text-xl text-black">
            useState is a React Hook that lets you add state (i.e., data that
            changes over time) to a functional component.
            <br />
            const [state, setState] = useState(initialValue);
          </p>
          <hr className="text-[#0f0f0f89] mt-2" />
          <div className="flex items-center gap-2 text-lg mt-2">
            <CiCalendarDate />
            <h5>Added at 2025-04-22</h5>
          </div>
        </div>
        <div className="shadow-sm p-6 bg-white rounded-2xl">
          <h3 className="text-2xl text-black mt-1">
            2. What is the purpose of useEffect in React?
          </h3>
          <hr className="text-[#0f0f0f89] mt-2" />
          <h4 className="mt-2 text-xl text-blue-400">Answer:</h4>
          <p className="text-xl text-black">
            useEffect is a React Hook that lets you run side effects in your
            functional components.
            <br />
            The function inside useEffect runs after the component renders. The
            dependency array ([]) controls when the effect runs. [] → run once
            (like componentDidMount) [value] → run when value changes No array →
            run on every render
          </p>
          <hr className="text-[#0f0f0f89] mt-2" />
          <div className="flex items-center gap-2 text-lg mt-2">
            <CiCalendarDate />
            <h5>Added at 2025-04-22</h5>
          </div>
        </div>
        <div className="shadow-sm p-6 bg-white rounded-2xl">
          <h3 className="text-2xl text-black mt-1">
            3. What is a custom hook in React and when should you use one?
          </h3>
          <hr className="text-[#0f0f0f89] mt-2" />
          <h4 className="mt-2 text-xl text-blue-400">Answer:</h4>
          <p className="text-xl text-black">
            A custom hook is a JavaScript function that uses one or more React
            hooks (useState, useEffect, etc.) and lets you reuse logic across
            multiple components.
            <br />
            Use a custom hook when: You have reusable logic that involves hooks
            You want to keep components clean and readable You want to separate
            concerns (data fetching, form handling, auth, etc.) You need to use
            the same hook logic in multiple components
          </p>
          <hr className="text-[#0f0f0f89] mt-2" />
          <div className="flex items-center gap-2 text-lg mt-2">
            <CiCalendarDate />
            <h5>Added at 2025-04-22</h5>
          </div>
        </div>
        <div className="shadow-sm p-6 bg-white rounded-2xl">
          <h3 className="text-2xl text-black mt-1">
            4.Difference between controlled and uncontrolled components? Which
            one is better?
          </h3>
          <hr className="text-[#0f0f0f89] mt-2" />
          <h4 className="mt-2 text-xl text-blue-400">Answer:</h4>
          <p className="text-xl text-black">
            Controlled components are usually better because: <br /> They give
            more control Easier real-time validation Work well with React state
            logic Preferred in modern apps
            <br /> Uncontrolled components can be better when: <br /> You don’t
            need to track every change You’re working with non-React code
            Performance is critical (e.g., large forms)
          </p>
          <hr className="text-[#0f0f0f89] mt-2" />
          <div className="flex items-center gap-2 text-lg mt-2">
            <CiCalendarDate />
            <h5>Added at 2025-04-22</h5>
          </div>
        </div>
        <div className="shadow-sm p-6 bg-white rounded-2xl">
          <h3 className="text-2xl text-black mt-1">
            5.Tell us something about useFormStatus() (explore and explain)
          </h3>
          <hr className="text-[#0f0f0f89] mt-2" />
          <h4 className="mt-2 text-xl text-blue-400">Answer:</h4>
          <p className="text-xl text-black">
            useFormStatus() is a React Hook provided by React DOM (in
            experimental features) and Next.js (App Router) that helps you track
            the status of a form submission, such as:
            <br />
            Is the form currently being submitted?
            <br /> Did the submission fail or succeed?
          </p>
          <hr className="text-[#0f0f0f89] mt-2" />
          <div className="flex items-center gap-2 text-lg mt-2">
            <CiCalendarDate />
            <h5>Added at 2025-04-22</h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
