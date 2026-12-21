const {createElement}=require("react");
const {LinearDevicesWebcamAlt}=require("../icons/LinearDevicesWebcamAlt.cjs");
const styles={linear:LinearDevicesWebcamAlt};
function WebcamAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WebcamAlt=WebcamAlt;
