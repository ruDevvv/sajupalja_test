import Image from "next/image";
import saju from "./saju-table.png";

const SajuTable = () => {
  return (
    <div className="relative w-full h-620">
      <Image src={saju} alt="saju-table" className="object-contain" fill />
    </div>
  );
};

export default SajuTable;
