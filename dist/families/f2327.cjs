const {createElement}=require("react");
const {LinearDevicesLaptopDollar}=require("../icons/LinearDevicesLaptopDollar.cjs");
const styles={linear:LinearDevicesLaptopDollar};
function LaptopDollar({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopDollar=LaptopDollar;
