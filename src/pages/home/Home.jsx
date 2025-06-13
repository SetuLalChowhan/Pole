import Banner from "@/components/home/Banner";
import CustomForm from "@/components/home/CustomForm";
import StyledApplicationForm from "@/components/home/CustomForm";
import Pole from "@/components/home/Pole";
import React from "react";
import { Form } from "react-router-dom";

const Home = () => {
  return (
    <div>
      <Banner />
      <div id="custom_form">
        <CustomForm />
      </div>
      <Pole />
    </div>
  );
};

export default Home;
