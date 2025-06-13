import React, { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import CommonInputWrapper from "./CommonInputWrapper";
import Gallary from "../icons/Gallary";
import { X } from "react-feather";

const FileUpload = ({
  id,
  label,
  register,
  register_as,
  errors,
  validationRules = {},
  accept,
  isVideo = false,
  watch,
  setValue,
}) => {
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);
  const file = watch(register_as);
  const fileName = file?.[0]?.name;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (isVideo) {
        const videoUrl = URL.createObjectURL(file);
        setPreviewUrl(videoUrl);
      }
    }
  };

  const handleRemoveVideo = () => {
    setPreviewUrl(null);
    setValue(register_as, null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <label className="text-base font-[800] uppercase text-black">
        {label}
      </label>
      <label
        htmlFor={id}
        className={`w-full cursor-pointer px-3.5 py-2.5 border-[1px] relative ${
          isVideo
            ? "flex justify-center items-center border-dashed min-h-[200px]"
            : "border-dashed"
        } border-[rgba(255,105,180,0.77)]`}
      >
        <input
          type="file"
          id={id}
          className="w-full hidden"
          accept={accept}
          ref={fileInputRef}
          {...register(register_as, {
            ...validationRules,
            onChange: (e) => {
              handleFileChange(e);
              if (validationRules.onChange) {
                validationRules.onChange(e);
              }
            },
          })}
        />
        {isVideo ? (
          previewUrl ? (
            <div className="w-full h-full relative">
              <video
                controls
                className="w-full h-full max-h-[300px] object-cover"
                src={previewUrl}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemoveVideo();
                }}
                className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md hover:bg-gray-100"
              >
                <X size={18} className="text-gray-700" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-3 items-center">
              <span className="w-[44px] h-[44px] flex justify-center items-center rounded-[50px] bg-[rgba(255,105,180,0.28)]">
                <Gallary />
              </span>
              <p className="text-[rgba(16,16,16,0.53)] font-[800] text-base">
                Upload a Video
              </p>
              <p className="text-[#607080] font-[500] text-xs">
                (Max. File size: 25 MB)
              </p>
            </div>
          )
        ) : (
          <p className="text-base font-[800] w-full text-center text-[rgba(16,16,16,0.53)]">
            {fileName || "Click to Upload"}
          </p>
        )}
      </label>
      {errors[register_as] && (
        <p className="text-red-500 text-sm">
          {errors[register_as].message}
        </p>
      )}
    </div>
  );
};
const CustomForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
  };

  const watchIdUpload = watch("id_upload");
  const watchSelfie = watch("selfie");
  const watchVideo = watch("video_60");
  const watchTalentVideo = watch("talent_video");

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white max-w-[1000px] mx-auto px-5 py-6 flex flex-col gap-5  "
  
    >
      <div className="w-full grid grid-cols-2 gap-5">
        <CommonInputWrapper
          type="text"
          label="Instagram Name*"
          register={register}
          register_as="instagram_name"
          placeholder="Enter your Instagram Name"
          errors={errors}
          validationRules={{
            required: "Instagram Name is required",
          }}
        />
        <CommonInputWrapper
          type="email"
          label="Email"
          register_as="email"
          register={register}
          validationRules={{
            required: "Email is required",
            pattern: {
              value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
              message: "Enter a valid email address",
            },
          }}
          placeholder="Enter your email"
          errors={errors}
        />
      </div>
      <div className="w-full grid grid-cols-2 gap-5">
        <CommonInputWrapper
          type="number"
          label="Phone"
          register_as="phone"
          register={register}
          validationRules={{
            required: "Phone is required",
          }}
          placeholder="Enter your phone"
          errors={errors}
        />
        <CommonInputWrapper
          type="text"
          label="Stage Name"
          register_as="stage_name"
          register={register}
          validationRules={{
            required: "Stage Name is required",
          }}
          placeholder="Enter your Stage Name"
          errors={errors}
        />
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-base font-[800] uppercase text-black">
          Address
        </label>
        <CommonInputWrapper
          type="text"
          register={register}
          register_as="address"
          placeholder="Enter your address 1"
          errors={errors}
          validationRules={{
            required: "Address is required",
          }}
        />
        <CommonInputWrapper
          type="text"
          register={register}
          register_as="address2"
          placeholder="Enter your address 2"
          errors={errors}
        />

        <div className="grid grid-cols-3 gap-3 w-full">
          <CommonInputWrapper
            type="text"
            register={register}
            register_as="city"
            validationRules={{
              required: "City is required",
            }}
            placeholder="city"
            errors={errors}
          />
          <CommonInputWrapper
            type="text"
            register={register}
            register_as="state"
            validationRules={{
              required: "State is required",
            }}
            placeholder="State"
            errors={errors}
          />
          <CommonInputWrapper
            type="text"
            register={register}
            register_as="zip_code"
            validationRules={{
              required: "Zip code is required",
            }}
            placeholder="Zip Code"
            errors={errors}
          />
        </div>
      </div>

      <div className="flex md:flex-row flex-col gap-5 w-full">
        <div className="md:w-[35%] w-full flex flex-col gap-5">
          <label className="text-base font-[800] uppercase text-black">
            Are you currently over 21 years old?
          </label>
          <div className="flex gap-3 items-center">
            <button
              type="button"
              onClick={() => setValue("over_21", true)}
              className={`px-6 py-2 border-[1px] border-[#CF4978] text-base font-[800] ${
                watch("over_21") === true
                  ? "bg-[#B50753] text-white"
                  : "text-[#FF69B4] bg-white"
              } text-center flex justify-center items-center uppercase`}
            >
              YES
            </button>
            <button
              type="button"
              onClick={() => setValue("over_21", false)}
              className={`px-6 py-2 border-[1px] border-[#CF4978] text-base font-[800] ${
                watch("over_21") === false
                  ? "bg-[#B50753] text-white"
                  : "text-[#FF69B4] bg-white"
              } text-center flex justify-center items-center uppercase`}
            >
              NO
            </button>
          </div>
          {errors.over_21 && (
            <p className="text-red-500 text-sm">{errors.over_21.message}</p>
          )}
        </div>
        <div className="md:w-[65%] w-full">
          <CommonInputWrapper
            type="text"
            label="How old are you?*"
            register={register}
            register_as="age"
            placeholder="Enter your age"
            errors={errors}
            validationRules={{
              required: "Age is required",
            }}
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5 w-full">
        <CommonInputWrapper
          type="text"
          label="What is your career/profession?"
          register={register}
          register_as="career"
          placeholder="Enter your Profession"
          errors={errors}
          validationRules={{
            required: "Career/Profession is required",
          }}
        />

        <FileUpload
          id="id_upload"
          label="Upload Government Issued ID*"
          register={register}
          register_as="id_upload"
          errors={errors}
          validationRules={{
            required: "Government ID is required",
          }}
          accept="image/*,.pdf"
          watch={watch}
        />
      </div>

      <FileUpload
        id="selfie"
        label="Take selfie/headshot of yourself (Show Full Face, No Glasses, No Headwear)*"
        register={register}
        register_as="selfie"
        errors={errors}
        validationRules={{
          required: "Selfie is required",
        }}
        accept="image/*"
        watch={watch}
      />

      <FileUpload
        id="video_60"
        label="Please upload a :60 video telling us why you should be a part of Pole Assassinz*"
        register={register}
        register_as="video_60"
        errors={errors}
        validationRules={{
          required: "60-second video is required",
        }}
        accept="video/*"
        watch={watch}
      />

      <CommonInputWrapper
        type="textarea"
        label="Message*"
        placeholder="Tell us about yourself?"
        register={register}
        register_as="message"
        errors={errors}
        validationRules={{
          required: "Message is required",
        }}
      />

  <FileUpload
        id="talent_video"
        label="Show us your talent*"
        register={register}
        register_as="talent_video"
        errors={errors}
        validationRules={{
          required: "Talent video is required",
        }}
        accept="video/*"
        isVideo={true}
        watch={watch}
        setValue={setValue}
      />

      <button
        type="submit"
        className="max-w-[468px] w-full text-base font-[800] uppercase text-white mx-auto px-6 py-3 bg-[#DA347C] border-[1px] border-[#B50753] text-center"
      >
        Send Message
      </button>
    </form>
  );
};

export default CustomForm;
