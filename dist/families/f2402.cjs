const {createElement}=require("react");
const {LinearDevicesWebcamAlt1}=require("../icons/LinearDevicesWebcamAlt1.cjs");
const styles={linear:LinearDevicesWebcamAlt1};
function WebcamAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WebcamAlt1=WebcamAlt1;
