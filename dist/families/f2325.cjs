const {createElement}=require("react");
const {LinearDevicesLaptopCheckAlt}=require("../icons/LinearDevicesLaptopCheckAlt.cjs");
const styles={linear:LinearDevicesLaptopCheckAlt};
function LaptopCheckAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopCheckAlt=LaptopCheckAlt;
