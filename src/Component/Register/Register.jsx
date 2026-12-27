import axios from "axios";
import { useFormik } from "formik";
import { useState } from "react";
import { ColorRing } from "react-loader-spinner";
import { useNavigate } from "react-router-dom";
import * as yup from "yup";
export default function Register() {
  const [errorMessage, setErrorMessage] = useState(null);
  const [isSucsse, setIsSucsse] = useState(false);
  const [isSubmit, setIsSubmit] = useState(false);
  const navigate = useNavigate();
  let submit = useFormik({
    initialValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    onSubmit: sendData,
    // validate: function (values) {
    //   const errors = {};
    //   const nameRegex = /^[A-Z][a-z]{4,6}$/;
    //   const phoneRegex = /^(20)?[01][0125][0-9]{8}$/;
    //   if (!nameRegex.test(values.name)) {
    //     errors.name = "Name Must Start With Capital Letter";
    //   }
    //   if (!values.email.includes("@") || !values.email.includes(".")) {
    //     errors.email = "Invalid Email";
    //   }
    //   if (!phoneRegex.test(values.phone)) {
    //     errors.phone = "Please Enter Egyptian Number";
    //   }
    //   if (values.password.length < 6 || values.password.length > 12) {
    //     errors.password = "Password Must Be From 6 to 12";
    //   }
    //   if (values.password !== values.rePassword) {
    //     errors.repassword = "Password and Confirm Does't Match";
    //   }
    //   console.log(errors);
    //   return errors;
    // },
    validationSchema: yup.object().shape({
      name: yup
        .string()
        .required("Name Is Required")
        .min(3, "Name Must be More tha 3 ")
        .max(12, "Name Must be Less Than 12"),
      email: yup.string().email("Invalid Email").required(),
      phone: yup
        .string()
        .required()
        .matches(/^01[0125][0-9]{8}$/),
      password: yup
        .string()
        .required()
        .min(6, "Password Must be More tha 6")
        .max(16, "Password Must be Less Than 16"),
      rePassword: yup
        .string()
        .required()
        .oneOf([yup.ref("password")], "Password Dosn't Matches"),
    }),
  });

  async function sendData(values) {
    setIsSubmit(true);
    axios
      .post("https://ecommerce.routemisr.com/api/v1/auth/signup", values)

      .then(function () {
        setIsSucsse(true);

        setIsSubmit(false);

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      })

      .catch(function (error) {
        setIsSubmit(false);

        setErrorMessage(error.response.data.message);

        setTimeout(() => {
          setErrorMessage(null);
        }, 2000);
      });
  }

  return (
    <form
      onSubmit={submit.handleSubmit}
      className="max-w-md mx-auto p-6 mt-8 mb-8 bg-white rounded-2xl shadow-lg border border-gray-100"
    >
      {errorMessage ? (
        <div
          className="p-4 mb-4 text-sm text-red-700 rounded-xl bg-red-50 border border-red-100"
          role="alert"
        >
          {errorMessage}
        </div>
      ) : (
        ""
      )}

      {isSucsse ? (
        <div
          className="p-4 mb-4 text-sm text-green-700 rounded-xl bg-green-50 border border-green-100"
          role="alert"
        >
          Congratulate
        </div>
      ) : (
        ""
      )}

      <h1 className="text-center p-2 text-3xl font-bold text-gray-800 mb-6">
        Register Now
      </h1>

      <div className="relative z-0 w-full mb-5 group">
        <input
          onBlur={submit.handleBlur}
          onChange={submit.handleChange}
          value={submit.values.name}
          type="name"
          name="name"
          id="name"
          className="block py-3 px-3 w-full text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-600 peer transition duration-200"
          placeholder=" "
          required
        />

        <label
          htmlFor="name"
          className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 z-10 origin-[0] bg-white px-2 peer-focus:start-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >
          Name
        </label>

        {submit.errors.name && submit.touched.name ? (
          <div
            className="p-3 mt-2 text-sm text-red-700 rounded-xl bg-red-50 border border-red-100"
            role="alert"
          >
            {" "}
            {submit.errors.name}
          </div>
        ) : (
          ""
        )}
      </div>

      <div className="relative z-0 w-full mb-5 group">
        <input
          onBlur={submit.handleBlur}
          onChange={submit.handleChange}
          value={submit.values.email}
          type="email"
          name="email"
          id="email"
          className="block py-3 px-3 w-full text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-600 peer transition duration-200"
          placeholder=" "
          required
        />

        <label
          htmlFor="floating_email"
          className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 z-10 origin-[0] bg-white px-2 peer-focus:start-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >
          Email address
        </label>

        {submit.errors.email && submit.touched.email ? (
          <div
            className="p-3 mt-2 text-sm text-red-700 rounded-xl bg-red-50 border border-red-100"
            role="alert"
          >
            {submit.errors.email}
          </div>
        ) : (
          ""
        )}
      </div>

      <div className="relative z-0 w-full mb-5 group">
        <input
          onBlur={submit.handleBlur}
          onChange={submit.handleChange}
          value={submit.values.password}
          type="password"
          name="password"
          id="password"
          className="block py-3 px-3 w-full text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-600 peer transition duration-200"
          placeholder=" "
          required
        />

        <label
          htmlFor="password"
          className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 z-10 origin-[0] bg-white px-2 peer-focus:start-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >
          Password
        </label>

        {submit.errors.password && submit.touched.password ? (
          <div
            className="p-3 mt-2 text-sm text-red-700 rounded-xl bg-red-50 border border-red-100"
            role="alert"
          >
            {submit.errors.password}
          </div>
        ) : (
          ""
        )}
      </div>

      <div className="relative z-0 w-full mb-5 group">
        <input
          onBlur={submit.handleBlur}
          onChange={submit.handleChange}
          value={submit.values.rePassword}
          type="password"
          name="rePassword"
          id="rePassword"
          className="block py-3 px-3 w-full text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-600 peer transition duration-200"
          placeholder=" "
          required
        />

        <label
          htmlFor="rePassword"
          className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 z-10 origin-[0] bg-white px-2 peer-focus:start-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >
          Confirm password
        </label>

        {submit.errors.rePassword && submit.touched.rePassword ? (
          <div
            className="p-3 mt-2 text-sm text-red-700 rounded-xl bg-red-50 border border-red-100"
            role="alert"
          >
            {submit.errors.rePassword}
          </div>
        ) : (
          ""
        )}
      </div>

      <div className="relative z-0 w-full mb-5 group">
        <input
          onBlur={submit.handleBlur}
          onChange={submit.handleChange}
          value={submit.values.phone}
          type="tel"
          name="phone"
          id="phone"
          className="block py-3 px-3 w-full text-sm text-gray-800 bg-gray-50 border border-gray-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-600 peer transition duration-200"
          placeholder=" "
          required
        />

        <label
          htmlFor="phone"
          className="absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 z-10 origin-[0] bg-white px-2 peer-focus:start-2 peer-focus:text-purple-600 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
        >
          Phone number
        </label>

        {submit.errors.phone && submit.touched.phone ? (
          <div
            className="p-3 mt-2 text-sm text-red-700 rounded-xl bg-red-50 border border-red-100"
            role="alert"
          >
            {submit.errors.phone}
          </div>
        ) : (
          ""
        )}
      </div>

      <button
        type="submit"
        className="w-full text-white bg-purple-600 border border-transparent hover:bg-purple-700 focus:ring-4 focus:ring-purple-200 shadow-md hover:shadow-lg font-semibold rounded-xl text-sm px-4 py-3 cursor-pointer transition duration-300"
      >
        {!isSubmit ? (
          "Submit"
        ) : (
          <ColorRing
            visible={true}
            height="30"
            width="40"
            ariaLabel="color-ring-loading"
            wrapperStyle={{}}
            wrapperClass="color-ring-wrapper"
            colors={["#fff", "#fff", "#fff", "#fff", "#fff"]}
          />
        )}
      </button>
    </form>
  );
}
