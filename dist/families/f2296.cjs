const {createElement}=require("react");
const {LinearDevicesCameraAlt}=require("../icons/LinearDevicesCameraAlt.cjs");
const styles={linear:LinearDevicesCameraAlt};
function CameraAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
exports.CameraAlt=CameraAlt;
