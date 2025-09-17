import TabContent1 from "./TabContent1";
import TabContent2 from "./TabContent2";
import TabContent3 from "./TabContent3";
import TabContent4 from "./TabContent4";


const Tab = () => {
    return (
        <div className="container mx-auto my-5 w-full">
            <div className="tabs tabs-border w-full flex  justify-center">
                <input type="radio" name="my_tabs_2" className="tab font-semibold  checked:text-[#9009b9]" aria-label="কাস্টমার" defaultChecked/>
                <div className="tab-content border-base-300 bg-base-100 p-10">
                    <TabContent1></TabContent1>
                </div>

                <input type="radio" name="my_tabs_2" className="tab  font-semibold checked:text-[#9009b9]" aria-label="বন্ধক"  />
                <div className="tab-content border-base-300 bg-base-100 p-10">
                    <TabContent2></TabContent2>
                </div>

                <input type="radio" name="my_tabs_2" className="tab font-semibold checked:text-[#9009b9]" aria-label="মহাজন" />
                <div className="tab-content border-base-300 bg-base-100 p-10">
                    <TabContent3></TabContent3>
                </div>
                <input type="radio" name="my_tabs_2" className="tab font-semibold checked:text-[#9009b9]" aria-label="কারিগর" />
                <div className="tab-content border-base-300 bg-base-100 p-10">
                    <TabContent4></TabContent4>
                </div>
            </div>
        </div>
    );
};

export default Tab;