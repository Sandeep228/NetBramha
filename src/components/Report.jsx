import { useState, useEffect, useRef } from "react";
import jsPDF from "jspdf";

import Report from "../assets/images/report.svg";
import Report2 from "../assets/images/report2.svg";
import Eye from "../assets/eye.svg";
import Download from "../assets/file-download.svg";
import ChevronRight from "../assets/chevron-right.svg";

export default function NbReports() {
  const [pdfUrl, setPdfUrl] = useState(null); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [dummyScore, setDummyScore] = useState(767); 
  const docRef = useRef(null); 

  useEffect(() => {
    return () => {
      if (pdfUrl) URL.revokeObjectURL(pdfUrl);
    };
  }, [pdfUrl]);

  const createDummyReport = (score = dummyScore) => {
    const doc = new jsPDF({
      unit: "pt",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFontSize(18);
    doc.setFont("helvetica", "bold");
    doc.text("NB Credit Score Report (Demo)", pageWidth / 2, 40, { align: "center" });

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    const now = new Date();
    doc.text(`Name: Rahul L.`, 40, 80);
    doc.text(`Date: ${now.toLocaleDateString()}`, 40, 96);
    doc.text(`Report ID: DEMO-${now.getTime()}`, 40, 112);

    doc.setFillColor(250, 250, 210);
    doc.rect(40, 140, pageWidth - 80, 80, "F");
    doc.setFontSize(36);
    doc.setFont("helvetica", "bold");
    doc.text(String(score), pageWidth / 2, 190, { align: "center" });
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text("NB Score", pageWidth / 2, 210, { align: "center" });

    doc.setFontSize(12);
    doc.text("Summary:", 40, 240);
    const summary = [
      "This demo report shows a dummy credit score and explanatory sections for illustrative purposes.",
      "The score reflects sample behavioural/financial data only.",
    ];
    let y = 260;
    summary.forEach((line) => {
      doc.text(line, 48, y, { maxWidth: pageWidth - 96 });
      y += 16;
    });

    y += 8;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("Credit Factors", 40, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    const factors = [
      { label: "Payment History", value: "Good" },
      { label: "Credit Utilization", value: "Moderate" },
      { label: "Length of Credit History", value: "Average" },
      { label: "New Credit", value: "Low" },
      { label: "Credit Mix", value: "Diverse" },
    ];
    factors.forEach((f) => {
      doc.text(`• ${f.label}: ${f.value}`, 48, y);
      y += 14;
    });

    doc.setFontSize(9);
    doc.text("This is a demo / dummy report and not an official credit report.", 40, 770);

    docRef.current = doc;
    return doc;
  };

  const generatePdfBlobUrl = async (score = dummyScore) => {
    setIsGenerating(true);
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl(null);
    }

    const doc = createDummyReport(score);

    const blob = doc.output("blob");
    const url = URL.createObjectURL(blob);
    setPdfUrl(url);
    setIsGenerating(false);
    return { doc, url };
  };

  const handleViewReport = async (e) => {
    e.preventDefault();
    const newDummy = Math.floor(Math.random() * (900 - 400 + 1)) + 400; 
    setDummyScore(newDummy);
    await generatePdfBlobUrl(newDummy);
    setIsModalOpen(true);
  };

  const handleDownloadReport = async (e) => {
    e.preventDefault();
    setIsGenerating(true);
    const doc = createDummyReport(dummyScore);
    doc.save(`NB_Report_${dummyScore}.pdf`);
    setIsGenerating(false);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    if (pdfUrl) {
      URL.revokeObjectURL(pdfUrl);
      setPdfUrl(null);
    }
  };

  return (
    <>
      <section className="bg-white rounded-md py-6 px-6 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center">
          {/* Text */}
          <div className="sm:mr-12 mb-4 sm:mb-0">
            <h2 className="text-custom-blue-1 font-bold text-lg mb-2">NB REPORT</h2>
            <p className="text-primary-black text-base">
              Get your personalized NB Report to plan your financial future.
            </p>
          </div>
          <div className="flex justify-end">
            <img src={Report} alt="report" className="w-20 h-20 sm:w-20 sm:h-20" />
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-3">
          <p className="flex items-center gap-2">
            <img src={Eye} alt="view NB report" />
            <a
              className="text-custom-blue-2 font-medium text-base underline cursor-pointer"
              href="#"
              onClick={handleViewReport}
            >
              {isGenerating ? "Generating..." : "View Your NB Report"}
            </a>
            <img src={ChevronRight} alt="view NB report link" />
          </p>

          <p className="flex items-center gap-2">
            <img src={Download} alt="download NB report" />
            <a
              className="text-custom-blue-2 font-medium text-base underline cursor-pointer"
              href="#"
              onClick={handleDownloadReport}
            >
              {isGenerating ? "Preparing PDF..." : "Download Your NB Report with summary"}
            </a>
            <img src={ChevronRight} alt="download NB report link" />
          </p>
        </div>
      </section>

      <article className="relative flex flex-col sm:flex-row bg-[linear-gradient(to_bottom_left,#FFF8D4,#FEEF93)] bg-white rounded-md py-6 px-6 sm:px-8 mt-4">
        <p className="text-primary-black text-base sm:flex-1 sm:pr-4 mb-4 sm:mb-0">
          You currently have an active subscription. You will be able to access Free Annual NB Score & Report
          after the subscription period expires.
        </p>
        <div className="flex justify-end sm:justify-end">
          <img src={Report2} alt="NB report" className="w-full max-w-[182px] h-auto" />
        </div>
      </article>

      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white w-full max-w-3xl h-[85vh] rounded-md overflow-hidden shadow-lg relative">
            <div className="flex items-center justify-between p-3 border-b">
              <div className="flex items-center gap-3">
                <img src={Report} alt="report" className="w-8 h-8" />
                <h3 className="font-semibold">NB Report preview</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="text-sm px-3 py-1 rounded bg-gray-100"
                  onClick={() => {
                    if (docRef.current) {
                      docRef.current.save(`NB_Report_${dummyScore}.pdf`);
                    } else {
                      handleDownloadReport();
                    }
                  }}
                >
                  Download PDF
                </button>
                <button
                  aria-label="Close preview"
                  onClick={closeModal}
                  className="text-sm px-3 py-1 rounded bg-red-50"
                >
                  Close
                </button>
              </div>
            </div>

            <div className="h-full">
              {pdfUrl ? (
                <iframe
                  title="NB Report Preview"
                  src={pdfUrl}
                  className="w-full h-full"
                />
              ) : (
                <div className="flex items-center justify-center h-full">
                  <div className="text-center text-sm">Generating preview...</div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
