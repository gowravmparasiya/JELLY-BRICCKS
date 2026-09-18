import Journey from './Journey';
import Family from './Family';

export default function About() {
  return (
    <div className="bg-[#080808] w-full flex flex-col">
      {/* 
        Journey component uses 100dvh internally and has a scrolling right panel. 
        We render it first.
      */}
      <Journey />
      
      {/* 
        Family component follows below it. 
      */}
      <Family />
    </div>
  );
}
