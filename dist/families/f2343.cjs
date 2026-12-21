const {createElement}=require("react");
const {LinearDevicesLaptop}=require("../icons/LinearDevicesLaptop.cjs");
const styles={linear:LinearDevicesLaptop};
function Laptop({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.Laptop=Laptop;
