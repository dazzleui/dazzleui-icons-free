const {createElement}=require("react");
const {LinearDevicesLaptopSearch}=require("../icons/LinearDevicesLaptopSearch.cjs");
const styles={linear:LinearDevicesLaptopSearch};
function LaptopSearch({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.LaptopSearch=LaptopSearch;
