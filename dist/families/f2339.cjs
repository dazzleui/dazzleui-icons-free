const {createElement}=require("react");
const {LinearDevicesLaptopSignal}=require("../icons/LinearDevicesLaptopSignal.cjs");
const styles={linear:LinearDevicesLaptopSignal};
function LaptopSignal({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopSignal=LaptopSignal;
