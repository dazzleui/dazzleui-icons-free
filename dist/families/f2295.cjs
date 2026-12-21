const {createElement}=require("react");
const {LinearDevicesCameraAlt2}=require("../icons/LinearDevicesCameraAlt2.cjs");
const styles={linear:LinearDevicesCameraAlt2};
function CameraAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CameraAlt2=CameraAlt2;
