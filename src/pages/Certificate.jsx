import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function Certificate() {
  const { id } = useParams();

  const certificateRef = useRef();

  const { enrolledCourses } = useSelector(
    (state) => state.courses
  );

  const course = enrolledCourses.find(
    (c) => String(c.id) === id
  );

  const downloadCertificate = async () => {
    const element = certificateRef.current;

    const canvas = await html2canvas(
      element
    );

    const imgData =
      canvas.toDataURL("image/png");

    const pdf = new jsPDF(
      "landscape",
      "mm",
      "a4"
    );

    const pdfWidth =
      pdf.internal.pageSize.getWidth();

    const pdfHeight =
      (canvas.height * pdfWidth) /
      canvas.width;

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      pdfWidth,
      pdfHeight
    );

    pdf.save(
      `${course.title}-certificate.pdf`
    );
  };

  if (!course) {
    return (
      <h1 className="text-center mt-20 text-2xl">
        Certificate Not Found
      </h1>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-6">

      <div
        ref={certificateRef}
        className="bg-white shadow-2xl p-12 rounded-xl max-w-4xl w-full text-center border-8 border-yellow-500"
      >

        <h1 className="text-5xl font-bold mb-6">
          🏆 Certificate of Completion
        </h1>

        <p className="text-xl mb-8">
          This certificate is proudly awarded to
        </p>

        <h2 className="text-5xl font-bold mb-8 text-blue-600">
          Bhavna
        </h2>

        <p className="text-xl">
          For Successfully Completing
        </p>

        <h3 className="text-4xl font-bold mt-4">
          {course.title}
        </h3>

        <p className="mt-10 text-gray-600 text-lg">
          Date:
          {" "}
          {new Date().toLocaleDateString()}
        </p>

      </div>

      <button
        onClick={downloadCertificate}
        className="mt-8 bg-green-600 text-white px-8 py-3 rounded-lg text-lg"
      >
        Download PDF
      </button>

    </div>
  );
}

export default Certificate;