import styled from "@emotion/styled";
import { Link } from "react-router-dom";
import Footer from "../components/footer/Footer";
import HomeNavBar from "../components/navbar/HomeNavBar";
import SvgContainer from "../components/SvgContainer";

const Content = styled.main`
  padding: 5rem 1.5rem;
  text-align: center;
  color: rgba(255, 255, 255, 0.8);
  font-family: "Puritan", sans-serif;
  font-size: 1.1rem;
  background: #0f0f0f;

  a {
    color: #ff6b6b;
    font-weight: 700;
    text-decoration: underline;
  }
`;

interface NotFoundProps {
  formData: { name: string; email: string; phone: string; message: string };
  setFormData: (data: NotFoundProps["formData"]) => void;
  sendEmail: (e: React.FormEvent<HTMLFormElement>) => void;
  form: React.RefObject<HTMLFormElement>;
}

function NotFound(props: NotFoundProps) {
  return (
    <>
      <HomeNavBar {...props} />
      <SvgContainer text="Page Not Found" />
      <Content>
        <p>The page you are looking for does not exist or has moved.</p>
        <p>
          <Link to="/">Go to the homepage</Link> or{" "}
          <Link to="/contact">contact us</Link>.
        </p>
      </Content>
      <Footer />
    </>
  );
}

export default NotFound;
