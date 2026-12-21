const {createElement}=require("react");
const {LinearDevicesLaptopArrowDownAlt}=require("../icons/LinearDevicesLaptopArrowDownAlt.cjs");
const styles={linear:LinearDevicesLaptopArrowDownAlt};
function LaptopArrowDownAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopArrowDownAlt=LaptopArrowDownAlt;
