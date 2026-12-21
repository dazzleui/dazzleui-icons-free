const {createElement}=require("react");
const {LinearDevicesLaptopAlt1}=require("../icons/LinearDevicesLaptopAlt1.cjs");
const styles={linear:LinearDevicesLaptopAlt1};
function LaptopAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopAlt1=LaptopAlt1;
