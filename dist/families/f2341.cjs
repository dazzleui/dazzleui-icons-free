const {createElement}=require("react");
const {LinearDevicesLaptopXmarkAlt}=require("../icons/LinearDevicesLaptopXmarkAlt.cjs");
const styles={linear:LinearDevicesLaptopXmarkAlt};
function LaptopXmarkAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopXmarkAlt=LaptopXmarkAlt;
