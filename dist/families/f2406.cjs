const {createElement}=require("react");
const {LinearDevicesWebcamSlash}=require("../icons/LinearDevicesWebcamSlash.cjs");
const styles={linear:LinearDevicesWebcamSlash};
function WebcamSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.WebcamSlash=WebcamSlash;
