const {createElement}=require("react");
const {LinearDevicesLaptopXmark}=require("../icons/LinearDevicesLaptopXmark.cjs");
const styles={linear:LinearDevicesLaptopXmark};
function LaptopXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopXmark=LaptopXmark;
