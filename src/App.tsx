import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Privacy from "./pages/Privacy";
import NotFound from "./pages/NotFound";
import Seo from "./components/seo/Seo";
import { pages } from "./seo";
import React from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const InitialValue = { name: "", email: "", phone: "", message: "" };

  const [formData, setFormData] = React.useState(InitialValue);
  const form = React.useRef<HTMLFormElement>(null);

  const isSending = React.useRef(false);

  const sendEmail = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending.current) return;

    const name = formData.name.trim();
    const email = formData.email.trim();
    const phone = formData.phone.trim();
    const message = formData.message.trim();

    if (!name || !email || !phone || !message) {
      toast.error("Please fill in all fields.");
      return;
    }

    isSending.current = true;
    try {
      await emailjs.send(
        "service_vxr70ia",
        "template_owjmkcc",
        // The forms used to name this field differently, so send both names:
        // the email template may read either one.
        { name, email, user_email: email, phone, message },
        "user_OjPcBuLBsMA0wASXXMw7Z"
      );
      toast.success("Message sent");
      setFormData(InitialValue);
    } catch (error) {
      console.error("Contact form failed to send", error);
      toast.error(
        "Your message could not be sent. Please try again or email sales@xeltontechnologies.com.ng."
      );
    } finally {
      isSending.current = false;
    }
  };

  return (
    <>
      <div>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Seo page={pages.home} />
                <Home
                  sendEmail={sendEmail}
                  form={form}
                  formData={formData}
                  setFormData={setFormData}
                />
              </>
            }
          ></Route>
          <Route
            path="/about"
            element={
              <>
                <Seo page={pages.about} />
                <About
                  sendEmail={sendEmail}
                  form={form}
                  formData={formData}
                  setFormData={setFormData}
                />
              </>
            }
          ></Route>
          <Route
            path="/contact"
            element={
              <>
                <Seo page={pages.contact} />
                <Contact
                  sendEmail={sendEmail}
                  form={form}
                  formData={formData}
                  setFormData={setFormData}
                />
              </>
            }
          ></Route>
          <Route
            path="/privacy"
            element={
              <>
                <Seo page={pages.privacy} />
                <Privacy
                  sendEmail={sendEmail}
                  form={form}
                  formData={formData}
                  setFormData={setFormData}
                />
              </>
            }
          ></Route>
          <Route
            path="*"
            element={
              <>
                <Seo page={pages.notFound} />
                <NotFound
                  sendEmail={sendEmail}
                  form={form}
                  formData={formData}
                  setFormData={setFormData}
                />
              </>
            }
          ></Route>
        </Routes>
        <ToastContainer />
      </div>
    </>
  );
}

export default App;
