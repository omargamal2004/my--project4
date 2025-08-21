import Button from "./components/Button"
import Great from "./components/Great"
import H1 from "./components/H1"
import Pragra from "./components/Pragra"
import Reaction from "./components/Reaction"
import ResultHighlight from "./components/ResultHighlight"
import Span1 from "./components/Span1"
import Span2 from "./components/Span2"
import Span3 from "./components/Span3"
import Summary from "./components/Summary"
import Verabal from "./components/Verabal"
import Visual from "./components/Visual"
import YourResut from "./components/YourResut"

export default function Page() {
  return (
    <div className="bg-[#eef5fc] flex justify-center items-center min-h-screen">
      <div className="flex bg-white p-5 rounded-2xl shadow-lg gap-5">

        {/* Left Card */}
        <div className="bg-gradient-to-b from-[#5b68e4] to-[#3b3ded] p-5 rounded-2xl text-center text-white w-52">
          <YourResut className="text-sm opacity-80">Your Result</YourResut>

          <div className="bg-white/20 w-24 h-24 rounded-full flex flex-col justify-center items-center mx-auto my-4">
            <H1 className="text-3xl font-bold">76</H1>
            <Pragra className="text-xs opacity-80">of 100</Pragra>
          </div>

          <Great className="text-lg font-bold">Great</Great>
          <ResultHighlight className="text-xs mt-2 opacity-80">
            You scored higher than 65% of the people who have taken these tests.
          </ResultHighlight>
        </div>

        {/* Right Card */}
        <div className="p-5 w-64">
          <Summary className=" text-black text-xl font-bold mb-4 ">Summary</Summary>

          <div className="flex justify-between items-center p-2 rounded-md mb-2 text-sm bg-red-100 text-red-500 font-medium">
            <Reaction>⚡ Reaction</Reaction>
            <span>80 / 100</span>
          </div>

          <div className="flex justify-between items-center p-2 rounded-md mb-2 text-sm bg-yellow-100 text-yellow-600 font-medium">
            <p>🧠 Memory</p>
            <Span1>92 / 100</Span1>
          </div>

          <div className="flex justify-between items-center p-2 rounded-md mb-2 text-sm bg-green-100 text-green-600 font-medium">
            <Verabal>💬 Verbal</Verabal>
            <Span2>61 / 100</Span2>
          </div>

          <div className="flex justify-between items-center p-2 rounded-md mb-2 text-sm bg-blue-100 text-blue-600 font-medium">
            <Visual>👁️ Visual</Visual>
            <Span3>72 / 100</Span3>
          </div>

          <Button className="bg-[#252a34] text-white w-full py-2 rounded-md text-sm hover:bg-[rgb(39,42,30)] transition cursor-pointer">
            Continue
          </Button>
        </div>
      </div>
    </div>
  )
}
