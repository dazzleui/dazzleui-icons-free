const {createElement}=require("react");
const {LinearDevicesWebcamAlt2}=require("../icons/LinearDevicesWebcamAlt2.cjs");
const styles={linear:LinearDevicesWebcamAlt2};
function WebcamAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WebcamAlt2=WebcamAlt2;
